import { describe, expect, it } from "vitest";
import { exerciseById } from "./catalog";
import { OPTION_BALANCE } from "./optionBalance";

type Choice = { id: string; text: string };

function choiceExercises() {
  return [...exerciseById.values()].flatMap((exercise) =>
    exercise.type === "multiple-choice" || exercise.type === "fill-choice"
      ? [{ id: exercise.id, options: exercise.options as Choice[], correct: exercise.correctOptionId }]
      : []
  );
}

describe("equilíbrio do tamanho das alternativas", () => {
  const all = choiceExercises();
  const everything = all;

  it("aplica todas as alternativas reescritas ao catálogo", () => {
    const byId = new Map(everything.flatMap((q) => q.options.map((o) => [o.id, o.text] as const)));
    for (const [optionId, [, balanced]] of Object.entries(OPTION_BALANCE)) {
      // Perguntas trocadas por conteúdo enriquecido deixam de existir; o ajuste delas fica sem efeito.
      if (!byId.has(optionId)) continue;
      expect(byId.get(optionId), optionId).toBe(balanced);
    }
  });

  it("nunca reescreve a alternativa correta", () => {
    const correctIds = new Set(everything.map((q) => q.correct));
    for (const optionId of Object.keys(OPTION_BALANCE)) expect(correctIds.has(optionId), optionId).toBe(false);
  });

  it("a correta nunca é mais de 5% maior que a maior alternativa errada", () => {
    const offenders = all.filter((q) => {
      const correct = q.options.find((o) => o.id === q.correct)!.text.length;
      const longestWrong = Math.max(...q.options.filter((o) => o.id !== q.correct).map((o) => o.text.length));
      return correct > 1.05 * longestWrong;
    });
    expect(offenders.map((q) => q.id)).toEqual([]);
  });

  it("a correta raramente é a estritamente mais longa", () => {
    const longest = all.filter((q) => {
      const correct = q.options.find((o) => o.id === q.correct)!.text.length;
      return q.options.every((o) => o.id === q.correct || o.text.length < correct);
    });
    expect(longest.length / all.length).toBeLessThan(0.1);
  });
});
