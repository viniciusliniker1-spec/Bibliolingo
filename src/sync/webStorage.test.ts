import "fake-indexeddb/auto";
import { openDB } from "idb";
import { describe, expect, it } from "vitest";
import { createSyncEvent } from "./engine";
import { readSyncMetadata, updateSyncMetadata } from "./webStorage";

const make = (activity: string) => createSyncEvent({
  deviceId: "11111111-1111-4111-8111-111111111111",
  platform: "web",
  eventType: "lesson.completed",
  payload: { activity_id: activity, total: 1, correct: 1 }
});

describe("fila web por dono", () => {
  it("a fila antiga vai para a conta ativa na atualização, com dono carimbado", async () => {
    const legacy = make("l01");
    const db = await openDB("bibliolingo-sync", 1, {
      upgrade(database) { database.createObjectStore("metadata"); }
    });
    await db.put("metadata", { cursor: { lastServerSequence: 4 }, pendingEvents: [legacy], status: "error" }, "current");
    db.close();
    const adopted = await readSyncMetadata("user:alice");
    expect(adopted.pendingEvents.map((item) => item.ownerId)).toEqual(["alice"]);
    expect((await readSyncMetadata("user:bob")).pendingEvents).toEqual([]);
  });

  it("escritas concorrentes não se sobrescrevem", async () => {
    const events = Array.from({ length: 20 }, (_, index) => make(`l${index}`));
    await Promise.all(events.map((item) => updateSyncMetadata("user:carol", (current) => ({
      ...current,
      pendingEvents: [...current.pendingEvents, item]
    }))));
    expect((await readSyncMetadata("user:carol")).pendingEvents).toHaveLength(20);
  });
});
