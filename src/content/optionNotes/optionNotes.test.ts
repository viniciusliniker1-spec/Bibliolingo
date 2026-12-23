import { describe, expect, it } from "vitest";
import { journeyBooks } from "../catalog";
import { genesisOptionNotes } from "./genesis";

const exercises = journeyBooks.flatMap((book) => book.units.flatMap((unit) => [
  ...unit.lessons.flatMap((lesson) => lesson.steps.filter((step) => step.type !== "learn")),
  ...unit.checkpoint.exercises
]).map((exercise) => ({ book: book.id, exercise })));

describe("explicação das alternativas erradas", () => {
  it("Gênesis tem um motivo próprio para cada alternativa errada, e só para elas", () => {
    const wrong = exercises.filter((item) => item.book === "genesis").flatMap(({ exercise }) =>
      exercise.type === "multiple-choice" || exercise.type === "fill-choice" ? exercise.options.filter((option) => option.id !== exercise.correctOptionId).map((option) => option.id) : []);
    expect(Object.keys(genesisOptionNotes).sort()).toEqual([...wrong].sort());
    for (const [id, note] of Object.entries(genesisOptionNotes)) expect(note, id).toMatch(/^.{12,170}[.]$/);
  });

  it("nenhum livro mostra mais a frase genérica", () => {
    for (const { exercise } of exercises) {
      if (exercise.type !== "multiple-choice" && exercise.type !== "fill-choice") continue;
      for (const text of Object.values(exercise.optionExplanations ?? {})) expect(text).not.toContain("retome o objetivo");
    }
  });
});
