import { beforeEach, describe, expect, it, vi } from "vitest";
const storage = vi.hoisted(() => new Map<string, string>());
vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(async (key: string) => storage.get(key) ?? null),
    setItem: vi.fn(async (key: string, value: string) => { storage.set(key, value); }),
    removeItem: vi.fn(async (key: string) => { storage.delete(key); })
  }
}));
import { addVerseMemoryCard, addVerseMemoryCards, loadMemoryCards, loadMemoryPrefs, recordMemoryReview, saveMemoryPrefs } from "./studyLibrary";
const KEY = "@bibliolingo/verse-memory/v1";
beforeEach(() => storage.clear());

const keyAfter = (days: number) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
};
const input = (n: number) => ({ id: `v${n}`, reference: `Ref ${n}`, text: `texto ${n}` });

describe("versículos guardados em lote", () => {
  it("guarda vários de uma vez, sem duplicar os que já existem", async () => {
    await addVerseMemoryCard(input(1));
    expect(await addVerseMemoryCards([input(1), input(2), input(3), input(3)])).toBe(2);
    const cards = await loadMemoryCards();
    expect(cards.map((card) => card.id).sort()).toEqual(["v1", "v2", "v3"]);
    expect(await addVerseMemoryCards([input(1), input(2)])).toBe(0);
  });

  it("não perde cartões que já estavam salvos nem o progresso deles", async () => {
    await addVerseMemoryCard(input(1));
    await recordMemoryReview("v1", { level: 2, grade: 3 });
    await addVerseMemoryCards([input(5), input(6)]);
    const kept = (await loadMemoryCards()).find((card) => card.id === "v1")!;
    expect(kept.box).toBe(2);
    expect(kept.stability).toBeGreaterThan(0);
  });
});

describe("revisão com FSRS", () => {
  it("primeira revisão boa: nível sobe, data vai para o futuro e o cartão ganha memória FSRS", async () => {
    await addVerseMemoryCard(input(1));
    const updated = await recordMemoryReview("v1", { level: 2, grade: 3, now: new Date() });
    expect(updated?.box).toBe(2);
    expect(updated?.correctReviews).toBe(1);
    expect(updated?.dueDate).toBe(keyAfter(4));
    expect(updated?.stability).toBeCloseTo(3.7145, 3);
    expect(updated?.lapses).toBe(0);
  });

  it("errar: repete hoje, conta erro e lapso", async () => {
    await addVerseMemoryCard(input(1));
    const updated = await recordMemoryReview("v1", { level: 0, grade: 1 });
    expect(updated?.dueDate).toBe(keyAfter(0));
    expect(updated?.incorrectReviews).toBe(1);
    expect(updated?.lapses).toBe(1);
  });

  it("cartão antigo, sem campos FSRS, continua abrindo e é convertido na primeira revisão", async () => {
    storage.set(KEY, JSON.stringify([{ id: "velho", reference: "João 3:16", text: "t", box: 3, dueDate: "2026-01-01", createdAt: "2025-12-01T00:00:00.000Z", lastReviewedAt: "2025-12-25T00:00:00.000Z", correctReviews: 3, incorrectReviews: 0 }]));
    const before = (await loadMemoryCards())[0];
    expect(before.stability).toBeUndefined();
    const updated = await recordMemoryReview("velho", { level: 4, grade: 3, now: new Date("2026-01-01T00:00:00.000Z") });
    expect(updated?.reference).toBe("João 3:16");
    expect(updated?.box).toBe(4);
    expect(updated!.stability!).toBeGreaterThan(7);
    expect(updated?.difficulty).toBeGreaterThan(1);
  });

  it("revisar um cartão que não existe não cria nada", async () => {
    await addVerseMemoryCard(input(1));
    expect(await recordMemoryReview("nao-existe", { level: 1, grade: 3 })).toBeUndefined();
    expect(await loadMemoryCards()).toHaveLength(1);
  });
});

describe("preferências da revisão", () => {
  it("padrão quando nunca salvou, e guarda o que foi escolhido", async () => {
    expect(await loadMemoryPrefs()).toEqual({ limit: 5, shuffle: false });
    await saveMemoryPrefs({ limit: 20, shuffle: true });
    expect(await loadMemoryPrefs()).toEqual({ limit: 20, shuffle: true });
  });

  it("lixo salvo não quebra a tela", async () => {
    storage.set("@bibliolingo/memory-prefs/v1", "{não é json");
    expect(await loadMemoryPrefs()).toEqual({ limit: 5, shuffle: false });
  });
});
