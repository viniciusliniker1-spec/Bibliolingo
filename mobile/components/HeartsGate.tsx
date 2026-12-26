import { fonts } from "../theme/fonts";
import { useEffect, useMemo } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { getReviewableQueue } from "../../src/domain/reviewCatalog";
import { formatCountdown, hasEnoughReviews } from "../domain/hearts";
import { useHeartTimer } from "../hooks/useHeartTimer";
import { useMobileProgress } from "../providers/MobileProgressProvider";
import { PushButton } from "./PushButton";
import { Image } from "expo-image";
import { lumiAnimationAssets } from "../assets/lumiAnimationAssets";
import { usePalette, useThemedStyles } from "../providers/ThemeProvider";
import type { Palette } from "../theme/tokens";
import { Icon } from "./navigation/Icons";

interface Props {
  visible: boolean;
  maxHearts: number;
  onReview: () => void;
  onClose: () => void;
  /** Chamado quando um coração volta pelo relógio (padrão: fecha o aviso). */
  onRecovered?: () => void;
  /** Texto do botão secundário (ex.: "Sair da lição"). */
  closeLabel?: string;
}

/**
 * Corações esgotados. A revisão é só do que a pessoa errou: se houver o bastante para encher os corações,
 * o caminho é revisar; se não, um coração volta a cada 5 minutos (e a revisão ajuda a acelerar).
 */
export function HeartsGate({ visible, maxHearts, onReview, onClose, onRecovered, closeLabel = "Agora não" }: Props) {
  const palette = usePalette();
  const styles = useThemedStyles(makeStyles);
  const { progress } = useMobileProgress();
  const { nextInMs } = useHeartTimer();
  const pending = useMemo(() => getReviewableQueue(progress.reviewItems).length, [progress.reviewItems]);
  const enough = hasEnoughReviews(pending, 0, maxHearts);
  useEffect(() => {
    if (visible && progress.hearts > 0) (onRecovered ?? onClose)();
  }, [visible, progress.hearts]); // eslint-disable-line react-hooks/exhaustive-deps
  const waiting = !enough && nextInMs !== undefined;
  const text = enough
    ? `Você tem ${pending} ${pending === 1 ? "revisão" : "revisões"} do que errou. Cada acerto devolve 1 coração e fixa o conteúdo.`
    : pending > 0
      ? "Cada acerto numa revisão do que você errou devolve 1 coração. Se preferir esperar, 1 coração volta a cada 5 minutos."
      : "Não há nada para revisar agora. Um coração volta a cada 5 minutos, e a Lumi avisa quando puder seguir.";
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.backdrop}>
        <View style={styles.card} accessibilityViewIsModal>
          <Image source={lumiAnimationAssets.dormir} style={styles.lumi} contentFit="contain" accessibilityLabel="Lumi descansando" />
          <View style={styles.hearts} accessible accessibilityLabel={`0 de ${maxHearts} corações`}>
            {Array.from({ length: maxHearts }, (_, index) => <Icon key={index} name="heart" size={22} color={palette.line} />)}
          </View>
          <Text style={styles.title}>Seus corações acabaram</Text>
          <Text style={styles.text}>{text}</Text>
          {waiting ? (
            <View style={styles.timer} accessible accessibilityRole="timer" accessibilityLabel={`Próximo coração em ${formatCountdown(nextInMs)}`}>
              <Icon name="heart" size={16} color={palette.heart} />
              <Text style={styles.timerText}>Próximo coração em {formatCountdown(nextInMs)}</Text>
            </View>
          ) : null}
          {pending > 0 ? (
            <PushButton accessibilityRole="button" onPress={onReview} style={({ pressed }) => [styles.primary, pressed && styles.pressed]}>
              <Icon name="heart" size={18} color={palette.ctaText} />
              <Text style={styles.primaryText}>Revisar e recuperar</Text>
            </PushButton>
          ) : null}
          <Pressable accessibilityRole="button" onPress={onClose} style={styles.secondary}><Text style={styles.secondaryText}>{closeLabel}</Text></Pressable>
        </View>
      </View>
    </Modal>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  backdrop: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, backgroundColor: "rgba(4,12,22,0.72)" },
  card: { alignSelf: "stretch", alignItems: "center", gap: 10, padding: 22, borderRadius: 26, backgroundColor: p.card, borderWidth: 1, borderColor: p.line },
  lumi: { width: 150, height: 148 },
  hearts: { flexDirection: "row", gap: 6 },
  title: { color: p.text, fontSize: 22, fontWeight: "800", fontFamily: fonts.title, textAlign: "center" },
  text: { color: p.textMuted, fontSize: 16, lineHeight: 21, textAlign: "center" },
  timer: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 14, backgroundColor: p.goldSoft },
  timerText: { color: p.text, fontSize: 16, fontWeight: "700" },
  primary: { flexDirection: "row", gap: 8, alignSelf: "stretch", minHeight: 54, marginTop: 6, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: p.cta, borderBottomWidth: 5, borderBottomColor: p.ctaShadow },
  pressed: { borderBottomWidth: 2 },
  primaryText: { color: p.ctaText, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  secondary: { minHeight: 44, justifyContent: "center", paddingHorizontal: 16 },
  secondaryText: { color: p.textMuted, fontSize: 14, fontWeight: "700" }
});
