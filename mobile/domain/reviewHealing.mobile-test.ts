import { describe, expect, it } from "vitest";
import { exerciseById } from "../../src/content/catalog";
import { getReviewableQueue, reviewExerciseForItem } from "../../src/domain/reviewCatalog";
import { stepHeartTimer } from "./hearts";
import type { ReviewItem } from "../../src/types/progress";

const day = (offset: number) => new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10);
const item = (questionId: string, conceptId: string): ReviewItem => ({
  questionId, conceptId, dueDate: day(-2), intervalIndex: 0, lapses: 1, lastResult: "incorrect", lastReviewedAt: day(-2)
});
const real = [...exerciseById.values()].find((exercise) => exercise.id.endsWith("-q01"))!;

describe("revisão com perguntas que sumiram (conteúdo enriquecido)", () => {
  it("usa outra pergunta do mesmo conceito quando a guardada não existe mais", () => {
    const orphan = item("genesis-u01-l01-q77-antiga", real.conceptId);
    const exercise = reviewExerciseForItem(orphan);
    expect(exercise?.conceptId).toBe(real.conceptId);
  });

  it("não inventa pergunta quando nem o conceito existe", () => {
    expect(reviewExerciseForItem(item("genesis-u01-l01-q77-antiga", "conceito-que-nao-existe"))).toBeUndefined();
  });

  it("a fila revisável ignora o que não dá para abrir", () => {
    const items = [item(real.id, real.conceptId), item("genesis-u01-l01-q77-antiga", "conceito-que-nao-existe")];
    expect(getReviewableQueue(items)).toHaveLength(1);
  });

  it("sem revisões que dá para abrir, o relógio do coração liga (antes ficava sem contagem)", () => {
    const pendingReviews = getReviewableQueue([item("genesis-u01-l01-q77-antiga", "conceito-que-nao-existe")]).length;
    const now = Date.now();
    const result = stepHeartTimer({ hearts: 0, maxHearts: 5, enabled: true, pendingReviews, now });
    expect(result.timer).toEqual({ startedAt: now });
  });
});
