import type { NoahResponseKind, NoahTutorResponse } from "../../services/noahRemote";

export { NOAH_AI_NOTICE, NOAH_CONSENT_PARAGRAPHS, NOAH_CONSENT_VERSION, NOAH_CRISIS_LINE } from "../../domain/noahConsentTexts";
import { NOAH_CONSENT_VERSION } from "../../domain/noahConsentTexts";

export const NOAH_CONSENT_KEY = "bibliolingo:noah-consent";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function defaultStorage(): StorageLike | undefined {
  try {
    return typeof localStorage === "undefined" ? undefined : localStorage;
  } catch {
    return undefined;
  }
}

/** O consentimento fica apenas neste dispositivo (localStorage). */
export function hasNoahConsent(storage: StorageLike | undefined = defaultStorage()) {
  try {
    const raw = storage?.getItem(NOAH_CONSENT_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { version?: number; acceptedAt?: string };
    return parsed.version === NOAH_CONSENT_VERSION && typeof parsed.acceptedAt === "string";
  } catch {
    return false;
  }
}

export function saveNoahConsent(storage: StorageLike | undefined = defaultStorage(), now = new Date()) {
  try {
    storage?.setItem(
      NOAH_CONSENT_KEY,
      JSON.stringify({ version: NOAH_CONSENT_VERSION, acceptedAt: now.toISOString() })
    );
  } catch {
    // Sem armazenamento: o consentimento vale só enquanto o painel estiver aberto.
  }
}

export function revokeNoahConsent(storage: StorageLike | undefined = defaultStorage()) {
  try {
    storage?.removeItem(NOAH_CONSENT_KEY);
  } catch {
    // Nada a remover.
  }
}

/**
 * Rótulo da origem da resposta. Respostas locais, de contingência ou de
 * segurança nunca são atribuídas a um provedor de IA.
 */
export function noahOriginLabel(
  provider: NoahTutorResponse["provider"] | undefined,
  kind: NoahResponseKind | undefined
): string | undefined {
  if (kind === "safety") return undefined;
  if (kind === "local") return "Resposta verificada localmente, sem IA";
  if (kind === "fallback") return "IA indisponível: conteúdo da lição, sem IA";
  if (provider === "gemini") return "Resposta gerada por IA (Google Gemini)";
  if (provider === "groq") return "Resposta gerada por IA (Groq, contingência)";
  if (kind === "ai" || kind === "safety-ai") return "Resposta gerada por IA";
  return undefined;
}
