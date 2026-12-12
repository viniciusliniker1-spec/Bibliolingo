import { describe, expect, it } from "vitest";
import { answerXp, calculateLessonXp, completionBonusXp, getLevelProgress, xpForLevel } from "./gamification";

describe("gamification", () => {
  it("centraliza o cálculo de XP de uma lição perfeita", () => {
    expect(calculateLessonXp(3, true)).toBe(45);
    expect(calculateLessonXp(3, false)).toBe(35);
    expect(calculateLessonXp(8, false, true)).toBe(90);
  });

  it("XP só por resposta correta e bônus só na primeira aprovação", () => {
    expect(answerXp(false)).toBe(0);
    expect(answerXp(true)).toBe(5);
    expect(answerXp(true, "review")).toBe(3);
    expect(completionBonusXp({ checkpoint: false, passed: true, perfect: true, alreadyPassed: false })).toBe(30);
    expect(completionBonusXp({ checkpoint: false, passed: true, perfect: true, alreadyPassed: true })).toBe(0);
    expect(completionBonusXp({ checkpoint: true, passed: false, perfect: false, alreadyPassed: false })).toBe(0);
    expect(calculateLessonXp(3, true, false, { alreadyPassed: true })).toBe(15);
  });

  it("calcula níveis sem tabela manual", () => {
    expect(xpForLevel(1)).toBe(0);
    expect(xpForLevel(2)).toBe(80);
    expect(getLevelProgress(79).level).toBe(1);
    expect(getLevelProgress(80).level).toBe(2);
  });
});
