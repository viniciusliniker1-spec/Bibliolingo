import { describe, expect, it } from "vitest";
import { createSyncEvent } from "../../src/sync/engine";
import { HttpStatusError, isDefinitiveAuthRejection } from "../../src/sync/errors";
import { createOperationQueue, drainSyncQueue } from "../../src/sync/queue";
import { GUEST_OWNER_KEY, ownerKeyFor } from "../../src/sync/ownership";
import type { MobileProgress } from "../types/progress";
import { buildProfileUpdate } from "./profile";
import {
  applyAnswer,
  createInitialProgress,
  createLessonSession,
  finishActivity,
  mergeGuestProgress,
  resolveOwnerProgress
} from "./progress";

interface Metadata {
  pendingEvents: ReturnType<typeof createSyncEvent>[];
  deadLetterEvents?: { event: ReturnType<typeof createSyncEvent>; reason: string; rejectedAt: string }[];
  lastServerSequence: number;
}

function memoryQueue(initial: Metadata) {
  let stored = structuredClone(initial);
  const run = createOperationQueue();
  return {
    read: () => run(async () => structuredClone(stored)),
    update: (mutator: (current: Metadata) => Metadata) => run(async () => {
      stored = mutator(structuredClone(stored));
      return structuredClone(stored);
    }),
    snapshot: () => stored
  };
}

const event = (ownerId: string, activity: string) => createSyncEvent({
  deviceId: "22222222-2222-4222-8222-222222222222",
  platform: "android",
  eventType: "answer.recorded",
  payload: { lesson_id: activity, question_id: "q", is_correct: true },
  ownerId
});

describe("fila do app", () => {
  it("evento enfileirado durante um envio não é apagado", async () => {
    const first = event("u1", "l01");
    const late = event("u1", "l02");
    const queue = memoryQueue({ pendingEvents: [first], lastServerSequence: 0 });
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    const sent: string[] = [];
    const drain = drainSyncQueue<Metadata>({
      ownerId: "u1",
      read: queue.read,
      update: queue.update,
      send: async (item) => {
        sent.push(item.eventId);
        if (item.eventId === first.eventId) await gate;
        return { server_sequence: sent.length };
      },
      onSent: (latest, _event, result) => ({
        ...latest,
        lastServerSequence: Math.max(latest.lastServerSequence, Number(result.server_sequence ?? 0))
      })
    });
    await new Promise((resolve) => setTimeout(resolve, 0));
    await queue.update((current) => ({ ...current, pendingEvents: [...current.pendingEvents, late] }));
    release();
    await drain;
    expect(sent).toEqual([first.eventId, late.eventId]);
    expect(queue.snapshot().pendingEvents).toEqual([]);
    expect(queue.snapshot().lastServerSequence).toBe(2);
  });

  it("evento recusado (validação) vai para a lista de rejeitados e a fila segue", async () => {
    const bad = event("u1", "l01");
    const good = event("u1", "l02");
    const queue = memoryQueue({ pendingEvents: [bad, good], lastServerSequence: 0 });
    const result = await drainSyncQueue<Metadata>({
      ownerId: "u1",
      read: queue.read,
      update: queue.update,
      send: async (item) => {
        if (item.eventId === bad.eventId) throw new HttpStatusError("invalid-answer-event", 400, "P0001");
        return { server_sequence: 1 };
      }
    });
    expect(result.rejected).toBe(1);
    expect(queue.snapshot().pendingEvents).toEqual([]);
    expect(queue.snapshot().deadLetterEvents?.[0].event.eventId).toBe(bad.eventId);
  });

  it("abrir offline não é motivo para sair da conta", () => {
    expect(isDefinitiveAuthRejection(new TypeError("Network request failed"))).toBe(false);
    expect(isDefinitiveAuthRejection(new HttpStatusError("Service Unavailable", 503))).toBe(false);
    expect(isDefinitiveAuthRejection(new HttpStatusError("Invalid Refresh Token: Already Used", 400))).toBe(true);
  });
});

describe("XP no app", () => {
  const started = (): MobileProgress => ({ ...createInitialProgress(), activeLesson: createLessonSession("genesis-u01-l01") });

  it("resposta errada não dá XP e toque repetido não conta de novo", () => {
    const wrong = applyAnswer(started(), "q1", false);
    expect(wrong.progress.xp).toBe(0);
    const right = applyAnswer(wrong.progress, "q2", true);
    expect(right.progress.xp).toBe(5);
    const doubleTap = applyAnswer(right.progress, "q2", true);
    expect(doubleTap.recorded).toBe(false);
    expect(doubleTap.progress.xp).toBe(5);
  });

  it("não credita duas vezes o XP das respostas ao concluir", () => {
    let progress = started();
    progress = applyAnswer(progress, "q1", true).progress;
    progress = applyAnswer(progress, "q2", true).progress;
    const result = finishActivity(progress, "genesis-u01-l01", 2, 2, false, 0.8, new Date(2026, 9, 15, 12));
    expect(result.xpEarned).toBe(10 + 20 + 10);
    expect(result.progress.xp).toBe(40);
  });

  it("bônus de conclusão só na primeira aprovação", () => {
    const first = finishActivity(createInitialProgress(), "genesis-u01-l01", 2, 2, false, 0.8, new Date(2026, 9, 15, 12));
    const replay = finishActivity(first.progress, "genesis-u01-l01", 2, 2, false, 0.8, new Date(2026, 9, 15, 13));
    expect(replay.xpEarned).toBe(10);
    expect(replay.progress.xp).toBe(first.progress.xp + 10);
  });

  it("checkpoint reprovado rende só as respostas corretas", () => {
    const failed = finishActivity(createInitialProgress(), "genesis-u01-cp", 5, 3, true, 0.8, new Date(2026, 9, 15, 12));
    expect(failed.xpEarned).toBe(15);
  });
});

describe("contas no mesmo aparelho", () => {
  const withXp = (xp: number, lessons: string[]): MobileProgress => ({ ...createInitialProgress(), xp, completedLessonIds: lessons });

  it("XP do convidado soma ao entrar numa conta com mais XP", () => {
    const merged = mergeGuestProgress(withXp(900, ["l01"]), withXp(35, ["l01", "l02"]));
    expect(merged.xp).toBe(935);
    expect(merged.completedLessonIds).toEqual(["l01", "l02"]);
  });

  it("troca de conta não mostra nem reivindica o progresso da outra pessoa", async () => {
    const buckets = new Map<string, MobileProgress>();
    const claimed: string[] = [];
    const storage = {
      load: async (key: string) => buckets.get(key),
      save: async (progress: MobileProgress, key: string) => { buckets.set(key, progress); },
      claimGuestQueue: async (userId: string) => { claimed.push(userId); },
      guestOwnerKey: GUEST_OWNER_KEY
    };
    const a = ownerKeyFor("user-a");
    const b = ownerKeyFor("user-b");
    buckets.set(a, withXp(1000, ["l01"]));

    const guest = withXp(30, ["l05"]);
    const asA = await resolveOwnerProgress({ previousOwner: GUEST_OWNER_KEY, nextOwner: a, current: guest }, storage);
    expect(asA.xp).toBe(1030);
    expect(claimed).toEqual(["user-a"]);
    expect(buckets.get(GUEST_OWNER_KEY)?.xp).toBe(0);

    const signedOut = await resolveOwnerProgress({ previousOwner: a, nextOwner: GUEST_OWNER_KEY, current: asA }, storage);
    expect(signedOut.xp).toBe(0);
    const asB = await resolveOwnerProgress({ previousOwner: GUEST_OWNER_KEY, nextOwner: b, current: signedOut }, storage);
    expect(asB.xp).toBe(0);
    expect(asB.completedLessonIds).toEqual([]);

    const switched = await resolveOwnerProgress({ previousOwner: b, nextOwner: a, current: asB }, storage);
    expect(switched.xp).toBe(1030);
  });
});

describe("perfil", () => {
  it("salvar sem mexer no avatar não apaga o avatar definido na Web", () => {
    const update = buildProfileUpdate({ name: "", currentName: "Ana", username: "ana", avatarUrl: "", currentAvatarUrl: "https://x/a.png" });
    expect(update).toEqual({ displayName: "Ana", username: "ana" });
    expect("avatarUrl" in update).toBe(false);
    expect(buildProfileUpdate({ name: "", currentName: "Ana", username: "ana", avatarUrl: " https://x/b.png ", currentAvatarUrl: "https://x/a.png" }).avatarUrl)
      .toBe("https://x/b.png");
  });
});
