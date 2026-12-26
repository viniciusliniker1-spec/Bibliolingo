import { describe, expect, it } from "vitest";
import { formatCountdown, HEART_REGEN_MS, hasEnoughReviews, heartsToFull, isOutOfHearts, stepHeartTimer, type HeartsProgress } from "./hearts";

const base = (hearts: number, enabled = true): HeartsProgress => ({ hearts, settings: { heartsEnabled: enabled, maxHearts: 5 }, attempts: [] });
const step = (over: Partial<Parameters<typeof stepHeartTimer>[0]>) => stepHeartTimer({ hearts: 0, maxHearts: 5, enabled: true, now: 1_000_000, ...over });

describe("corações", () => {
  it("bloqueia só quando acabam, com corações ligados e fora da Formação", () => {
    expect(isOutOfHearts(base(0))).toBe(true);
    expect(isOutOfHearts(base(1))).toBe(false);
    expect(isOutOfHearts(base(0, false))).toBe(false);
    expect(isOutOfHearts(base(0), "formation")).toBe(false);
    expect(isOutOfHearts(base(0), "greek")).toBe(true);
  });

  it("calcula quantos faltam para encher", () => {
    expect(heartsToFull(base(0))).toBe(5);
    expect(heartsToFull(base(5))).toBe(0);
  });

  it("revisões bastam quando cobrem os corações que faltam", () => {
    expect(hasEnoughReviews(5, 0, 5)).toBe(true);
    expect(hasEnoughReviews(4, 0, 5)).toBe(false);
    expect(hasEnoughReviews(1, 4, 5)).toBe(true);
    expect(hasEnoughReviews(0, 4, 5)).toBe(false);
  });
});

describe("relógio dos corações (5 minutos)", () => {
  it("começa quando os corações zeram", () => {
    const result = step({});
    expect(result.gained).toBe(0);
    expect(result.timer).toEqual({ startedAt: 1_000_000 });
    expect(result.nextInMs).toBe(HEART_REGEN_MS);
  });

  it("corre mesmo com muitas revisões disponíveis", () => {
    const result = step({ hearts: 1 });
    expect(result.timer).toEqual({ startedAt: 1_000_000 });
    expect(result.nextInMs).toBe(HEART_REGEN_MS);
  });

  it("corre também com corações sobrando, e para quando enchem", () => {
    const result = step({ hearts: 1 });
    expect(result.gained).toBe(0);
    expect(result.timer).toEqual({ startedAt: 1_000_000 });
    expect(result.nextInMs).toBe(HEART_REGEN_MS);
    const later = step({ hearts: 1, timer: { startedAt: 1_000_000 }, now: 1_000_000 + HEART_REGEN_MS });
    expect(later.gained).toBe(1);
    expect(later.timer).toEqual({ startedAt: 1_000_000 + HEART_REGEN_MS });
  });

  it("devolve 1 coração a cada 5 minutos e segue contando", () => {
    const timer = { startedAt: 1_000_000 };
    const first = step({ timer, now: 1_000_000 + HEART_REGEN_MS + 1000 });
    expect(first.gained).toBe(1);
    expect(first.timer).toEqual({ startedAt: 1_000_000 + HEART_REGEN_MS });
    expect(first.nextInMs).toBe(HEART_REGEN_MS - 1000);
    // com 1 coração o relógio continua, porque já estava contando
    const second = step({ hearts: 1, timer: first.timer, now: 1_000_000 + 2 * HEART_REGEN_MS });
    expect(second.gained).toBe(1);
  });

  it("acumula os corações do tempo em que o app ficou fechado, até o máximo", () => {
    const result = step({ timer: { startedAt: 1_000_000 }, now: 1_000_000 + 3 * HEART_REGEN_MS + 10 });
    expect(result.gained).toBe(3);
    const full = step({ timer: { startedAt: 1_000_000 }, now: 1_000_000 + 20 * HEART_REGEN_MS });
    expect(full).toEqual({ gained: 5 });
  });

  it("não faz nada com corações desligados ou cheios", () => {
    expect(step({ enabled: false })).toEqual({ gained: 0 });
    expect(step({ hearts: 5 })).toEqual({ gained: 0 });
  });

  it("não trava se o relógio do aparelho voltar atrás", () => {
    const result = step({ timer: { startedAt: 2_000_000 }, now: 1_000_000 });
    expect(result.gained).toBe(0);
    expect(result.timer).toEqual({ startedAt: 1_000_000 });
  });

  it("formata a contagem regressiva", () => {
    expect(formatCountdown(HEART_REGEN_MS)).toBe("5:00");
    expect(formatCountdown(61_000)).toBe("1:01");
    expect(formatCountdown(0)).toBe("0:00");
  });
});
