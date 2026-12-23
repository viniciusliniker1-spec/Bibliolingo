import AsyncStorage from "@react-native-async-storage/async-storage";
import { NOAH_CONSENT_VERSION } from "../../src/domain/noahConsentTexts";

export { NOAH_AI_NOTICE, NOAH_CONSENT_PARAGRAPHS, NOAH_CRISIS_LINE } from "../../src/domain/noahConsentTexts";

/** O consentimento fica apenas neste aparelho. */
const CONSENT_KEY = "bibliolingo:mobile:noah-consent";

export async function loadNoahConsent(): Promise<boolean> {
  try {
    const raw = await AsyncStorage.getItem(CONSENT_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw) as { version?: number; acceptedAt?: string } | null;
    return saved?.version === NOAH_CONSENT_VERSION && typeof saved.acceptedAt === "string";
  } catch {
    return false;
  }
}

export async function saveNoahConsent(now = new Date()) {
  // Sem armazenamento, o consentimento vale só enquanto a conversa estiver aberta.
  await AsyncStorage.setItem(CONSENT_KEY, JSON.stringify({ version: NOAH_CONSENT_VERSION, acceptedAt: now.toISOString() })).catch(() => undefined);
}

export async function revokeNoahConsent() {
  await AsyncStorage.removeItem(CONSENT_KEY).catch(() => undefined);
}
