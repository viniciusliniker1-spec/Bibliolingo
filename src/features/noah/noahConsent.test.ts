import { describe, expect, it } from "vitest";
import { normalizeKind } from "../../services/noahRemote";
import {
  NOAH_AI_NOTICE,
  NOAH_CONSENT_PARAGRAPHS,
  hasNoahConsent,
  noahOriginLabel,
  revokeNoahConsent,
  saveNoahConsent
} from "./noahConsent";

function memoryStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key)
  };
}

describe("aviso e consentimento do Noah", () => {
  it("guarda, lê e revoga o consentimento localmente", () => {
    const storage = memoryStorage();
    expect(hasNoahConsent(storage)).toBe(false);
    saveNoahConsent(storage, new Date("2026-12-10T12:00:00Z"));
    expect(hasNoahConsent(storage)).toBe(true);
    revokeNoahConsent(storage);
    expect(hasNoahConsent(storage)).toBe(false);
    expect(hasNoahConsent(undefined)).toBe(false);
  });

  it("explica IA, provedores e LGPD", () => {
    expect(NOAH_AI_NOTICE).toMatch(/inteligência artificial e pode errar/);
    expect(NOAH_AI_NOTICE).toMatch(/Não substitui pastor/);
    expect(NOAH_AI_NOTICE).toMatch(/wesleyana-nazarena/);
    const consent = NOAH_CONSENT_PARAGRAPHS.join(" ");
    expect(consent).toContain("Google (Gemini)");
    expect(consent).toContain("Groq");
    expect(consent).toMatch(/LGPD/);
    expect(consent).toMatch(/dado pessoal sensível/);
  });

  it("nunca atribui resposta local, de contingência ou de segurança a um provedor", () => {
    expect(noahOriginLabel("verified-local", "local")).not.toMatch(/Groq|Gemini/);
    expect(noahOriginLabel("verified-local", "fallback")).toMatch(/sem IA/);
    expect(noahOriginLabel("safety", "safety")).toBeUndefined();
    expect(noahOriginLabel("gemini", "ai")).toContain("Gemini");
    expect(noahOriginLabel("groq", "ai")).toContain("Groq");
    expect(normalizeKind(undefined, "verified-local")).toBe("local");
    expect(normalizeKind(undefined, "unknown")).toBe("local");
    expect(normalizeKind(undefined, "safety")).toBe("safety");
    expect(normalizeKind("fallback", "verified-local")).toBe("fallback");
  });
});
