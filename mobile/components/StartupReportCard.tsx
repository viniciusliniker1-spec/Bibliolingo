import { fonts } from "../theme/fonts";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { useFocusEffect } from "expo-router";
import { loadStartupReport } from "../services/startupProbe";
import { usePalette } from "../providers/ThemeProvider";

/** Relatório da última abertura do app (etapas, tamanho dos dados e travadas). */
export function StartupReportCard() {
  const palette = usePalette();
  const [report, setReport] = useState<string>();
  const [copied, setCopied] = useState(false);
  useFocusEffect(useCallback(() => { void loadStartupReport().then(setReport); }, []));
  if (!report) return null;
  return (
    <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
      <Text style={[styles.title, { color: palette.text }]}>Diagnóstico da abertura</Text>
      <Text selectable style={[styles.body, { color: palette.textMuted }]}>{report}</Text>
      <Pressable accessibilityRole="button" onPress={() => { void Clipboard.setStringAsync(report).then(() => setCopied(true)); }} style={[styles.button, { borderColor: palette.line }]}>
        <Text style={[styles.buttonText, { color: palette.text }]}>{copied ? "Copiado" : "Copiar diagnóstico"}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, borderWidth: 1, padding: 14, gap: 8, marginTop: 4 },
  title: { fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  body: { fontSize: 12, lineHeight: 17 },
  button: { alignSelf: "flex-start", borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8 },
  buttonText: { fontSize: 14, fontWeight: "700" }
});
