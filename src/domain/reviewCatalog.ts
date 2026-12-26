import { exerciseById, lessonById, lessonIdForExercise } from "../content/catalog";
import { deepenExerciseById, deepenReviewExerciseByQuestionId } from "../content/deepen/catalog";
import {
  formationContent,
  formationQuestionsForActivity,
  formationQuestionToExercise,
  orderedFormationActivityIds
} from "../content/formation/catalog";
import { greekExerciseById } from "../content/greek/catalog";
import type { Exercise } from "../types/content";
import type { ReviewItem } from "../types/progress";
import { getReviewQueue } from "./review";

// Montado só na primeira vez que uma questão da Formação é procurada: no celular,
// construir tudo ao abrir a revisão travava a tela por vários segundos.
let formationReviewExercises: Map<string, Exercise> | undefined;
function formationReviewExerciseById() {
  if (formationReviewExercises) return formationReviewExercises;
  formationReviewExercises = new Map<string, Exercise>();
  for (const activityId of orderedFormationActivityIds) {
    const questions = formationQuestionsForActivity(activityId);
    const checkpoint = !formationContent.lessons.some((lesson) => lesson.id === activityId);
    for (const question of questions) {
      const lesson = formationContent.lessons.find((candidate) =>
        candidate.id === (question.lessonId ?? activityId)
      ) ?? formationContent.lessons[0];
      if (!lesson) continue;
      formationReviewExercises.set(
        question.id,
        formationQuestionToExercise(question, lesson, checkpoint)
      );
    }
  }
  return formationReviewExercises;
}

export function reviewExerciseForQuestion(questionId: string): Exercise | undefined {
  // Bíblia primeiro: o catálogo já está carregado. Os outros percursos só são
  // avaliados quando a questão não é da Bíblia (imports inline no app).
  return exerciseById.get(questionId)
    ?? deepenReviewExerciseByQuestionId.get(questionId)
    ?? greekExerciseById.get(questionId)
    ?? formationReviewExerciseById().get(questionId);
}

// Lições enriquecidas trocaram perguntas antigas por novas. Um item de revisão cuja "pergunta
// representativa" sumiu continua valendo: o conceito é a memória real, então a revisão usa outra
// pergunta do mesmo conceito. Sem isso o item contava como pendente mas não abria (e travava os corações).
let exerciseByConceptIndex: Map<string, Exercise> | undefined;
function exerciseForConcept(conceptId: string, questionId?: string) {
  // Caminho barato: a pergunta antiga indica a lição; só ela é montada (o índice completo é o último recurso).
  const lessonId = questionId ? lessonIdForExercise(questionId) : undefined;
  const lesson = lessonId ? lessonById.get(lessonId) : undefined;
  if (lesson) {
    const sameLesson = lesson.steps.find((step) => step.type !== "learn" && step.conceptId === conceptId);
    if (sameLesson && sameLesson.type !== "learn") return sameLesson;
  }
  if (!exerciseByConceptIndex) {
    exerciseByConceptIndex = new Map<string, Exercise>();
    for (const exercise of exerciseById.values()) {
      if (!exerciseByConceptIndex.has(exercise.conceptId)) exerciseByConceptIndex.set(exercise.conceptId, exercise);
    }
  }
  return exerciseByConceptIndex.get(conceptId);
}
// Ids da Bíblia: <livro>-uNN-lNN-...; as outras trilhas têm prefixos próprios (greek-, deepen-, manual-...).
const BIBLE_QUESTION_ID = /^(?!greek-|deepen-).*-u\d\d-l\d\d-/;

/** Exercício que representa o item de revisão: a pergunta guardada ou, se ela sumiu, outra do mesmo conceito. */
export function reviewExerciseForItem(item: Pick<ReviewItem, "questionId" | "conceptId">): Exercise | undefined {
  const direct = exerciseById.get(item.questionId)
    ?? deepenReviewExerciseByQuestionId.get(item.questionId)
    ?? greekExerciseById.get(item.questionId);
  if (direct) return direct;
  if (BIBLE_QUESTION_ID.test(item.questionId)) return exerciseForConcept(item.conceptId, item.questionId);
  return formationReviewExerciseById().get(item.questionId);
}

/** Fila de revisão só com o que dá para abrir agora (o que conta para a tela, o relógio e os corações). */
export function getReviewableQueue(items: ReviewItem[], today = new Date()): ReviewItem[] {
  return getReviewQueue(items, today).filter((entry) => Boolean(reviewExerciseForItem(entry)));
}

export function originalExerciseForQuestion(questionId: string): Exercise | undefined {
  return exerciseById.get(questionId)
    ?? deepenExerciseById.get(questionId)
    ?? greekExerciseById.get(questionId)
    ?? formationReviewExerciseById().get(questionId);
}

export function conceptForQuestion(questionId: string) {
  return originalExerciseForQuestion(questionId)?.conceptId;
}
