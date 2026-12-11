import type { NoahResponseKind, NoahTutorResponse } from "../../services/noahRemote";

/** Aviso fixo e sempre visível no painel do Professor Noah. */
export const NOAH_AI_NOTICE =
  "O Professor Noah é uma inteligência artificial e pode errar. Não substitui pastor, aconselhamento nem atendimento profissional. " +
  "Orientação confessional: wesleyana-nazarena; outras tradições cristãs são apresentadas com respeito.";

/** Contatos exibidos junto ao aviso (crise ou perigo). */
export const NOAH_CRISIS_LINE = "Em crise ou perigo: CVV 188 (24 h, cvv.org.br) · SAMU 192 · Polícia 190.";

/** Texto do consentimento exibido antes do primeiro envio. */
export const NOAH_CONSENT_PARAGRAPHS = [
  "Para responder, o Noah envia sua pergunta, o contexto da lição e as últimas mensagens desta conversa ao servidor do Bibliolingo, que as encaminha para processamento pelo Google (Gemini) e, quando ele estiver indisponível, pela Groq.",
  "Perguntas sobre fé podem revelar sua convicção religiosa, que a LGPD trata como dado pessoal sensível. Não escreva nome, telefone, endereço ou outros dados que identifiquem você ou outras pessoas.",
  "O servidor do Bibliolingo não guarda o texto das conversas; os provedores de IA o processam segundo as próprias políticas. Você pode retirar este consentimento a qualquer momento no próprio painel do Noah."
];

export const NOAH_CONSENT_VERSION = 1;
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
