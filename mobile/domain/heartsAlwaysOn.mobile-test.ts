import { describe, expect, it } from "vitest";
import { createInitialProgress } from "./progress";
import { normalizeProgress } from "../services/progressStorage";

describe("corações sempre ligados", () => {
  it("progresso salvo com corações desligados volta a usar corações", () => {
    const saved = { ...createInitialProgress(), hearts: 3 };
    saved.settings = { ...saved.settings, heartsEnabled: false };
    const loaded = normalizeProgress(JSON.parse(JSON.stringify(saved)));
    expect(loaded.settings.heartsEnabled).toBe(true);
    expect(loaded.hearts).toBe(3);
  });
});
