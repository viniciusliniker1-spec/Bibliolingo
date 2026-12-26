import { describe, expect, it } from "vitest";
import { exerciseById, lessonById, lessonIdForExercise, orderedLessons, orderedUnits } from "./catalog";

describe("catálogo com carga sob demanda", () => {
  it("lê passos e exercícios só quando pedidos, sempre com o mesmo conteúdo", () => {
    const lesson = orderedLessons[0];
    expect(lesson.steps).toBe(lesson.steps);
    const question = lesson.steps.find((step) => step.type !== "learn")!;
    expect(exerciseById.get(question.id)).toBe(question);
  });

  it("acha a lição ou o checkpoint dono de cada exercício pelo id", () => {
    for (const unit of orderedUnits.slice(0, 40)) {
      for (const exercise of unit.checkpoint.exercises) expect(exerciseById.get(exercise.id)).toBe(exercise);
      for (const lesson of unit.lessons) {
        for (const step of lesson.steps) {
          if (step.type === "learn") continue;
          expect(lessonIdForExercise(step.id)).toBe(lesson.id);
          expect(lessonById.get(lessonIdForExercise(step.id)!)).toBe(lesson);
        }
      }
    }
  });

  it("ids desconhecidos não existem e o total fecha com a soma das lições e checkpoints", () => {
    expect(exerciseById.get("greek-nao-existe")).toBeUndefined();
    let total = 0;
    for (const lesson of orderedLessons) total += lesson.steps.filter((step) => step.type !== "learn").length;
    for (const unit of orderedUnits) total += unit.checkpoint.exercises.length;
    expect(exerciseById.size).toBe(total);
  });
});
