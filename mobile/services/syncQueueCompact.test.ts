import { describe, expect, it } from "vitest";
import type { SyncEvent } from "../../src/sync/types";
import { compactPendingEvents, MAX_PENDING_ANSWER_EVENTS } from "./syncCore";

const event = (id: number, eventType: SyncEvent["eventType"]): SyncEvent => ({ eventId: `e${id}`, eventType } as SyncEvent);

describe("fila de envio compacta", () => {
  it("mantém só a última sessão ativa e preserva a ordem dos demais eventos", () => {
    const queue = [event(1, "active_session.updated"), event(2, "answer.recorded"), event(3, "active_session.updated"), event(4, "lesson.completed"), event(5, "active_session.updated")];
    expect(compactPendingEvents(queue).map((item) => item.eventId)).toEqual(["e2", "e4", "e5"]);
  });

  it("limita as respostas soltas e nunca descarta conclusões ou conquistas", () => {
    const queue: SyncEvent[] = [event(0, "lesson.completed")];
    for (let i = 1; i <= MAX_PENDING_ANSWER_EVENTS + 40; i += 1) queue.push(event(i, "answer.recorded"));
    queue.push(event(9000, "checkpoint.completed"), event(9001, "achievement.unlocked"));
    const kept = compactPendingEvents(queue);
    expect(kept.filter((item) => item.eventType === "answer.recorded")).toHaveLength(MAX_PENDING_ANSWER_EVENTS);
    expect(kept.map((item) => item.eventId)).toEqual(expect.arrayContaining(["e0", "e9000", "e9001"]));
    expect(kept.find((item) => item.eventId === "e1")).toBeUndefined();
    expect(kept.find((item) => item.eventId === `e${MAX_PENDING_ANSWER_EVENTS + 40}`)).toBeDefined();
  });

  it("não mexe em fila pequena", () => {
    const queue = [event(1, "answer.recorded"), event(2, "lesson.completed")];
    expect(compactPendingEvents(queue)).toEqual(queue);
  });
});
