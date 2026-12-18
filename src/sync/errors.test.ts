import { describe, expect, it } from "vitest";
import { classifySyncFailure, HttpStatusError, isDefinitiveAuthRejection } from "./errors";

describe("classificação de falhas", () => {
  it("separa token expirado, rejeição definitiva e falha temporária", () => {
    expect(classifySyncFailure(new HttpStatusError("JWT expired", 401))).toBe("auth");
    expect(classifySyncFailure(new HttpStatusError("authentication-required", 403, "28000"))).toBe("auth");
    expect(classifySyncFailure(new HttpStatusError("invalid-answer-event", 400, "P0001"))).toBe("rejected");
    expect(classifySyncFailure(new HttpStatusError("permission denied", 403, "42501"))).toBe("rejected");
    expect(classifySyncFailure(new HttpStatusError("indisponível", 503))).toBe("retry");
    expect(classifySyncFailure(new HttpStatusError("limite", 429))).toBe("retry");
    expect(classifySyncFailure(new TypeError("Network request failed"))).toBe("retry");
  });

  it("só descarta a sessão quando o servidor recusa o refresh token", () => {
    expect(isDefinitiveAuthRejection(new HttpStatusError("Invalid Refresh Token: Refresh Token Not Found", 400, "refresh_token_not_found"))).toBe(true);
    expect(isDefinitiveAuthRejection(new HttpStatusError("unauthorized", 401))).toBe(true);
    expect(isDefinitiveAuthRejection(new TypeError("Network request failed"))).toBe(false);
    expect(isDefinitiveAuthRejection(new HttpStatusError("bad gateway", 502))).toBe(false);
  });
});
