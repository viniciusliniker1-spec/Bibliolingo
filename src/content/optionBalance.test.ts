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

const isCheckpointId = (id: string) => /-checkpoint-|-cp-/.test(id);

describe("equilíbrio do tamanho das alternativas", () => {
  const everything = choiceExercises();
  // Os exercícios de lição já foram equilibrados; os de checkpoint entram na próxima etapa.
  const all = everything.filter((q) => !isCheckpointId(q.id));

  it("aplica todas as alternativas reescritas ao catálogo", () => {
    const byId = new Map(everything.flatMap((q) => q.options.map((o) => [o.id, o.text] as const)));
    for (const [optionId, [, balanced]] of Object.entries(OPTION_BALANCE)) {
      expect(byId.get(optionId), optionId).toBe(balanced);
    }
  });

  it("nunca reescreve a alternativa correta", () => {
    const correctIds = new Set(everything.map((q) => q.correct));
    for (const optionId of Object.keys(OPTION_BALANCE)) expect(correctIds.has(optionId), optionId).toBe(false);
  });

  it("a correta não é muito maior que todas as erradas", () => {
    const offenders = all.filter((q) => {
      const correct = q.options.find((o) => o.id === q.correct)!.text.length;
      const longestWrong = Math.max(...q.options.filter((o) => o.id !== q.correct).map((o) => o.text.length));
      return correct >= 1.3 * longestWrong && correct - longestWrong >= 6;
    });
    expect(offenders.map((q) => q.id)).toEqual([]);
  });

  it("a correta é a mais longa em proporção moderada", () => {
    const longest = all.filter((q) => {
      const correct = q.options.find((o) => o.id === q.correct)!.text.length;
      return q.options.every((o) => o.id === q.correct || o.text.length < correct);
    });
    expect(longest.length / all.length).toBeLessThan(0.3);
  });
});
