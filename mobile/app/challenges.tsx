import { fonts } from "../theme/fonts";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Stack, useRouter } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { lumiMoodAssets } from "../assets/lumiMoodAssets";
import { streakCardId } from "../domain/challenges";
import { MonthlyCard, QuestsCard, StreakChallengeCard } from "../components/challenges/ChallengeCards";
import { Enter } from "../components/motion";
import { useChallenges } from "../hooks/useChallenges";
import { Icon } from "../components/navigation/Icons";
import { usePalette, useThemedStyles } from "../providers/ThemeProvider";
import type { Palette } from "../theme/tokens";

/** Desafios: ofensiva, missões diárias e desafio do mês. */
export default function ChallengesScreen() {
  const insets = useSafeAreaInsets();
  const styles = useThemedStyles(makeStyles);
  const router = useRouter();
  const palette = usePalette();
  const challenges = useChallenges();
  const doneQuests = challenges.quests.filter((quest) => quest.current >= quest.target).length;
  return (
    <ScrollView style={styles.root} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 40 }]}>
      <Stack.Screen options={{ title: "Desafios" }} />
      <View style={styles.hero}>
        <Image source={lumiMoodAssets[doneQuests === 3 ? "pulo" : doneQuests ? "checklist" : "lupa"]} style={styles.lumi} contentFit="contain" />
        <View style={styles.flex}>
          <Text style={styles.title}>{doneQuests === 3 ? "Dia completo!" : "Bora cumprir as missões?"}</Text>
          <Text style={styles.note}>{doneQuests} de 3 missões hoje. Cada missão vale moedas Lumi para a loja.</Text>
        </View>
      </View>
      <Enter index={1}><QuestsCard challenges={challenges} /></Enter>
      <Pressable accessibilityRole="button" accessibilityLabel="Abrir álbum de cartas" onPress={() => router.push("/stickers")} style={({ pressed }) => [styles.card, styles.albumRow, pressed && { opacity: 0.85 }]}>
        <View style={styles.albumIcon}><Icon name="album" size={24} color={palette.accent} /></View>
        <View style={styles.flex}>
          <Text style={styles.albumTitle}>Álbum de cartas</Text>
          <Text style={styles.note}>O baú do dia dá moedas, escudos de ofensiva e cartas da Lumi.</Text>
        </View>
      </Pressable>
      <Enter index={2}><StreakChallengeCard challenges={challenges} /></Enter>
      <Enter index={3}><MonthlyCard challenges={challenges} /></Enter>
      {challenges.state.history.length ? (
        <View style={styles.card}>
          <Text style={styles.eyebrow}>DESAFIOS CONCLUÍDOS</Text>
          {challenges.state.history.slice().reverse().map((item) => (
            <Pressable key={item.startedOn + item.days} accessibilityRole="button" accessibilityLabel={`Ver o cartão do desafio de ${item.days} dias`} onPress={() => router.push({ pathname: "/challenge-card/[id]", params: { id: streakCardId(item.days, item.startedOn) } })} style={({ pressed }) => [styles.historyRow, pressed && { opacity: 0.8 }]}>
              <Text style={styles.history}>{item.days} dias · concluído em {new Date(item.completedOn + "T12:00:00").toLocaleDateString("pt-BR")}</Text>
              <Text style={styles.historyLink}>Ver cartão</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  root: { flex: 1, backgroundColor: p.ground },
  content: { padding: 16, gap: 14 },
  flex: { flex: 1 },
  hero: { flexDirection: "row", alignItems: "center", gap: 12 },
  lumi: { width: 96, height: 96 },
  title: { color: p.text, fontSize: 22, fontWeight: "800", fontFamily: fonts.title },
  note: { color: p.textMuted, fontSize: 14, lineHeight: 19 },
  card: { gap: 6, padding: 16, borderRadius: 22, backgroundColor: p.card, borderWidth: 1, borderColor: p.line },
  eyebrow: { color: p.accent, fontSize: 12, fontWeight: "700", letterSpacing: 1.2 },
  historyRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", minHeight: 44, gap: 8 },
  historyLink: { color: p.accent, fontSize: 14, fontWeight: "700" },
  history: { color: p.text, fontSize: 14, fontWeight: "700" },
  albumRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  albumIcon: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: p.activeTabBg },
  albumTitle: { color: p.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title }
});
