import { describe, expect, it } from "vitest";
import { journeyBooks } from "../catalog";
import { loadOptionNotes, optionFeedback } from ".";
import { optionNoteLoaders } from "./loaders";

const exercisesOf = (book: (typeof journeyBooks)[number]) => book.units.flatMap((unit) => [
  ...unit.lessons.flatMap((lesson) => lesson.steps.flatMap((step) => step.type === "learn" ? [] : [step])),
  ...unit.checkpoint.exercises
]);

describe("explicação das alternativas erradas", () => {
  it("cada livro escrito tem um motivo para cada alternativa errada, e só para elas", async () => {
    for (const book of journeyBooks) {
      const loader = optionNoteLoaders[book.id];
      expect(loader, book.id).toBeDefined();
      const notes = (await loader() as { default: Record<string, Record<string, string>> }).default;
      const expected: string[] = [];
      for (const exercise of exercisesOf(book)) {
        if (exercise.type === "word-blocks") continue;
        for (const option of exercise.options) if (option.id !== exercise.correctOptionId) expected.push(option.id);
      }
      const written = Object.entries(notes).flatMap(([exercise, options]) => Object.keys(options).map((option) => `${book.id}-${exercise}-${option}`));
      expect(written.sort(), book.id).toEqual(expected.sort());
      for (const options of Object.values(notes)) for (const note of Object.values(options)) expect(note.length, note).toBeGreaterThan(9);
    }
  });

  it("mostra o motivo da alternativa antes da explicação, e só depois de carregar o livro", async () => {
    const exercise = exercisesOf(journeyBooks[0]).find((item) => item.type !== "word-blocks")!;
    const wrong = exercise.options.find((option) => option.id !== exercise.correctOptionId)!;
    const base = exercise.optionExplanations![wrong.id];
    expect(optionFeedback(exercise, wrong.id)).toBe(base);
    await loadOptionNotes(exercise.id);
    const text = optionFeedback(exercise, wrong.id)!;
    expect(text.endsWith(base)).toBe(true);
    expect(text.length).toBeGreaterThan(base.length);
    expect(optionFeedback(exercise, exercise.correctOptionId)).toBe(exercise.optionExplanations![exercise.correctOptionId]);
  });

  it("nenhum livro mostra mais a frase genérica", () => {
    for (const exercise of journeyBooks.flatMap(exercisesOf)) {
      if (exercise.type === "word-blocks") continue;
      for (const text of Object.values(exercise.optionExplanations ?? {})) expect(text).not.toContain("retome o objetivo");
    }
  });

  // Os motivos falam do texto de cada alternativa. Se este teste falhar, releia os motivos do livro
  // que mudou e só então atualize a impressão digital com `vitest run src/content/optionNotes -u`.
  it("os motivos foram revistos com o texto atual das perguntas", () => {
    const fingerprint = (text: string) => {
      let hash = 0x811c9dc5;
      for (let index = 0; index < text.length; index += 1) hash = Math.imul(hash ^ text.charCodeAt(index), 0x01000193);
      return (hash >>> 0).toString(16);
    };
    const books = journeyBooks.map((book) => `${book.id} ${fingerprint(exercisesOf(book).flatMap((exercise) =>
      exercise.type === "word-blocks" ? [] : exercise.options.map((option) => `${option.id}=${option.text}`)).join("\n"))}`);
    expect(books).toMatchSnapshot();
  });
});
