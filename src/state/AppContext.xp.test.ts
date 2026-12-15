import { describe, expect, it } from "vitest";
import { GAMIFICATION } from "../config/gamification";
import { MAX_STORED_ATTEMPTS } from "../domain/attempts";
import { appReducer } from "./AppContext";
import { initialState } from "./initialState";

const answer = (questionId: string, correct: boolean, mode: "lesson" | "checkpoint" | "review" = "lesson") => ({
  type: "ANSWER" as const,
  questionId,
  lessonId: "genesis-u01-l01",
  conceptId: "creation",
  difficulty: "easy" as const,
  correct,
  mode
});

const finish = (checkpoint = false, perfect = true, passed = true) => ({
  type: "FINISH" as const,
  lessonId: checkpoint ? "genesis-u01-cp" : "genesis-u01-l01",
  checkpoint,
  perfect,
  passed,
  durationSeconds: 30
});

describe("regras de XP no cliente", () => {
  it("resposta errada não rende XP; certa rende o XP de exercício", () => {
    const started = appReducer(initialState, { type: "START_SESSION", lessonId: "genesis-u01-l01" });
    const wrong = appReducer(started, answer("q1", false));
    expect(wrong.xp).toBe(0);
    const right = appReducer(wrong, answer("q2", true));
    expect(right.xp).toBe(GAMIFICATION.xp.exercise);
  });

  it("bônus de conclusão só na primeira aprovação da lição", () => {
    const first = appReducer(appReducer(initialState, { type: "START_SESSION", lessonId: "genesis-u01-l01" }), finish());
    expect(first.xp).toBe(GAMIFICATION.xp.lesson + GAMIFICATION.xp.perfectLesson);
    const replay = appReducer(appReducer(first, { type: "START_SESSION", lessonId: "genesis-u01-l01" }), finish());
    expect(replay.xp).toBe(first.xp);
  });

  it("checkpoint reprovado não dá bônus e a primeira aprovação dá uma vez", () => {
    const failed = appReducer(initialState, finish(true, false, false));
    expect(failed.xp).toBe(0);
    const passed = appReducer(failed, finish(true, false, true));
    expect(passed.xp).toBe(GAMIFICATION.xp.checkpoint);
    const again = appReducer(passed, finish(true, true, true));
    expect(again.xp).toBe(GAMIFICATION.xp.checkpoint);
  });

  it("limita o histórico de respostas às mais recentes", () => {
    let state = initialState;
    for (let index = 0; index < MAX_STORED_ATTEMPTS + 25; index += 1) {
      state = appReducer(state, answer(`review-${index}`, index % 2 === 0, "review"));
    }
    expect(state.attempts).toHaveLength(MAX_STORED_ATTEMPTS);
    expect(state.attempts.at(-1)?.questionId).toBe(`review-${MAX_STORED_ATTEMPTS + 24}`);
    expect(state.attempts[0].questionId).toBe("review-25");
  });
});
