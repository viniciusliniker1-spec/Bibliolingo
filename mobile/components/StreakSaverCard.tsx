import { fonts } from "../theme/fonts";
import { useCallback, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Image } from "expo-image";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { lumiMoodAssets } from "../assets/lumiMoodAssets";
import { toLocalDateKey } from "../../src/domain/streak";
import { Icon } from "./navigation/Icons";
import { freezeOffer } from "../domain/streakFreeze";
import { useMobileProgress } from "../providers/MobileProgressProvider";
import { useThemedStyles, usePalette } from "../providers/ThemeProvider";
import { trackEvent } from "../services/funnel";
import type { Palette } from "../theme/tokens";

function useSaver() {
  const { progress, freezeStreak } = useMobileProgress();
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const offer = useMemo(() => freezeOffer(progress), [progress]);
  const save = useCallback(() => {
    const result = freezeStreak();
    if (result.ok) { setDone(true); setError(""); void trackEvent("streak_saved"); }
    else setError(result.reason === "insufficient" ? `Faltam ${result.missing} moedas Lumi.` : "Nada para salvar agora.");
    return result.ok;
  }, [freezeStreak]);
  return { offer, done, error, save };
}

function offerText(offer: NonNullable<ReturnType<typeof freezeOffer>>) {
  const days = offer.days.length;
  const lost = days === 1 ? "1 dia" : `${days} dias`;
  if (offer.shields > 0 && offer.price === 0) return `Você perdeu ${lost}. Use seu escudo de ofensiva e continue de onde parou, de graça.`;
  if (offer.affordable) return `Você perdeu ${lost}. ${offer.shields > 0 ? "Um escudo cobre parte, e " : ""}${offer.price} moedas Lumi trazem sua sequência de volta.`;
  return `Você perdeu ${lost}. Faltam ${offer.price - offer.balance} moedas Lumi para salvar (você tem ${offer.balance}). Complete desafios e lições para ganhar.`;
}

/** Aparece quando 1–2 dias foram perdidos e a ofensiva ainda pode ser salva com moedas Lumi. */
export function StreakSaverCard() {
  const palette = usePalette();
  const styles = useThemedStyles(makeStyles);
  const { offer, done, error, save } = useSaver();

  if (done && !offer) {
    return (
      <View style={[styles.hero, styles.saved]} accessibilityLiveRegion="polite">
        <Text style={styles.savedText}>Ofensiva salva! Estude hoje para continuar a sequência. 🔥</Text>
      </View>
    );
  }
  if (!offer) return null;

  return (
    <View style={styles.hero} accessible={false}>
      <View style={styles.heroTop}>
        <Image source={lumiMoodAssets.chorando} style={styles.heroLumi} contentFit="contain" accessibilityElementsHidden />
        <View style={styles.copy}>
          <Text style={styles.alert}>OFENSIVA EM RISCO</Text>
          <Text style={styles.heroTitle}>Salve sua ofensiva de {offer.streak} {offer.streak === 1 ? "dia" : "dias"}!</Text>
          <Text style={styles.note}>{offerText(offer)}</Text>
        </View>
      </View>
      {error ? <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text> : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={offer.price === 0 ? "Salvar ofensiva com escudo" : `Salvar ofensiva por ${offer.price} moedas Lumi`}
        accessibilityState={{ disabled: !offer.affordable }}
        disabled={!offer.affordable}
        onPress={save}
        style={({ pressed }) => [styles.heroButton, !offer.affordable && styles.disabled, pressed && { opacity: 0.85 }]}
      >
        {offer.price === 0
          ? <><Icon name="shield" size={20} color={palette.ctaText} /><Text style={styles.heroButtonText}>Usar escudo e salvar</Text></>
          : <><Icon name="coin" size={20} color={palette.ctaText} /><Text style={styles.heroButtonText}>Salvar por {offer.price} moedas</Text></>}
      </Pressable>
      {offer.price > 0 ? <Text style={styles.balance}>Seu saldo: {offer.balance} moedas Lumi</Text> : null}
    </View>
  );
}

const RESCUE_KEY = "@bibliolingo/streak-rescue-shown/v1";

/** Uma vez por dia, ao abrir a trilha com a ofensiva em risco: chama a atenção para salvá-la com moedas. */
export function StreakRescueModal({ ready }: { ready: boolean }) {
  const palette = usePalette();
  const styles = useThemedStyles(makeStyles);
  const { offer, done, error, save } = useSaver();
  const [visible, setVisible] = useState(false);
  const today = toLocalDateKey(new Date());
  const hasOffer = Boolean(offer);

  useEffect(() => {
    if (!ready || !hasOffer) return;
    let active = true;
    void AsyncStorage.getItem(RESCUE_KEY).then((last) => {
      if (!active || last === today) return;
      setVisible(true);
      void AsyncStorage.setItem(RESCUE_KEY, today).catch(() => undefined);
    }).catch(() => undefined);
    return () => { active = false; };
  }, [ready, hasOffer, today]);

  const close = () => setVisible(false);
  if (!visible || (!offer && !done)) return null;

  return (
    <Modal transparent animationType="fade" visible onRequestClose={close} statusBarTranslucent>
      <View style={styles.backdrop}>
        <View style={styles.sheet} accessibilityViewIsModal>
          <Image source={lumiMoodAssets.chorando} style={styles.sheetLumi} contentFit="contain" accessibilityElementsHidden />
          {done && !offer ? (
            <>
              <Text style={styles.sheetTitle}>Ofensiva salva! 🔥</Text>
              <Text style={styles.sheetNote}>Estude hoje para continuar a sequência.</Text>
              <Pressable accessibilityRole="button" onPress={close} style={styles.heroButton}><Text style={styles.heroButtonText}>Bora estudar</Text></Pressable>
            </>
          ) : offer ? (
            <>
              <Text style={styles.alert}>SUA OFENSIVA FOI INTERROMPIDA</Text>
              <Text style={styles.sheetTitle}>{offer.streak} {offer.streak === 1 ? "dia" : "dias"} de sequência em risco</Text>
              <Text style={styles.sheetNote}>{offerText(offer)}</Text>
              {error ? <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text> : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={offer.price === 0 ? "Salvar ofensiva com escudo" : `Salvar ofensiva por ${offer.price} moedas Lumi`}
                disabled={!offer.affordable}
                onPress={save}
                style={({ pressed }) => [styles.heroButton, !offer.affordable && styles.disabled, pressed && { opacity: 0.85 }]}
              >
                {offer.price === 0
                  ? <><Icon name="shield" size={20} color={palette.ctaText} /><Text style={styles.heroButtonText}>Usar escudo e salvar</Text></>
                  : <><Icon name="coin" size={20} color={palette.ctaText} /><Text style={styles.heroButtonText}>Salvar por {offer.price} moedas</Text></>}
              </Pressable>
              {offer.price > 0 ? <Text style={styles.balance}>Seu saldo: {offer.balance} moedas Lumi</Text> : null}
              <Pressable accessibilityRole="button" onPress={close} style={styles.later}><Text style={styles.laterText}>Agora não</Text></Pressable>
            </>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: 10, marginHorizontal: 16, marginTop: 8, padding: 12, borderRadius: 16, backgroundColor: p.card, borderWidth: 1.5, borderColor: "#ffb347" },
  saved: { justifyContent: "center", borderColor: p.accent },
  savedText: { color: p.text, fontSize: 14, fontWeight: "700", textAlign: "center" },
  icon: { width: 38, height: 38, borderRadius: 19, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,179,71,0.16)" },
  copy: { flex: 1, gap: 2 },
  title: { color: p.text, fontSize: 14, fontWeight: "700" },
  note: { color: p.textMuted, fontSize: 12, lineHeight: 16 },
  error: { color: "#ff6b6b", fontSize: 12, fontWeight: "700" },
  button: { minWidth: 64, minHeight: 44, borderRadius: 14, flexDirection: "row", gap: 5, alignItems: "center", justifyContent: "center", paddingHorizontal: 12, backgroundColor: p.cta, borderBottomWidth: 4, borderBottomColor: p.ctaShadow },
  disabled: { opacity: 0.45 },
  buttonText: { color: p.ctaText, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  hero: { marginHorizontal: 16, marginTop: 8, padding: 14, gap: 10, borderRadius: 20, backgroundColor: p.card, borderWidth: 2, borderColor: "#ffb347" },
  heroTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  heroLumi: { width: 76, height: 76 },
  alert: { color: "#ffb347", fontSize: 12, fontWeight: "700", letterSpacing: 1 },
  heroTitle: { color: p.text, fontSize: 18, fontWeight: "800", fontFamily: fonts.title, lineHeight: 22 },
  heroButton: { minHeight: 52, borderRadius: 16, flexDirection: "row", gap: 8, alignItems: "center", justifyContent: "center", paddingHorizontal: 16, backgroundColor: p.cta, borderBottomWidth: 4, borderBottomColor: p.ctaShadow },
  heroButtonText: { color: p.ctaText, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  balance: { color: p.textMuted, fontSize: 12, fontWeight: "700", textAlign: "center" },
  backdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.62)", alignItems: "center", justifyContent: "center", padding: 24 },
  sheet: { width: "100%", maxWidth: 420, borderRadius: 24, padding: 20, gap: 10, alignItems: "stretch", backgroundColor: p.card, borderWidth: 2, borderColor: "#ffb347" },
  sheetLumi: { width: 120, height: 120, alignSelf: "center" },
  sheetTitle: { color: p.text, fontSize: 22, fontWeight: "800", fontFamily: fonts.title, textAlign: "center" },
  sheetNote: { color: p.textMuted, fontSize: 14, lineHeight: 20, textAlign: "center" },
  later: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  laterText: { color: p.textMuted, fontSize: 14, fontWeight: "700" }
});
