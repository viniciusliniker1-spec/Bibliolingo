import { describe, expect, it } from "vitest";
import { daysBetween, gradeForTraining, intervalDays, memoryOfCard, retrievability, scheduleReview, type FsrsMemory } from "./fsrs";

describe("FSRS 4.5", () => {
  it("a chance de lembrar é 100% agora e 90% quando passa a estabilidade em dias", () => {
    expect(retrievability(0, 5)).toBeCloseTo(1, 10);
    expect(retrievability(5, 5)).toBeCloseTo(0.9, 6);
    expect(retrievability(50, 5)).toBeLessThan(retrievability(5, 5));
  });

  it("com 90% de retenção o intervalo é a própria estabilidade", () => {
    expect(intervalDays(7)).toBeCloseTo(7, 6);
    expect(intervalDays(7, 0.8)).toBeGreaterThan(7);
  });

  it("primeira revisão: errar repete hoje; bom vira ~4 dias; as notas ficam em ordem", () => {
    expect(scheduleReview(undefined, 1, 0).days).toBe(0);
    const [hard, good, easy] = ([2, 3, 4] as const).map((grade) => scheduleReview(undefined, grade, 0));
    expect(good.days).toBe(4);
    expect(hard.days).toBeLessThan(good.days);
    expect(good.days).toBeLessThan(easy.days);
    expect(good.memory.difficulty).toBeCloseTo(5.1618, 3);
    expect(easy.memory.difficulty).toBeLessThan(good.memory.difficulty);
  });

  it("acertar no dia certo aumenta a estabilidade e os intervalos crescem a cada revisão", () => {
    let memory: FsrsMemory | undefined;
    let last = 0;
    const gaps: number[] = [];
    for (let i = 0; i < 5; i += 1) {
      const result = scheduleReview(memory, 3, memory ? last : 0);
      if (memory) expect(result.memory.stability).toBeGreaterThan(memory.stability);
      memory = result.memory;
      last = result.days;
      gaps.push(result.days);
    }
    expect(gaps).toEqual([...gaps].sort((a, b) => a - b));
    expect(gaps[4]).toBeGreaterThan(gaps[1] * 3);
  });

  it("revisar com atraso (mais esquecido) rende mais estabilidade do que revisar cedo", () => {
    const memory: FsrsMemory = { stability: 10, difficulty: 5 };
    const early = scheduleReview(memory, 3, 2).memory.stability;
    const late = scheduleReview(memory, 3, 20).memory.stability;
    expect(late).toBeGreaterThan(early);
  });

  it("errar derruba a estabilidade, nunca a aumenta, e volta para hoje", () => {
    const memory: FsrsMemory = { stability: 30, difficulty: 5 };
    const lapse = scheduleReview(memory, 1, 30);
    expect(lapse.days).toBe(0);
    expect(lapse.memory.stability).toBeLessThan(memory.stability);
    expect(lapse.memory.difficulty).toBeGreaterThan(memory.difficulty);
  });

  it("dificuldade fica entre 1 e 10 mesmo depois de muitos erros ou muitos acertos fáceis", () => {
    let hard: FsrsMemory = { stability: 5, difficulty: 9.9 };
    let easy: FsrsMemory = { stability: 5, difficulty: 1.1 };
    for (let i = 0; i < 20; i += 1) {
      hard = scheduleReview(hard, 1, 5).memory;
      easy = scheduleReview(easy, 4, 5).memory;
    }
    expect(hard.difficulty).toBeLessThanOrEqual(10);
    expect(easy.difficulty).toBeGreaterThanOrEqual(1);
  });

  it("o intervalo respeita o mínimo de 1 dia e o teto", () => {
    expect(scheduleReview({ stability: 0.2, difficulty: 8 }, 2, 0.2).days).toBeGreaterThanOrEqual(1);
    expect(scheduleReview({ stability: 100000, difficulty: 2 }, 4, 100000).days).toBeLessThanOrEqual(3650);
  });
});

describe("cartões salvos antes do FSRS", () => {
  it("cartão novo não tem memória; cartão revisado ganha estabilidade do intervalo que o nível já prometia", () => {
    expect(memoryOfCard({ box: 0, correctReviews: 0 })).toBeUndefined();
    expect(memoryOfCard({ box: 3, correctReviews: 2, lastReviewedAt: "2026-01-01T00:00:00.000Z" })?.stability).toBe(7);
    expect(memoryOfCard({ box: 5, correctReviews: 4, lastReviewedAt: "2026-01-01T00:00:00.000Z" })?.stability).toBe(30);
    expect(memoryOfCard({ box: 0, correctReviews: 1, lastReviewedAt: "2026-01-01T00:00:00.000Z" })?.stability).toBe(1);
  });

  it("usa a memória FSRS guardada quando ela existe", () => {
    expect(memoryOfCard({ box: 2, correctReviews: 3, stability: 12.5, difficulty: 6 })).toEqual({ stability: 12.5, difficulty: 6 });
    expect(memoryOfCard({ box: 2, correctReviews: 3, stability: 12.5, difficulty: 99 })?.difficulty).toBe(10);
  });

  it("dias entre revisões nunca é negativo nem NaN", () => {
    expect(daysBetween(undefined, new Date())).toBe(0);
    expect(daysBetween("lixo", new Date())).toBe(0);
    expect(daysBetween("2999-01-01T00:00:00.000Z", new Date("2026-01-01T00:00:00.000Z"))).toBe(0);
    expect(daysBetween("2026-01-01T00:00:00.000Z", new Date("2026-01-11T00:00:00.000Z"))).toBeCloseTo(10, 6);
  });
});

describe("nota do treino", () => {
  it("sem erros = bom; até 10% das palavras = difícil; acima disso = errou", () => {
    expect(gradeForTraining(0, 14)).toBe(3);
    expect(gradeForTraining(1, 14)).toBe(2);
    expect(gradeForTraining(2, 14)).toBe(1);
    expect(gradeForTraining(3, 30)).toBe(2);
    expect(gradeForTraining(4, 30)).toBe(1);
  });
});
