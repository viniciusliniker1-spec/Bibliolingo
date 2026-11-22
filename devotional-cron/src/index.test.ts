import { describe, expect, it } from "vitest";
import { brasiliaDate } from "./index";

describe("brasiliaDate", () => {
  it("usa o dia de Brasília", () => {
    expect(brasiliaDate(new Date("2026-11-22T08:30:00Z"))).toBe("2026-11-22");
    expect(brasiliaDate(new Date("2026-11-22T02:59:00Z"))).toBe("2026-11-21");
    expect(brasiliaDate(new Date("2026-11-22T03:00:00Z"))).toBe("2026-11-22");
  });
});
