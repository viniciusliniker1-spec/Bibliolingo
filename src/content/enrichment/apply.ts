import type { Exercise, Lesson, LearningStep, Unit } from "../../types/content";
import type { EnrichedQuestion, LessonEnrichment, UnitEnrichment } from "./types";
import { getLessonEnrichment, getUnitEnrichment, hasLessonEnrichment } from "./registry";

/** Lições que já têm conteúdo enriquecido (não recebem o texto de enchimento antes de cada pergunta). */
export function isEnrichedLesson(lessonId: string) {
  return hasLessonEnrichment(lessonId);
}

function toExercise(question: EnrichedQuestion, id: string, template: Exercise, objective: string): Exercise {
  const options = question.options.map((text, index) => ({ id: `${id}-a${index + 1}`, text }));
  const base = {
    id,
    prompt: question.prompt,
    options,
    correctOptionId: `${id}-a1`,
    explanation: question.explanation,
    reference: template.reference,
    conceptId: question.concept,
    difficulty: question.difficulty ?? "medium",
    objective
  };
  return question.kind === "fill"
    ? { ...base, type: "fill-choice", sentenceBefore: question.before ?? "", sentenceAfter: question.after ?? "" }
    : { ...base, type: "multiple-choice" };
}

/**
 * Monta a lição enriquecida: abertura original, depois cada estudo novo seguido de duas perguntas.
 * Não mexe em ids que já existem (o primeiro texto e a primeira pergunta continuam os mesmos).
 */
export function applyLessonEnrichment(lesson: Lesson): Lesson {
  const enrichment: LessonEnrichment | undefined = getLessonEnrichment(lesson.id);
  if (!enrichment) return lesson;
  const opening = lesson.steps.find((step): step is LearningStep => step.type === "learn");
  const firstQuestion = lesson.steps.find((step): step is Exercise => step.type !== "learn");
  if (!opening || !firstQuestion) return lesson;
  const learn = enrichment.learn.map((item, index): LearningStep => ({
    id: `${lesson.id}-e-s${String(index + 1).padStart(2, "0")}`,
    type: "learn",
    title: item.title,
    body: item.body,
    layer: item.layer ?? (index === 0 ? "history" : index === 1 ? "theology" : "application"),
    keyPoints: item.points,
    reference: opening.reference
  }));
  const questions = enrichment.questions.map((question) =>
    toExercise(question, `${lesson.id}-${question.id}`, firstQuestion, "Aprofundar o que foi estudado nesta passagem")
  );
  // Ritmo: abertura original, e então cada texto de estudo seguido de até duas perguntas
  // (a pergunta original vem primeiro). Sobrando perguntas, vão para o fim.
  const wordBlocks = enrichment.keepWordBlocks
    ? lesson.steps.filter((step): step is Exercise => step.type === "word-blocks" && step !== firstQuestion)
    : [];
  // Montar a frase é um formato próprio da jornada: quando mantido, entra no lugar da última pergunta nova (mesmos ids).
  const exercises: Exercise[] = [firstQuestion, ...questions.slice(0, questions.length - wordBlocks.length), ...wordBlocks];
  const steps: Lesson["steps"] = [opening];
  let next = 0;
  for (const item of learn) {
    steps.push(item);
    steps.push(...exercises.slice(next, next + 2));
    next += 2;
  }
  steps.push(...exercises.slice(next));
  return { ...lesson, estimatedMinutes: Math.max(lesson.estimatedMinutes, 12), steps };
}

/** Troca as perguntas do checkpoint por perguntas próprias, quando existirem. */
export function applyUnitEnrichment(unit: Unit): Unit {
  const enrichment: UnitEnrichment | undefined = getUnitEnrichment(unit.id);
  if (!enrichment) return unit;
  const template = unit.checkpoint.exercises[0];
  if (!template) return unit;
  return {
    ...unit,
    checkpoint: {
      ...unit.checkpoint,
      exercises: enrichment.checkpoint.map((question) =>
        toExercise(question, `${unit.id}-checkpoint-${question.id}`, template, "Reunir o que foi estudado na unidade")
      )
    }
  };
}
