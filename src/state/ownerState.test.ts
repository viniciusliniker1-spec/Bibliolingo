import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { deleteState, loadState, saveState } from "../storage/database";
import { createSyncEvent } from "../sync/engine";
import { GUEST_OWNER_KEY, ownerKeyFor } from "../sync/ownership";
import { deleteSyncMetadata, readSyncMetadata, updateSyncMetadata } from "../sync/webStorage";
import type { AppState } from "../types/progress";
import { initialState } from "./initialState";
import { freshStateForOwner, mergeGuestIntoAccount, resolveOwnerState } from "./ownerState";

const onboarded: AppState = { ...initialState, profile: { ...initialState.profile, onboarded: true } };

function progress(xp: number, lessons: string[], extra: Partial<AppState> = {}): AppState {
  return { ...onboarded, xp, completedLessonIds: lessons, ...extra };
}

function guestEvent(activity: string) {
  return createSyncEvent({
    deviceId: "11111111-1111-4111-8111-111111111111",
    platform: "web",
    eventType: "lesson.completed",
    payload: { activity_id: activity, total: 2, correct: 2 }
  });
}

describe("progresso separado por conta", () => {
  it("mescla ganhos do convidado somando XP e unindo atividades", () => {
    const account = progress(500, ["l01", "l02"], { lastStudyDate: "2026-12-01", streak: 3, bestStreak: 7 });
    const guest = progress(60, ["l02", "l03"], { lastStudyDate: "2026-12-09", streak: 1, bestStreak: 1 });
    const merged = mergeGuestIntoAccount(account, guest);
    expect(merged.xp).toBe(560);
    expect(merged.completedLessonIds).toEqual(["l01", "l02", "l03"]);
    expect(merged.bestStreak).toBe(7);
    expect(merged.lastStudyDate).toBe("2026-12-09");
  });

  it("estado novo de outro dono não herda progresso, só preferências do aparelho", () => {
    const previous = progress(900, ["l01"], {
      settings: { ...initialState.settings, soundEnabled: false },
      attempts: [{ id: "a", questionId: "q", lessonId: "l01", conceptId: "c", correct: true, difficulty: "easy", answeredAt: "2026-12-01T00:00:00Z", mode: "lesson" }]
    });
    const fresh = freshStateForOwner(previous);
    expect(fresh.xp).toBe(0);
    expect(fresh.completedLessonIds).toEqual([]);
    expect(fresh.attempts).toEqual([]);
    expect(fresh.settings.soundEnabled).toBe(false);
    expect(fresh.profile.onboarded).toBe(true);
  });

  it("convidado -> conta A -> sai -> conta B: B nunca vê nem envia o progresso de A", async () => {
    const userA = "aaaaaaaa-0000-4000-8000-000000000001";
    const userB = "bbbbbbbb-0000-4000-8000-000000000002";
    const keyA = ownerKeyFor(userA);
    const keyB = ownerKeyFor(userB);

    // Convidado estuda e enfileira um evento sem dono.
    const guestState = progress(40, ["genesis-u01-l01"]);
    await saveState(guestState, GUEST_OWNER_KEY);
    const pending = guestEvent("genesis-u01-l01");
    await updateSyncMetadata(GUEST_OWNER_KEY, (current) => ({ ...current, pendingEvents: [pending] }));

    // Entra na conta A: o progresso do convidado passa para A.
    const stateA = await resolveOwnerState({ previousOwner: GUEST_OWNER_KEY, nextOwner: keyA, current: guestState });
    expect(stateA.xp).toBe(40);
    expect((await loadState(keyA))?.completedLessonIds).toEqual(["genesis-u01-l01"]);
    const queueA = await readSyncMetadata(keyA);
    expect(queueA.pendingEvents.map((item) => [item.eventId, item.ownerId])).toEqual([[pending.eventId, userA]]);
    expect((await readSyncMetadata(GUEST_OWNER_KEY)).pendingEvents).toEqual([]);
    expect((await loadState(GUEST_OWNER_KEY))?.xp).toBe(0);

    // A estuda mais e sai: o convidado começa limpo.
    const stateA2 = { ...stateA, xp: 140 };
    await saveState(stateA2, keyA);
    const guestAfter = await resolveOwnerState({ previousOwner: keyA, nextOwner: GUEST_OWNER_KEY, current: stateA2 });
    expect(guestAfter.xp).toBe(0);
    expect(guestAfter.completedLessonIds).toEqual([]);

    // B entra: não recebe nada de A (nem progresso, nem fila para "mesclar").
    const stateB = await resolveOwnerState({ previousOwner: GUEST_OWNER_KEY, nextOwner: keyB, current: guestAfter });
    expect(stateB.xp).toBe(0);
    expect(stateB.completedLessonIds).toEqual([]);
    expect((await readSyncMetadata(keyB)).pendingEvents).toEqual([]);

    // A volta: o progresso de A continua lá.
    const backToA = await resolveOwnerState({ previousOwner: keyB, nextOwner: keyA, current: stateB });
    expect(backToA.xp).toBe(140);
  });

  it("convidado entrando numa conta com mais XP soma os ganhos do convidado", async () => {
    const user = "cccccccc-0000-4000-8000-000000000003";
    const key = ownerKeyFor(user);
    await saveState(progress(1000, ["l01"]), key);
    const guest = progress(25, ["l09"]);
    const merged = await resolveOwnerState({ previousOwner: GUEST_OWNER_KEY, nextOwner: key, current: guest });
    expect(merged.xp).toBe(1025);
    expect(merged.completedLessonIds).toEqual(["l01", "l09"]);
  });

  it("excluir a conta apaga o progresso e a fila locais dela", async () => {
    const user = "dddddddd-0000-4000-8000-000000000004";
    const key = ownerKeyFor(user);
    await saveState(progress(300, ["l01"]), key);
    await updateSyncMetadata(key, (current) => ({ ...current, pendingEvents: [{ ...guestEvent("l01"), ownerId: user }] }));
    await Promise.all([deleteState(key), deleteSyncMetadata(key)]);
    // Um salvamento atrasado depois da exclusão não recria os dados.
    await saveState(progress(301, ["l01"]), key);
    await updateSyncMetadata(key, (current) => ({ ...current, pendingEvents: [{ ...guestEvent("l02"), ownerId: user }] }));
    expect(await loadState(key)).toBeUndefined();
    expect((await readSyncMetadata(key)).pendingEvents).toEqual([]);
  });
});
