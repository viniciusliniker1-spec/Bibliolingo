import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { initialState } from "../state/initialState";
import { loadState, saveState } from "./database";

describe("IndexedDB repository", () => {
  it("persiste e restaura o progresso estruturado", async () => {
    await saveState({ ...initialState, xp: 75, storageRevision: 2 });
    const restored = await loadState();
    expect(restored?.xp).toBe(75);
    expect(restored?.storageRevision).toBe(2);
  });
});

describe("IndexedDB por dono", () => {
  it("isola o progresso de cada conta", async () => {
    await saveState({ ...initialState, xp: 10, storageRevision: 1 }, "user:one");
    await saveState({ ...initialState, xp: 20, storageRevision: 1 }, "user:two");
    expect((await loadState("user:one"))?.xp).toBe(10);
    expect((await loadState("user:two"))?.xp).toBe(20);
    expect(await loadState("user:three")).toBeUndefined();
  });
});

describe("migração do registro único antigo", () => {
  it("o registro antigo é adotado uma única vez por quem abre o app", async () => {
    const { openDB } = await import("idb");
    const db = await openDB("bibliolingo", 1);
    await db.put("appState", { ...initialState, xp: 77 }, "current");
    expect((await loadState("user:legacy"))?.xp).toBe(77);
    expect(await db.get("appState", "current")).toBeUndefined();
    expect(await loadState("user:someone-else")).toBeUndefined();
  });
});
