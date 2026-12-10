import { describe, expect, it } from "vitest";
import { exerciseAnswerDetails } from "../domain/noahLearning";
import { displayOrderForOptions, isPositionalOption, seededShuffle } from "../lib/shuffle";
import type { Exercise, FillChoiceExercise, MultipleChoiceExercise } from "../types/content";
import { journeyBooks } from "./catalog";

type ChoiceExercise = MultipleChoiceExercise | FillChoiceExercise;

const choiceExercises: ChoiceExercise[] = journeyBooks.flatMap((book) =>
  book.units.flatMap((unit) => [
    ...unit.lessons.flatMap((lesson) => lesson.steps.filter((step): step is Exercise => step.type !== "learn")),
    ...unit.checkpoint.exercises
  ])
).filter((exercise): exercise is ChoiceExercise => exercise.type !== "word-blocks");

describe("ordem das alternativas na tela", () => {
  it("nenhuma posição concentra mais de 35% das respostas corretas", () => {
    expect(choiceExercises.length).toBeGreaterThan(3000);
    const positions = new Map<number, number>();
    for (const exercise of choiceExercises) {
      const shown = displayOrderForOptions(exercise.id, exercise.options);
      const index = shown.findIndex((option) => option.id === exercise.correctOptionId);
      expect(index).toBeGreaterThanOrEqual(0);
      positions.set(index, (positions.get(index) ?? 0) + 1);
    }
    for (const [position, total] of positions) {
      expect(total / choiceExercises.length, "posição " + position).toBeLessThanOrEqual(0.35);
    }
  });

  it("mantém as mesmas alternativas (ids e textos) e a mesma ordem a cada exibição", () => {
    for (const exercise of choiceExercises) {
      const first = displayOrderForOptions(exercise.id, exercise.options);
      const again = displayOrderForOptions(exercise.id, exercise.options);
      expect(again.map((option) => option.id)).toEqual(first.map((option) => option.id));
      expect([...first].sort((a, b) => a.id.localeCompare(b.id))).toEqual(
        [...exercise.options].sort((a, b) => a.id.localeCompare(b.id))
      );
    }
  });

  it("confere a resposta pelo id depois de embaralhar", () => {
    const exercise = choiceExercises.find((item) => item.options[0].id === item.correctOptionId);
    expect(exercise).toBeDefined();
    if (!exercise) return;
    const shown = displayOrderForOptions(exercise.id, exercise.options);
    const correct = shown.find((option) => option.id === exercise.correctOptionId)!;
    const wrong = shown.find((option) => option.id !== exercise.correctOptionId)!;
    // A tela grava o id clicado; a verificação compara com correctOptionId.
    expect(correct.id === exercise.correctOptionId).toBe(true);
    expect(wrong.id === exercise.correctOptionId).toBe(false);
    const details = exerciseAnswerDetails(exercise, wrong.id);
    expect(details.selectedAnswer).toBe(wrong.text);
    expect(details.correctAnswer).toBe(exercise.options.find((option) => option.id === exercise.correctOptionId)?.text);
    expect(exercise.optionExplanations?.[wrong.id]).toBeTruthy();
  });

  it("deixa no fim alternativas que dependem da posição", () => {
    const options = [
      { id: "x-a1", text: "Primeira" },
      { id: "x-a2", text: "Todas as anteriores" },
      { id: "x-a3", text: "Segunda" },
      { id: "x-a4", text: "Terceira" },
      { id: "x-a5", text: "A e B" }
    ];
    const shown = displayOrderForOptions("x", options);
    expect(shown.slice(-2).map((option) => option.id)).toEqual(["x-a2", "x-a5"]);
    expect(isPositionalOption("Nenhuma das anteriores")).toBe(true);
    expect(isPositionalOption("Ambas são tradução literal")).toBe(false);
    expect(seededShuffle([1, 2, 3, 4], "s")).toEqual(seededShuffle([1, 2, 3, 4], "s"));
  });
});

describe("perguntas de ênfase central geradas por título de lição", () => {
  const templated = choiceExercises.filter((exercise) =>
    exercise.type === "multiple-choice" && exercise.prompt.startsWith("Qual é a ênfase central de ")
  );
  const titlesByBook = new Map<string, Set<string>>();
  for (const book of journeyBooks) {
    titlesByBook.set(book.id, new Set(book.units.flatMap((unit) => unit.lessons.map((lesson) => lesson.title))));
  }

  it("usa como distratores títulos de lições de outros livros, com feedback próprio", () => {
    expect(templated.length).toBeGreaterThan(1000);
    for (const exercise of templated) {
      const ownTitles = titlesByBook.get(journeyBooks.find((book) => book.units.some((unit) =>
        unit.checkpoint.exercises.includes(exercise) ||
        unit.lessons.some((lesson) => lesson.steps.includes(exercise))
      ))!.id)!;
      const texts = exercise.options.map((option) => option.text);
      expect(new Set(texts).size, exercise.id).toBe(texts.length);
      for (const option of exercise.options) {
        if (option.id === exercise.correctOptionId) continue;
        expect(ownTitles.has(option.text), exercise.id + ": " + option.text).toBe(false);
        expect(exercise.optionExplanations?.[option.id]).toMatch(
          new RegExp("^Essa ênfase pertence a .+, não a " + exercise.reference.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\.$")
        );
      }
    }
  });
});
