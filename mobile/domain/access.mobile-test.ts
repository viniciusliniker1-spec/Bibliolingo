import { describe, expect, it } from "vitest";
import { orderedActivityIds } from "../../src/content/catalog";
import { canOpenActivity } from "./access";
import { createInitialProgress, createLessonSession } from "./progress";

describe("link direto para lição", () => {
  it("bloqueia lição ainda trancada e libera a primeira e as concluídas", () => {
    const progress = createInitialProgress();
    const [first, second, third] = orderedActivityIds;
    expect(canOpenActivity(first, progress)).toBe(true);
    expect(canOpenActivity(third, progress)).toBe(false);
    expect(canOpenActivity(second, { ...progress, completedLessonIds: [first] })).toBe(true);
    expect(canOpenActivity(third, { ...progress, completedLessonIds: [third] })).toBe(true);
    expect(canOpenActivity(third, { ...progress, activeLesson: createLessonSession(third) })).toBe(true);
  });
});
