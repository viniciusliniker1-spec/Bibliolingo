import { buildHistoricalUnits, type HistoricalLessonSeed, type HistoricalRefSeed, type HistoricalUnitSeed } from "../historical/buildHistoricalUnits";
import { findBibleBook } from "../bible/catalog";
import { normalizeBookName, referenceNumbersFromLabel } from "../bible/referenceLabel";
import { hashString, mulberry32 } from "../../lib/shuffle";
import type { Exercise, Unit } from "../../types/content";

export type ExpansionTopic = [
  title: string,
  label: string,
  startChapter: number,
  endChapter: number,
  teaching: string,
  formation: string
];

export interface ExpansionUnit {
  id: string;
  title: string;
  subtitle: string;
  chapters: number[];
  topics: [ExpansionTopic, ExpansionTopic, ExpansionTopic, ExpansionTopic];
}

export function chapterRange(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

/**
 * Referência da lição a partir do rótulo: "1 Reis 17:17–24" abre 17:17–24, e
 * não o capítulo inteiro. Se o rótulo não puder ser lido, usa os capítulos
 * informados no tópico.
 */
export function expansionReference(bookId: string, label: string, startChapter: number, endChapter: number): HistoricalRefSeed {
  const numbers = referenceNumbersFromLabel(label, findBibleBook(bookId)?.chapters);
  if (!numbers) return [label, startChapter, 1, endChapter];
  return [label, numbers.startChapter, numbers.startVerse, numbers.endChapter, numbers.endVerse];
}

interface ExpansionTopicEntry {
  bookId: string;
  testament?: "old" | "new";
  label: string;
  title: string;
  /** Id da lição gerada (semente das escolhas). */
  lessonId: string;
}

interface ExpansionExerciseEntry {
  topic: ExpansionTopicEntry;
  /** Semente própria de cada questão da lição (q01, q02). */
  seed: string;
  explanation: string;
}

/** Todos os tópicos gerados por este construtor, de todos os livros. */
const topicRegistry: ExpansionTopicEntry[] = [];
/** Questões geradas a partir de títulos de lição, por id de exercício. */
const exerciseRegistry = new Map<string, ExpansionExerciseEntry>();

function titleKey(value: string) {
  return normalizeBookName(value);
}

let sortedPool: ExpansionTopicEntry[] | undefined;
let poolSize = -1;
function distractorPool() {
  if (!sortedPool || poolSize !== topicRegistry.length) {
    // Ordem estável, independente da ordem de importação dos módulos.
    sortedPool = [...topicRegistry].sort((a, b) =>
      a.lessonId < b.lessonId ? -1 : a.lessonId > b.lessonId ? 1 : 0
    );
    poolSize = topicRegistry.length;
  }
  return sortedPool;
}

/**
 * Três títulos de lições de OUTROS livros, escolhidos de forma determinística:
 * sem repetir, sem coincidir com a resposta e sem títulos que também existam
 * no mesmo livro (que poderiam ser verdadeiros sobre a passagem).
 */
export function pickCrossBookDistractors(topic: ExpansionTopicEntry, seed: string): ExpansionTopicEntry[] {
  const pool = distractorPool();
  const sameBookTitles = new Set(
    pool.filter((item) => item.bookId === topic.bookId).map((item) => titleKey(item.title))
  );
  sameBookTitles.add(titleKey(topic.title));
  const eligible = pool.filter((item) => item.bookId !== topic.bookId && !sameBookTitles.has(titleKey(item.title)));
  // Preferir livros do mesmo testamento torna as alternativas plausíveis.
  const sameTestament = eligible.filter((item) => item.testament === topic.testament);
  const candidates = sameTestament.length >= 3 ? sameTestament : eligible;
  const random = mulberry32(hashString(seed));
  const chosen: ExpansionTopicEntry[] = [];
  const usedTitles = new Set<string>();
  const usedBooks = new Set<string>();
  for (let attempt = 0; attempt < 200 && chosen.length < 3 && candidates.length; attempt += 1) {
    const candidate = candidates[Math.floor(random() * candidates.length)];
    const key = titleKey(candidate.title);
    // Livros diferentes entre si, quando possível, para variar as alternativas.
    if (usedTitles.has(key) || (usedBooks.has(candidate.bookId) && attempt < 100)) continue;
    usedTitles.add(key);
    usedBooks.add(candidate.bookId);
    chosen.push(candidate);
  }
  return chosen;
}

export function withCrossBookOptions(exercise: Exercise): Exercise {
  if (exercise.type === "word-blocks") return exercise;
  const entry = exerciseRegistry.get(exercise.id);
  if (!entry || exercise.options.length !== 4) return exercise;
  const distractors = pickCrossBookDistractors(entry.topic, entry.seed);
  if (distractors.length !== 3) return exercise;
  const correctOption = exercise.options.find((option) => option.id === exercise.correctOptionId);
  if (!correctOption) return exercise;
  const otherIds = exercise.options.filter((option) => option.id !== exercise.correctOptionId).map((option) => option.id);
  const options = exercise.options.map((option) => {
    const index = otherIds.indexOf(option.id);
    return index < 0 ? option : { id: option.id, text: distractors[index].title };
  });
  const optionExplanations: Record<string, string> = { [correctOption.id]: entry.explanation };
  otherIds.forEach((id, index) => {
    optionExplanations[id] =
      "Essa ênfase pertence a " + distractors[index].label + ", não a " + entry.topic.label + ".";
  });
  return { ...exercise, options, optionExplanations };
}

/**
 * Troca as alternativas geradas a partir de títulos de lições irmãs (que também
 * são verdadeiras sobre o livro) por títulos de lições de outros livros, com
 * feedback por alternativa. Deve rodar depois que todos os livros foram
 * construídos (o catálogo chama ao montar a jornada).
 */
export function applyCrossBookDistractors(unit: Unit): Unit {
  if (!unit.lessons.some((lesson) => lesson.steps.some((step) => exerciseRegistry.has(step.id)))) return unit;
  return {
    ...unit,
    lessons: unit.lessons.map((lesson) => ({
      ...lesson,
      steps: lesson.steps.map((step) => (step.type === "learn" ? step : withCrossBookOptions(step)))
    })),
    checkpoint: {
      ...unit.checkpoint,
      exercises: unit.checkpoint.exercises.map(withCrossBookOptions)
    }
  };
}

export function buildExpansionUnits(
  bookId: string,
  bookTitle: string,
  units: ExpansionUnit[]
): Unit[] {
  const seeds: HistoricalUnitSeed[] = units.map((unit) => ({
    id: unit.id,
    title: unit.title,
    subtitle: unit.subtitle,
    chapters: unit.chapters,
    lessons: unit.topics.map((topic, index): HistoricalLessonSeed => {
      const [title, label, startChapter, endChapter, teaching, formation] = topic;
      // Provisórios: applyCrossBookDistractors troca por títulos de outros livros.
      const distractors = unit.topics.filter((_, topicIndex) => topicIndex !== index).map((item) => item[0]);
      const [d1, d2, d3] = distractors;
      return {
        title,
        reference: expansionReference(bookId, label, startChapter, endChapter),
        concept: [unit.id + "-c" + String(index + 1).padStart(2, "0"), title],
        teaching,
        formation,
        question: [
          "Qual é a ênfase central de " + label + "?",
          title,
          d1,
          d2,
          d3,
          teaching
        ],
        fill: [
          "A passagem estudada destaca ",
          title,
          ".",
          d1,
          d2,
          d3,
          formation
        ]
      };
    })
  }));

  const built = buildHistoricalUnits(bookId, bookTitle, seeds);
  registerLessonTitleQuestions(bookId, built);
  return built;
}

/**
 * Registra as questões "Qual é a ênfase central de …?" e "… destaca ___" de
 * unidades montadas por buildHistoricalUnits em que a resposta é o título da
 * lição e as alternativas são títulos das lições irmãs. Também serve para
 * geradores equivalentes (Salmos), chamado pelo catálogo.
 */
export function registerLessonTitleQuestions(bookId: string, units: Unit[]): void {
  const testament = findBibleBook(bookId)?.testament;
  for (const unit of units) {
    const siblingTitles = new Set(unit.lessons.map((lesson) => lesson.title));
    unit.lessons.forEach((lesson, lessonIndex) => {
      const label = lesson.references[0]?.label;
      if (!label) return;
      const topic: ExpansionTopicEntry = { bookId, testament, label, title: lesson.title, lessonId: lesson.id };
      let registered = false;
      for (const suffix of ["-q01", "-q02"]) {
        const step = lesson.steps.find((item) => item.id === lesson.id + suffix);
        if (!step || step.type === "learn" || step.type === "word-blocks" || step.options.length !== 4) continue;
        const exercise = step;
        const correct = exercise.options.find((option) => option.id === exercise.correctOptionId);
        const fromSiblings = exercise.options.every((option) => siblingTitles.has(option.text));
        if (correct?.text !== lesson.title || !fromSiblings) continue;
        exerciseRegistry.set(exercise.id, { topic, seed: exercise.id, explanation: exercise.explanation });
        if (suffix === "-q01") {
          const checkpointId = unit.id + "-checkpoint-q" + String(lessonIndex + 1).padStart(2, "0");
          exerciseRegistry.set(checkpointId, { topic, seed: exercise.id, explanation: exercise.explanation });
        }
        registered = true;
      }
      if (registered) topicRegistry.push(topic);
    });
  }
}
