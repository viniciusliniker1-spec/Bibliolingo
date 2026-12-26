import { fonts } from "../../theme/fonts";
import { brand } from "../../theme/tokens";
import { useMemo, useState } from "react";
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { mobileSceneAssets, routeBackgrounds } from "../../assets/sceneAssets";
import { getBookForActivity, journeyBooks, orderedActivityIds } from "../../../src/content/catalog";
import { nextJourneyActivityId } from "../../../src/domain/unlocks";
import { useLightStatusBar } from "../../hooks/useLightStatusBar";
import { Icon } from "../../components/navigation/Icons";
import { useMobileProgress } from "../../providers/MobileProgressProvider";
import type { Palette } from "../../theme/tokens";
import { usePalette, useThemedStyles } from "../../providers/ThemeProvider";

/** Seções do cânon, pela posição do livro na ordem protestante. */
const SECTIONS: { title: string; from: number; to: number }[] = [
  { title: "Pentateuco", from: 0, to: 4 },
  { title: "Livros históricos", from: 5, to: 16 },
  { title: "Livros poéticos", from: 17, to: 21 },
  { title: "Profetas maiores", from: 22, to: 26 },
  { title: "Profetas menores", from: 27, to: 38 },
  { title: "Evangelhos", from: 39, to: 42 },
  { title: "Atos", from: 43, to: 43 },
  { title: "Cartas de Paulo", from: 44, to: 56 },
  { title: "Cartas gerais", from: 57, to: 64 },
  { title: "Apocalipse", from: 65, to: 65 }
];

interface BookRow { id: string; title: string; shortTitle: string; order: number; done: number; total: number; current: boolean }

function normalize(value: string) {
  return value.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export default function TracksScreen() {
  const trail = usePalette();
  const styles = useThemedStyles(makeStyles);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  useLightStatusBar();
  const { progress } = useMobileProgress();
  const [query, setQuery] = useState("");
  const [testament, setTestament] = useState<"old" | "new">("old");

  const rows = useMemo(() => {
    const completed = new Set([...progress.completedLessonIds, ...progress.completedCheckpointIds]);
    const currentId = getBookForActivity(nextJourneyActivityId(orderedActivityIds, progress.completedLessonIds, progress.completedCheckpointIds))?.id;
    return journeyBooks.map<BookRow>((book, index) => {
      const ids = book.units.flatMap((unit) => [...unit.lessons.map((lesson) => lesson.id), unit.checkpoint.id]);
      return { id: book.id, title: book.title, shortTitle: book.shortTitle, order: index, done: ids.filter((id) => completed.has(id)).length, total: ids.length, current: book.id === currentId };
    });
  }, [progress.completedLessonIds, progress.completedCheckpointIds]);

  const current = rows.find((row) => row.current);
  const needle = normalize(query.trim());
  const sections = SECTIONS
    .filter((section) => needle || (testament === "old" ? section.from < 39 : section.from >= 39))
    .map((section) => ({ title: section.title, data: rows.slice(section.from, section.to + 1).filter((row) => !needle || normalize(row.title).includes(needle)) }))
    .filter((section) => section.data.length > 0);
  const open = (id: string) => router.push({ pathname: "/book/[bookId]", params: { bookId: id } });

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.title}>Livros</Text>
      <Text style={styles.subtitle}>Estude qualquer livro. Sua posição na jornada continua guardada.</Text>

      {current ? (
        <Pressable accessibilityRole="button" accessibilityLabel={`Continuar em ${current.title}`} onPress={() => open(current.id)} style={styles.currentCard}>
          <Image source={routeBackgrounds[current.id] ?? mobileSceneAssets.journey} style={StyleSheet.absoluteFill} contentFit="cover" transition={0} accessibilityIgnoresInvertColors />
          <View style={styles.currentScrim} />
          <View style={styles.flex}>
            <Text style={styles.currentEyebrow}>VOCÊ ESTÁ AQUI</Text>
            <Text style={styles.currentTitle}>{current.title}</Text>
            <BookBar done={current.done} total={current.total} onArt />
            <Text style={styles.currentMeta}>{current.done} de {current.total} etapas</Text>
          </View>
          <Icon name="chevronRight" size={22} color={brand.white} />
        </Pressable>
      ) : null}

      <View style={styles.search}>
        <Icon name="search" size={18} color={trail.textMuted} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Buscar livro" placeholderTextColor={trail.textMuted} style={styles.searchInput} accessibilityLabel="Buscar livro" />
      </View>
      {!needle ? (
        <View style={styles.segment}>
          {(["old", "new"] as const).map((value) => (
            <Pressable key={value} accessibilityRole="tab" accessibilityState={{ selected: testament === value }} onPress={() => setTestament(value)} style={[styles.segmentButton, testament === value && styles.segmentActive]}>
              <Text style={[styles.segmentText, testament === value && styles.segmentTextActive]}>{value === "old" ? "Antigo Testamento" : "Novo Testamento"}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderSectionHeader={({ section }) => <Text style={styles.sectionTitle}>{section.title}</Text>}
        renderItem={({ item }) => {
          const complete = item.done === item.total;
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${item.title}, ${complete ? "concluído" : `${item.done} de ${item.total} etapas`}${item.current ? ", livro atual" : ""}`}
              onPress={() => open(item.id)}
              style={({ pressed }) => [styles.row, item.current && styles.rowCurrent, pressed && styles.pressed]}
            >
              <Image source={routeBackgrounds[item.id] ?? mobileSceneAssets.journey} style={[styles.cover, complete && styles.coverDone]} contentFit="cover" transition={0} recyclingKey={item.id} accessibilityIgnoresInvertColors />
              <View style={styles.flex}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.rowMeta}>{complete ? "Concluído" : item.done ? `${item.done} de ${item.total} etapas` : `${item.total} etapas`}</Text>
                {item.done && !complete ? <BookBar done={item.done} total={item.total} /> : null}
              </View>
              {complete ? <Icon name="check" size={20} color={trail.xp} strokeWidth={3} /> : item.current ? <Text style={styles.hereTag}>ATUAL</Text> : <Icon name="chevronRight" size={20} color={trail.textMuted} />}
            </Pressable>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum livro encontrado.</Text>}
      />
    </View>
  );
}

function BookBar({ done, total, onArt }: { done: number; total: number; onArt?: boolean }) {
  const styles = useThemedStyles(makeStyles);
  return <View style={[styles.bar, onArt && styles.barOnArt]}><View style={[styles.barFill, onArt && styles.barFillOnArt, { width: `${total ? Math.round((done / total) * 100) : 0}%` }]} /></View>;
}

const makeStyles = (trail: Palette) => StyleSheet.create({
  root: { flex: 1, backgroundColor: trail.ground, paddingHorizontal: 16 },
  flex: { flex: 1 },
  title: { color: trail.text, fontSize: 28, fontWeight: "800", fontFamily: fonts.title },
  subtitle: { color: trail.textMuted, fontSize: 14, lineHeight: 20, marginTop: 2, marginBottom: 12 },
  currentCard: { flexDirection: "row", alignItems: "center", gap: 14, minHeight: 112, padding: 16, borderRadius: 20, overflow: "hidden", borderWidth: 1, borderColor: trail.line, marginBottom: 12 },
  currentScrim: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(9, 24, 41, 0.62)" },
  bar: { height: 6, borderRadius: 3, marginTop: 6, backgroundColor: trail.line, overflow: "hidden" },
  barOnArt: { backgroundColor: "rgba(255,255,255,0.25)" },
  barFill: { height: "100%", borderRadius: 3, backgroundColor: trail.accent },
  barFillOnArt: { backgroundColor: brand.gold },
  cover: { width: 56, height: 56, borderRadius: 14, backgroundColor: trail.node },
  coverDone: { borderWidth: 2, borderColor: trail.xp },
  currentEyebrow: { color: brand.mint, fontSize: 12, fontWeight: "700", letterSpacing: 1.2 },
  currentTitle: { color: brand.white, fontSize: 18, fontWeight: "800", fontFamily: fonts.title },
  currentMeta: { color: brand.mist, fontSize: 14, fontWeight: "700", marginTop: 4 },
  search: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 46, paddingHorizontal: 12, borderRadius: 14, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  searchInput: { flex: 1, color: trail.text, fontSize: 16 },
  segment: { flexDirection: "row", padding: 4, marginTop: 10, borderRadius: 14, backgroundColor: trail.card },
  segmentButton: { flex: 1, minHeight: 40, alignItems: "center", justifyContent: "center", borderRadius: 10 },
  segmentActive: { backgroundColor: trail.activeTabBg },
  segmentText: { color: trail.textMuted, fontSize: 14, fontWeight: "700" },
  segmentTextActive: { color: trail.accent },
  list: { paddingBottom: 32, paddingTop: 4 },
  sectionTitle: { color: trail.textMuted, fontSize: 12, fontWeight: "700", letterSpacing: 1.2, textTransform: "uppercase", marginTop: 18, marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 62, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: trail.card, marginBottom: 8 },
  rowCurrent: { borderWidth: 1, borderColor: trail.accent },
  pressed: { opacity: 0.8 },
  rowTitle: { color: trail.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  rowMeta: { color: trail.textMuted, fontSize: 12, fontWeight: "600", marginTop: 2 },
  hereTag: { color: trail.onAccent, backgroundColor: trail.accent, fontSize: 12, fontWeight: "700", letterSpacing: 1, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, overflow: "hidden" },
  empty: { color: trail.textMuted, textAlign: "center", marginTop: 32 }
});
