import { optionNoteLoaders } from "./loaders";
import type { Exercise } from "../../types/content";

/**
 * Por que cada alternativa errada não responde à pergunta.
 * Fica fora do catálogo de propósito: são mais de 20 mil textos, e a trilha não precisa deles para abrir.
 * O player chama `loadOptionNotes` ao mostrar a pergunta; se ainda não carregou, vale a explicação da pergunta.
 */
type BookNotes = Record<string, Record<string, string>>;
const loaded = new Map<string, BookNotes>();
const pending = new Map<string, Promise<void>>();

/** "1-kings-u02-l01-e3" → ["1-kings", "u02-l01-e3"] */
function splitExerciseId(exerciseId: string): [string, string] | undefined {
  const match = /^(.+?)-(u\d+-.+)$/.exec(exerciseId);
  return match ? [match[1], match[2]] : undefined;
}

export function loadOptionNotes(exerciseId: string): Promise<void> {
  const bookId = splitExerciseId(exerciseId)?.[0];
  if (!bookId || loaded.has(bookId)) return Promise.resolve();
  const loader = Object.prototype.hasOwnProperty.call(optionNoteLoaders, bookId) ? optionNoteLoaders[bookId] : undefined;
  if (!loader) return Promise.resolve();
  let task = pending.get(bookId);
  if (!task) {
    task = loader()
      .then((module) => { loaded.set(bookId, ((module as { default?: BookNotes }).default ?? module) as BookNotes); })
      .catch(() => undefined)
      .finally(() => { pending.delete(bookId); });
    pending.set(bookId, task);
  }
  return task;
}

/** Explicação mostrada para a alternativa escolhida: o motivo próprio dela (se houver) e a explicação da pergunta. */
export function optionFeedback(exercise: Exercise, optionId: string): string | undefined {
  if (exercise.type === "word-blocks") return undefined;
  const base = exercise.optionExplanations?.[optionId];
  if (optionId === exercise.correctOptionId) return base;
  const parts = splitExerciseId(exercise.id);
  const note = parts && loaded.get(parts[0])?.[parts[1]]?.[optionId.slice(exercise.id.length + 1)];
  return note ? [note, base].filter(Boolean).join(" ") : base;
}
