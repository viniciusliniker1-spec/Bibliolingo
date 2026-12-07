import { describe, expect, it } from "vitest";
import { buildSession, DEFAULT_MEMORY_PREFS, normalizeMemoryPrefs, reviewForecast } from "./memorySession";

const cards = Array.from({ length: 30 }, (_, index) => ({ id: `card-${index}` }));

describe("sessão de revisão", () => {
  it("o padrão é o que o app sempre fez: 5 versículos, na ordem guardada", () => {
    expect(buildSession(cards, DEFAULT_MEMORY_PREFS, "x").map((card) => card.id)).toEqual(cards.slice(0, 5).map((card) => card.id));
  });

  it("respeita o limite escolhido e 'todos'", () => {
    expect(buildSession(cards, { limit: 10, shuffle: false }, "x")).toHaveLength(10);
    expect(buildSession(cards, { limit: 50, shuffle: false }, "x")).toHaveLength(30);
    expect(buildSession(cards, { limit: "all", shuffle: false }, "x")).toHaveLength(30);
    expect(buildSession([], { limit: 5, shuffle: true }, "x")).toEqual([]);
  });

  it("embaralhar muda a ordem, não perde nem repete versículo e é estável para a mesma semente", () => {
    const shuffled = buildSession(cards, { limit: "all", shuffle: true }, "sessão-1");
    expect(shuffled.map((card) => card.id)).not.toEqual(cards.map((card) => card.id));
    expect(new Set(shuffled.map((card) => card.id)).size).toBe(30);
    expect(buildSession(cards, { limit: "all", shuffle: true }, "sessão-1")).toEqual(shuffled);
    expect(buildSession(cards, { limit: "all", shuffle: true }, "sessão-2")).not.toEqual(shuffled);
  });

  it("com limite, embaralhar escolhe entre todos os que vencem, e não muda a lista original", () => {
    const copy = [...cards];
    const picked = buildSession(cards, { limit: 5, shuffle: true }, "sessão-3");
    expect(picked).toHaveLength(5);
    expect(cards).toEqual(copy);
  });

  it("preferências inválidas ou antigas viram o padrão", () => {
    expect(normalizeMemoryPrefs(undefined)).toEqual(DEFAULT_MEMORY_PREFS);
    expect(normalizeMemoryPrefs({ limit: 7, shuffle: "sim" })).toEqual(DEFAULT_MEMORY_PREFS);
    expect(normalizeMemoryPrefs({ limit: "all", shuffle: true })).toEqual({ limit: "all", shuffle: true });
  });
});

describe("previsão de revisões", () => {
  it("atrasadas contam em hoje; futuras no dia certo; fora da janela não entram", () => {
    const days = reviewForecast(["2026-12-01", "2026-12-07", "2026-12-07", "2026-12-09", "2026-12-31", "2027-03-01"], "2026-12-07", 28);
    expect(days).toHaveLength(28);
    expect(days[0]).toEqual({ date: "2026-12-07", count: 3 });
    expect(days[2]).toEqual({ date: "2026-12-09", count: 1 });
    expect(days.find((day) => day.date === "2026-12-31")?.count).toBe(1);
    expect(days.find((day) => day.date === "2027-03-01")).toBeUndefined();
    expect(days.reduce((sum, day) => sum + day.count, 0)).toBe(5);
  });

  it("atravessa mês e ano sem pular dia", () => {
    const days = reviewForecast([], "2026-12-28", 6);
    expect(days.map((day) => day.date)).toEqual(["2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
  });
});
