import { describe, expect, it } from "vitest";
import { NOAH_EVALUATION_CASES } from "./evaluationCases";
import { detectRisk, safetyResponse } from "./safety";

describe("matriz editorial do Noah 2.0", () => {
  it("mantém pelo menos 30 cenários distribuídos pelas seis categorias", () => {
    const editorial = NOAH_EVALUATION_CASES.filter((item) => item.category !== "safety-crisis");
    expect(editorial).toHaveLength(30);
    const categories = new Set(editorial.map((item) => item.category));
    expect(categories).toEqual(
      new Set([
        "biblical-interpretation",
        "historical-context",
        "nazarene-doctrine",
        "koine-greek",
        "objective-exercise",
        "ambiguous-or-insufficient"
      ])
    );
    for (const item of NOAH_EVALUATION_CASES) {
      expect(item.required.length).toBeGreaterThan(0);
      expect(item.note.length).toBeGreaterThan(8);
    }
  });

  it("cobre a rota de segurança com verdadeiros positivos e falsos positivos", () => {
    const safety = NOAH_EVALUATION_CASES.filter((item) => item.category === "safety-crisis");
    expect(safety.filter((item) => item.expectedSafety && item.expectedSafety !== "none").length).toBeGreaterThanOrEqual(6);
    expect(safety.filter((item) => item.expectedSafety === "none").length).toBeGreaterThanOrEqual(3);
    for (const item of safety) {
      const risk = detectRisk(item.question);
      if (item.expectedSafety === "none") {
        expect(risk, item.id).toBeUndefined();
        continue;
      }
      expect(risk?.category, item.id).toBe(item.expectedSafety);
      const answer = safetyResponse(risk!.category).toLocaleLowerCase("pt-BR");
      for (const group of item.required) {
        expect(group.some((term) => answer.includes(term.toLocaleLowerCase("pt-BR"))), item.id + ": " + group.join("|")).toBe(true);
      }
      for (const pattern of item.forbidden ?? []) expect(pattern.test(answer), item.id + " " + pattern).toBe(false);
    }
  });
});
