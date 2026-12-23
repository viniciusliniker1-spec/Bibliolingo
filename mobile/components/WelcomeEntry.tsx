import { fonts } from "../theme/fonts";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLightStatusBar } from "../hooks/useLightStatusBar";
import { useThemedStyles } from "../providers/ThemeProvider";
import type { Palette } from "../theme/tokens";
import { LumiAnimated } from "./LumiAnimated";
import { PushButton } from "./PushButton";
import { mobileSceneAssets } from "../assets/sceneAssets";

/** Primeira abertura: a Lumi convida para uma lição; a conta fica para depois. */
export function WelcomeEntry({ onStart, onLogin }: { onStart: () => void; onLogin: () => void }) {
  useLightStatusBar();
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  return (
    <View style={styles.root}>
      <View style={styles.art}>
        <Image source={mobileSceneAssets.welcome} style={StyleSheet.absoluteFill} contentFit="cover" transition={0} accessibilityIgnoresInvertColors />
        <View style={styles.scrim} />
        <LumiAnimated animation="acenar" style={styles.lumi} />
      </View>
      <View style={[styles.panel, { paddingBottom: Math.max(insets.bottom, 16) + 8 }]}>
        <Text style={styles.title}>Oi, eu sou a Lumi!</Text>
        <Text style={styles.text}>Vamos conhecer a Bíblia juntos, em lições de poucos minutos. Que tal começar pela primeira?</Text>
        <PushButton accessibilityRole="button" onPress={onStart} style={styles.primary}><Text style={styles.primaryText}>Começar agora</Text></PushButton>
        <Pressable accessibilityRole="button" onPress={onLogin} style={styles.secondary}><Text style={styles.secondaryText}>Já tenho conta</Text></Pressable>
        <Text style={styles.note}>Não precisa de conta para começar. Depois você pode criar uma para guardar seu progresso.</Text>
      </View>
    </View>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  root: { flex: 1, backgroundColor: p.ground },
  art: { flex: 1, alignItems: "center", justifyContent: "flex-end", overflow: "hidden" },
  scrim: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(9, 24, 41, 0.25)" },
  lumi: { width: 240, height: 226, marginBottom: 20 },
  panel: { gap: 12, paddingHorizontal: 24, paddingTop: 24, marginTop: -24, borderTopLeftRadius: 28, borderTopRightRadius: 28, backgroundColor: p.ground },
  title: { color: p.text, fontSize: 28, fontWeight: "800", fontFamily: fonts.title, textAlign: "center" },
  text: { color: p.textMuted, fontSize: 16, lineHeight: 24, textAlign: "center" },
  primary: { minHeight: 58, marginTop: 4, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: p.cta, borderBottomWidth: 5, borderBottomColor: p.ctaShadow },
  primaryText: { color: p.ctaText, fontSize: 18, fontWeight: "800", fontFamily: fonts.title },
  secondary: { minHeight: 48, alignItems: "center", justifyContent: "center" },
  secondaryText: { color: p.accent, fontSize: 16, fontWeight: "700" },
  note: { color: p.textMuted, fontSize: 12, lineHeight: 18, textAlign: "center" }
});
