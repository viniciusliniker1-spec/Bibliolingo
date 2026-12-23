import { describe, expect, it } from "vitest";
import { activityIdsForKind, resolveMobileActivity, type MobileActivityKind } from "./activityCatalog";
import { arrangeOptions } from "./lessonPlan";
import { createInitialProgress, createLessonSession, finishActivity, recordProgressAnswer } from "./progress";
import type { MobileProgress } from "../types/progress";

describe("alternativas embaralhadas", () => {
  it("a resposta certa cai em todas as posições, de forma equilibrada", () => {
    const positions = [0, 0, 0, 0];
    let total = 0;
    for (const kind of ["bible", "greek", "hebrew", "formation", "deepen"] as MobileActivityKind[]) {
      for (const id of activityIdsForKind(kind)) {
        for (const step of resolveMobileActivity(kind, id)?.steps ?? []) {
          if ((step.type === "multiple-choice" || step.type === "fill-choice") && step.options.length === 4) {
            const arranged = arrangeOptions(step.id, step.options, step.correctOptionId);
            expect(arranged.map((option) => option.id).sort()).toEqual(step.options.map((option) => option.id).sort());
            positions[arranged.findIndex((option) => option.id === step.correctOptionId)] += 1;
            total += 1;
          }
        }
      }
    }
    expect(total).toBeGreaterThan(1000);
    for (const count of positions) {
      expect(count / total).toBeGreaterThan(0.2);
      expect(count / total).toBeLessThan(0.3);
    }
  });

  it("é estável para a mesma questão", () => {
    const options = [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }];
    expect(arrangeOptions("q1", options, "a")).toEqual(arrangeOptions("q1", options, "a"));
  });
});

describe("corações", () => {
  it("errar custa um coração, inclusive numa pergunta que volta na lição", () => {
    let progress: MobileProgress = { ...createInitialProgress(), activeLesson: createLessonSession("L1") };
    progress = recordProgressAnswer(progress, { questionId: "q1", correct: false, lessonId: "L1", mode: "lesson" });
    expect(progress.hearts).toBe(4);
    const xp = progress.xp;
    progress = recordProgressAnswer(progress, { questionId: "q1", correct: false, lessonId: "L1", mode: "lesson" });
    expect(progress.hearts).toBe(3);
    expect(progress.xp).toBe(xp);
    progress = recordProgressAnswer(progress, { questionId: "q1", correct: true, lessonId: "L1", mode: "lesson" });
    expect(progress.hearts).toBe(3);
  });

  it("não perde coração na revisão nem com corações desligados", () => {
    const base = { ...createInitialProgress(), activeLesson: createLessonSession("L1") };
    expect(recordProgressAnswer(base, { questionId: "q1", correct: false, lessonId: "review", mode: "review" }).hearts).toBe(5);
    const off = { ...base, settings: { ...base.settings, heartsEnabled: false } };
    expect(recordProgressAnswer(off, { questionId: "q1", correct: false, lessonId: "L1", mode: "lesson" }).hearts).toBe(5);
  });
});

describe("XP com a mesma regra do servidor", () => {
  const answer = (progress: MobileProgress, questionId: string, correct: boolean) =>
    recordProgressAnswer(progress, { questionId, correct, lessonId: "L1", mode: "lesson" });

  it("erro não rende XP; acerto rende 5", () => {
    const base = { ...createInitialProgress(), activeLesson: createLessonSession("L1") };
    expect(answer(base, "q1", false).xp).toBe(base.xp);
    expect(answer(base, "q1", true).xp).toBe(base.xp + 5);
  });

  it("soma por completo o que a tela de resultado mostra, sem contar em dobro", () => {
    let progress: MobileProgress = { ...createInitialProgress(), activeLesson: createLessonSession("L1") };
    const before = progress.xp;
    progress = answer(answer(progress, "q1", true), "q2", false);
    const result = finishActivity(progress, "L1", 2, 1, false);
    expect(result.xpEarned).toBe(5 + 20);
    expect(result.progress.xp - before).toBe(result.xpEarned);
    expect(result.firstCompletion).toBe(true);

    const again = finishActivity(answer({ ...result.progress, activeLesson: createLessonSession("L1") }, "q1", true), "L1", 2, 1, false);
    expect(again.xpEarned).toBe(5);
    expect(again.progress.xp).toBe(result.progress.xp + 5);
    expect(again.firstCompletion).toBe(false);
  });
});
