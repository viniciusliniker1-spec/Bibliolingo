import { genesisOptionNotes } from "./optionNotes/genesis";
import type {
  BibleReference,
  Book,
  Checkpoint,
  Exercise,
  LearningStep,
  Lesson,
  Unit
} from "../types/content";
import { supplementalSourcesForUnit } from "./editorialSources";
import { balanceExerciseOptions } from "./optionBalance";
import specificObjectivesById from "./objectives/specificObjectives.json";
import { applyLessonEnrichment, applyUnitEnrichment, isEnrichedLesson } from "./enrichment/apply";
import { findBibleBook } from "./bible/catalog";
import { alignReferenceWithLabel } from "./bible/referenceLabel";
import { genesisUnit01 } from "./genesis/unit01";
import { genesisExpandedUnits } from "./genesis/expandedUnits";
import { genesisPilotStudies } from "./genesis/pilotStudies";
import { exodusUnits as rawExodusUnits } from "./exodus/units";
import { leviticusUnits as rawLeviticusUnits } from "./leviticus/units";
import { numbersUnits as rawNumbersUnits } from "./numbers/units";
import { deuteronomyUnits as rawDeuteronomyUnits } from "./deuteronomy/units";
import { joshuaUnits as rawJoshuaUnits } from "./joshua/units";
import { judgesUnits as rawJudgesUnits } from "./judges/units";
import { ruthUnits as rawRuthUnits } from "./ruth/units";
import { firstSamuelUnits as rawFirstSamuelUnits } from "./firstSamuel/units";
import { secondSamuelUnits as rawSecondSamuelUnits } from "./secondSamuel/units";
import { remainingOldTestamentBooks as rawRemainingOldTestamentBooks } from "./oldTestament/remainingBooks";
import { newTestamentBooks } from "./newTestament/books";
import { psalmsExpandedUnits } from "./psalms/expandedUnits";
import { firstKingsExpandedUnits } from "./firstKings/expandedUnits";
import { secondKingsExpandedUnits } from "./secondKings/expandedUnits";
import { firstChroniclesExpandedUnits } from "./firstChronicles/expandedUnits";
import { secondChroniclesExpandedUnits } from "./secondChronicles/expandedUnits";
import { ezraExpandedUnits } from "./ezra/expandedUnits";
import { nehemiahExpandedUnits } from "./nehemiah/expandedUnits";
import { estherExpandedUnits } from "./esther/expandedUnits";
import { jobExpandedUnits } from "./job/expandedUnits";
import { proverbsExpandedUnits } from "./proverbs/expandedUnits";
import { ecclesiastesExpandedUnits } from "./ecclesiastes/expandedUnits";
import { songOfSongsExpandedUnits } from "./songOfSongs/expandedUnits";
import { isaiahExpandedUnits } from "./isaiah/expandedUnits";
import { jeremiahExpandedUnits } from "./jeremiah/expandedUnits";
import { ezekielExpandedUnits } from "./ezekiel/expandedUnits";
import { lamentationsExpandedUnits, danielExpandedUnits } from "./majorProphets/expandedUnits";
import { hoseaExpandedUnits, joelExpandedUnits, amosExpandedUnits, micahExpandedUnits, zechariahExpandedUnits } from "./minorProphets/expandedUnits";

function addTeachingBeforeEveryQuestion(lesson: Lesson): Lesson {
  const enriched = isEnrichedLesson(lesson.id);
  const steps = lesson.steps.flatMap((step, index) => {
    if (enriched || step.type === "learn" || index === 0 || lesson.steps[index - 1]?.type === "learn") {
      return [step];
    }
    const guide: LearningStep = {
      id: step.id + "-guide",
      type: "learn",
      title: "Leitura guiada antes da pergunta",
      body:
        "Retome " +
        step.reference.label +
        " e observe como o texto desenvolve este objetivo: " +
        step.objective.charAt(0).toLowerCase() +
        step.objective.slice(1) +
        ". Considere quem age, o que é afirmado explicitamente e qual conclusão realmente nasce da passagem.",
      layer: "biblical-text",
      keyPoints: [
        "Procure evidência explícita na referência",
        "Diferencie descrição narrativa, interpretação e aplicação"
      ],
      reference: step.reference
    };
    return [guide, step];
  });

  return {
    ...lesson,
    study: lesson.study ?? genesisPilotStudies[lesson.id],
    contentVersion: Math.max(2, lesson.contentVersion),
    estimatedMinutes: Math.max(8, lesson.estimatedMinutes),
    steps
  };
}

/** Livros com motivo próprio por alternativa. Os demais usam só a explicação da pergunta. */
const optionNotes: Record<string, string> = genesisOptionNotes;

/** Motivo da resposta certa + convite para conferir no texto (só quando a explicação ainda não cita capítulo e versículo). */
export function wrongAnswerNote(explanation: string, referenceLabel: string) {
  const text = explanation.trim();
  return /\d+:\d+/.test(text) || text.includes(referenceLabel) ? text : `${text} Confira em ${referenceLabel}.`;
}

function addSpecificOptionFeedback(exercise: Exercise): Exercise {
  if (exercise.type === "word-blocks" || exercise.optionExplanations) return exercise;
  return {
    ...exercise,
    optionExplanations: Object.fromEntries(exercise.options.map((option) => [
      option.id,
      option.id === exercise.correctOptionId
        ? exercise.explanation
        // Errou: mostra o motivo escrito para esta pergunta e onde conferir, sem frase pronta.
        : [optionNotes[option.id], wrongAnswerNote(exercise.explanation, exercise.reference.label)].filter(Boolean).join(" ")
    ]))
  };
}

// ---------------------------------------------------------------------------------------------
// Carga sob demanda. O catálogo tem mais de 7 mil exercícios e textos enriquecidos de mais de 4 MB;
// montar tudo ao abrir o app (ou a trilha) deixava o celular parado. Aqui o cabeçalho de cada lição
// (id, título, minutos, versão) é montado na hora e os passos / exercícios só quando alguém os lê.
// Quem lê `lesson.steps` ou `checkpoint.exercises` continua recebendo exatamente o mesmo conteúdo.
// ---------------------------------------------------------------------------------------------
const builtExercises = new Map<string, Exercise>();
let everythingBuilt = false;

function alignReference(reference: BibleReference): BibleReference {
  return alignReferenceWithLabel(reference, findBibleBook(reference.bookId)?.chapters);
}

/** Garante que a referência do passo abra o trecho que o rótulo mostra. */
function alignStep<T extends { reference?: BibleReference }>(step: T): T {
  return step.reference ? { ...step, reference: alignReference(step.reference) } : step;
}

const GENERIC_OBJECTIVES = new Set([
  "Aprofundar o que foi estudado nesta passagem",
  "Reunir o que foi estudado na unidade",
  "Reconstruir uma afirmação central da passagem"
]);
const specificObjectives = specificObjectivesById as Record<string, string>;

/** Troca o objetivo genérico por um objetivo específico da pergunta, sem tocar em objetivos já escritos à mão. */
function withSpecificObjective(exercise: Exercise): Exercise {
  if (!GENERIC_OBJECTIVES.has(exercise.objective)) return exercise;
  const specific = specificObjectives[exercise.id];
  return specific ? { ...exercise, objective: specific } : exercise;
}

function withFeedback(exercise: Exercise): Exercise {
  return addSpecificOptionFeedback(balanceExerciseOptions(alignStep(withSpecificObjective(exercise))));
}

function willEnrich(raw: Lesson) {
  // Mesma condição de applyLessonEnrichment: tem enriquecimento e a lição tem texto de abertura e pergunta.
  return isEnrichedLesson(raw.id) && raw.steps.some((step) => step.type === "learn") && raw.steps.some((step) => step.type !== "learn");
}

function buildLessonSteps(raw: Lesson, defaultSourceIds: string[]): Lesson["steps"] {
  const lesson = addTeachingBeforeEveryQuestion(applyLessonEnrichment(raw));
  return lesson.steps.map((step) =>
    step.type === "learn"
      ? alignStep({ ...step, sourceIds: step.sourceIds?.length ? step.sourceIds : defaultSourceIds })
      : withFeedback(step)
  );
}

function alignStudy(study: Lesson["study"]): Lesson["study"] {
  return study ? { ...study, baseText: alignReference(study.baseText) } : study;
}

function lazyLesson(raw: Lesson, defaultSourceIds: string[]): Lesson {
  const lesson: Lesson = {
    ...raw,
    references: raw.references.map(alignReference),
    study: alignStudy(raw.study ?? genesisPilotStudies[raw.id]),
    contentVersion: Math.max(3, raw.contentVersion),
    estimatedMinutes: Math.max(8, willEnrich(raw) ? Math.max(raw.estimatedMinutes, 12) : raw.estimatedMinutes)
  };
  Object.defineProperty(lesson, "steps", {
    configurable: true,
    enumerable: true,
    get() {
      const steps = buildLessonSteps(raw, defaultSourceIds);
      Object.defineProperty(lesson, "steps", { value: steps, writable: true, configurable: true, enumerable: true });
      for (const step of steps) if (step.type !== "learn") builtExercises.set(step.id, step);
      return steps;
    }
  });
  return lesson;
}

function lazyCheckpoint(rawUnit: Unit): Checkpoint {
  const checkpoint: Checkpoint = { ...rawUnit.checkpoint };
  Object.defineProperty(checkpoint, "exercises", {
    configurable: true,
    enumerable: true,
    get() {
      const exercises = applyUnitEnrichment(rawUnit).checkpoint.exercises.map(withFeedback);
      Object.defineProperty(checkpoint, "exercises", { value: exercises, writable: true, configurable: true, enumerable: true });
      for (const exercise of exercises) builtExercises.set(exercise.id, exercise);
      return exercises;
    }
  });
  return checkpoint;
}

function enrichUnit(rawUnit: Unit): Unit {
  const sources = [...rawUnit.sources, ...supplementalSourcesForUnit(rawUnit)].filter(
    (source, index, all) => all.findIndex((candidate) => candidate.id === source.id) === index
  );
  const defaultSourceIds = sources.map((source) => source.id);
  return {
    ...rawUnit,
    contentVersion: Math.max(3, rawUnit.contentVersion),
    sources,
    lessons: rawUnit.lessons.map((lesson) => lazyLesson(lesson, defaultSourceIds)),
    checkpoint: lazyCheckpoint(rawUnit)
  };
}

export const genesisUnits: Unit[] = [genesisUnit01, ...genesisExpandedUnits].map(enrichUnit);
export const exodusUnits: Unit[] = rawExodusUnits.map(enrichUnit);
export const leviticusUnits: Unit[] = rawLeviticusUnits.map(enrichUnit);
export const numbersUnits: Unit[] = rawNumbersUnits.map(enrichUnit);
export const deuteronomyUnits: Unit[] = rawDeuteronomyUnits.map(enrichUnit);
export const joshuaUnits: Unit[] = rawJoshuaUnits.map(enrichUnit);
export const judgesUnits: Unit[] = rawJudgesUnits.map(enrichUnit);
export const ruthUnits: Unit[] = rawRuthUnits.map(enrichUnit);
export const firstSamuelUnits: Unit[] = rawFirstSamuelUnits.map(enrichUnit);
export const secondSamuelUnits: Unit[] = rawSecondSamuelUnits.map(enrichUnit);
const expansionsByBookId: Record<string, Unit[]> = {
  "1-kings": firstKingsExpandedUnits,
  "2-kings": secondKingsExpandedUnits,
  "1-chronicles": firstChroniclesExpandedUnits,
  "2-chronicles": secondChroniclesExpandedUnits,
  ezra: ezraExpandedUnits,
  nehemiah: nehemiahExpandedUnits,
  esther: estherExpandedUnits,
  job: jobExpandedUnits,
  psalms: psalmsExpandedUnits,
  proverbs: proverbsExpandedUnits,
  ecclesiastes: ecclesiastesExpandedUnits,
  "song-of-songs": songOfSongsExpandedUnits,
  isaiah: isaiahExpandedUnits,
  jeremiah: jeremiahExpandedUnits,
  lamentations: lamentationsExpandedUnits,
  ezekiel: ezekielExpandedUnits,
  daniel: danielExpandedUnits,
  hosea: hoseaExpandedUnits,
  joel: joelExpandedUnits,
  amos: amosExpandedUnits,
  micah: micahExpandedUnits,
  zechariah: zechariahExpandedUnits
};

export const remainingOldTestamentBooks = rawRemainingOldTestamentBooks.map((book) => ({
  ...book,
  units: [...book.units, ...(expansionsByBookId[book.id] ?? [])].map(enrichUnit)
}));

export interface JourneyBook {
  id: string;
  title: string;
  shortTitle: string;
  units: Unit[];
}

export const journeyBooks: JourneyBook[] = [
  { id: "genesis", title: "Gênesis", shortTitle: "Gn", units: genesisUnits },
  { id: "exodus", title: "Êxodo", shortTitle: "Êx", units: exodusUnits },
  { id: "leviticus", title: "Levítico", shortTitle: "Lv", units: leviticusUnits },
  { id: "numbers", title: "Números", shortTitle: "Nm", units: numbersUnits },
  { id: "deuteronomy", title: "Deuteronômio", shortTitle: "Dt", units: deuteronomyUnits },
  { id: "joshua", title: "Josué", shortTitle: "Js", units: joshuaUnits },
  { id: "judges", title: "Juízes", shortTitle: "Jz", units: judgesUnits },
  { id: "ruth", title: "Rute", shortTitle: "Rt", units: ruthUnits },
  { id: "1-samuel", title: "1 Samuel", shortTitle: "1Sm", units: firstSamuelUnits },
  { id: "2-samuel", title: "2 Samuel", shortTitle: "2Sm", units: secondSamuelUnits },
  ...remainingOldTestamentBooks.map(({ id, title, shortTitle, units }) => ({ id, title, shortTitle, units })),
  ...newTestamentBooks.map(({ id, title, shortTitle, units }) => ({ id, title, shortTitle, units: units.map(enrichUnit) }))
];

export const books: Book[] = journeyBooks.map((journeyBook, index) => ({
  id: journeyBook.id,
  contentVersion: journeyBook.id === "genesis" ? 3 : journeyBook.id === "exodus" ? 2 : 1,
  title: journeyBook.title,
  testament: index < 39 ? "old" : "new",
  order: index + 1,
  unitLoader: async () => journeyBook.units
}));

export const pilotUnit: Unit = genesisUnits[0];
export const orderedUnits = journeyBooks.flatMap((book) => book.units);
export const orderedLessons: Lesson[] = orderedUnits.flatMap((unit) => unit.lessons);
export const orderedLessonIds = orderedLessons.map((lesson) => lesson.id);
export const orderedActivityIds = orderedUnits.flatMap((unit) => [
  ...unit.lessons.map((lesson) => lesson.id),
  unit.checkpoint.id
]);

const checkpoints: Checkpoint[] = orderedUnits.map((unit) => unit.checkpoint);
const activities = [...orderedLessons, ...checkpoints];
const unitById = new Map(orderedUnits.map((unit) => [unit.id, unit] as const));

/** Id de exercício -> lição ou unidade (checkpoint) a que ele pertence, sem montar nada. */
function ownerOfExercise(id: string): { lesson: Lesson } | { unit: Unit } | undefined {
  let candidate = id;
  for (let strip = 0; strip < 3; strip += 1) {
    const cut = candidate.lastIndexOf("-");
    if (cut < 0) break;
    candidate = candidate.slice(0, cut);
    const lesson = lessonById.get(candidate);
    if (lesson) return { lesson };
  }
  const marker = id.indexOf("-checkpoint-");
  const unit = marker > 0 ? unitById.get(id.slice(0, marker)) : undefined;
  return unit ? { unit } : undefined;
}

/** Monta tudo (na ordem original) — só para quem precisa percorrer todos os exercícios. */
function buildEveryExercise() {
  if (everythingBuilt) return;
  const ordered = new Map<string, Exercise>();
  for (const lesson of orderedLessons) {
    for (const step of lesson.steps) if (step.type !== "learn") ordered.set(step.id, step);
  }
  for (const unit of orderedUnits) for (const exercise of unit.checkpoint.exercises) ordered.set(exercise.id, exercise);
  builtExercises.clear();
  ordered.forEach((exercise, id) => builtExercises.set(id, exercise));
  everythingBuilt = true;
}

class LazyExerciseMap implements ReadonlyMap<string, Exercise> {
  get(id: string): Exercise | undefined {
    const known = builtExercises.get(id);
    if (known || everythingBuilt) return known;
    const owner = ownerOfExercise(id);
    if (!owner) return undefined;
    if ("lesson" in owner) void owner.lesson.steps;
    else void owner.unit.checkpoint.exercises;
    return builtExercises.get(id);
  }
  has(id: string) {
    return this.get(id) !== undefined;
  }
  get size() {
    buildEveryExercise();
    return builtExercises.size;
  }
  keys() {
    buildEveryExercise();
    return builtExercises.keys();
  }
  values() {
    buildEveryExercise();
    return builtExercises.values();
  }
  entries() {
    buildEveryExercise();
    return builtExercises.entries();
  }
  forEach(callback: (value: Exercise, key: string, map: ReadonlyMap<string, Exercise>) => void, thisArg?: unknown) {
    buildEveryExercise();
    builtExercises.forEach((value, key) => callback.call(thisArg, value, key, this));
  }
  [Symbol.iterator]() {
    buildEveryExercise();
    return builtExercises[Symbol.iterator]();
  }
}

export const exerciseById: ReadonlyMap<string, Exercise> = new LazyExerciseMap();
/** Id da lição de um exercício (ou da unidade, se for do checkpoint), sem montar conteúdo. */
export function lessonIdForExercise(exerciseId: string): string | undefined {
  const owner = ownerOfExercise(exerciseId);
  return owner && "lesson" in owner ? owner.lesson.id : undefined;
}

export const lessonById = new Map(orderedLessons.map((lesson) => [lesson.id, lesson]));
export const unitByActivityId = new Map(
  orderedUnits.flatMap((unit) => [
    ...unit.lessons.map((lesson) => [lesson.id, unit] as const),
    [unit.checkpoint.id, unit] as const
  ])
);
export const bookByActivityId = new Map(
  journeyBooks.flatMap((book) =>
    book.units.flatMap((unit) => [
      ...unit.lessons.map((lesson) => [lesson.id, book] as const),
      [unit.checkpoint.id, book] as const
    ])
  )
);

export function getActivity(id: string) {
  return activities.find((activity) => activity.id === id);
}

export function getUnitForActivity(id: string) {
  return unitByActivityId.get(id);
}

export function getBookForActivity(id: string) {
  return bookByActivityId.get(id);
}
