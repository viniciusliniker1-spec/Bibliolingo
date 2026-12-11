import { describe, expect, it } from "vitest";
import { stripLateColophon } from "./bible";

describe("stripLateColophon", () => {
  it("retira a subscrição tardia do fim do versículo", () => {
    expect(stripLateColophon("A graça seja convosco. Amém. [A primeira a Timóteo foi escrita de Laodiceia.]")).toBe("A graça seja convosco. Amém.");
  });
  it("mantém acréscimos curtos do tradutor", () => {
    expect(stripLateColophon("Bendito [seja] Deus")).toBe("Bendito [seja] Deus");
  });
});
