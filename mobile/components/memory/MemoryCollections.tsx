import { fonts } from "../../theme/fonts";
import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { bibleBookByOsis } from "../../../src/content/bible/catalog";
import {
  collectionProgress, MEMORY_COLLECTIONS, resolveVerseInputs, verseCardId, verseLabel, type MemoryCollection
} from "../../domain/memoryCollections";
import { dueLabel } from "../../domain/verseMemory";
import { usePalette, useThemedStyles } from "../../providers/ThemeProvider";
import { loadCachedBibleBook } from "../../services/bibleStorage";
import { addVerseMemoryCards, type VerseMemoryCard } from "../../services/studyLibrary";
import type { Palette } from "../../theme/tokens";
import { Icon } from "../navigation/Icons";

interface Props {
  cards: readonly VerseMemoryCard[];
  today: string;
  /** Recarrega os cartões guardados depois de salvar a coleção. */
  onChanged: () => void;
  /** Começa o treino com estes cartões. */
  onTrain: (cards: VerseMemoryCard[]) => void;
}

/** Lista de coleções temáticas, com o progresso de cada uma; tocar abre o detalhe. */
export function MemoryCollections({ cards, today, onChanged, onTrain }: Props) {
  const styles = useThemedStyles(makeStyles);
  const palette = usePalette();
  const [openId, setOpenId] = useState<string>();
  const byId = useMemo(() => new Map(cards.map((card) => [card.id, card])), [cards]);
  const open = MEMORY_COLLECTIONS.find((item) => item.id === openId);

  if (open) return <CollectionDetail collection={open} byId={byId} today={today} onBack={() => setOpenId(undefined)} onChanged={onChanged} onTrain={onTrain} />;

  return (
    <View style={styles.list}>
      {MEMORY_COLLECTIONS.map((collection) => {
        const progress = collectionProgress(collection, byId);
        return (
          <Pressable key={collection.id} accessibilityRole="button" accessibilityLabel={`${collection.title}: ${progress.saved} de ${progress.total} guardados`}
            onPress={() => setOpenId(collection.id)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
            <View style={styles.iconBox}><Icon name={collection.icon} size={20} color={palette.accent} /></View>
            <View style={styles.flex}>
              <Text style={styles.title}>{collection.title}</Text>
              <Text style={styles.note} numberOfLines={1}>{collection.note}</Text>
              <View style={styles.bar}><View style={[styles.barFill, { width: `${Math.round((progress.saved / progress.total) * 100)}%` }]} /></View>
            </View>
            <Text style={styles.count}>{progress.saved}/{progress.total}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function CollectionDetail({ collection, byId, today, onBack, onChanged, onTrain }: {
  collection: MemoryCollection; byId: ReadonlyMap<string, VerseMemoryCard>; today: string; onBack: () => void; onChanged: () => void; onTrain: (cards: VerseMemoryCard[]) => void;
}) {
  const styles = useThemedStyles(makeStyles);
  const palette = usePalette();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const progress = collectionProgress(collection, byId);
  const saved = collection.verses.map((ref) => byId.get(verseCardId(ref))).filter((card): card is VerseMemoryCard => Boolean(card));
  const dueNow = saved.filter((card) => card.dueDate <= today);
  const missing = progress.total - progress.saved;

  const saveMissing = async (refs = collection.verses) => {
    setBusy(true);
    setMessage("");
    try {
      const { inputs, missing: notFound } = await resolveVerseInputs(refs, async (osis) => {
        const book = bibleBookByOsis.get(osis);
        if (!book) throw new Error("livro desconhecido");
        return loadCachedBibleBook(book);
      });
      await addVerseMemoryCards(inputs);
      onChanged();
      if (notFound.length) setMessage(`${notFound.length} ${notFound.length === 1 ? "versículo não pôde" : "versículos não puderam"} ser carregado${notFound.length === 1 ? "" : "s"}. Confira a conexão e tente de novo.`);
      return inputs.length;
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.detail}>
      <Pressable accessibilityRole="button" onPress={onBack} hitSlop={8} style={styles.backRow}>
        <Icon name="chevronLeft" size={16} color={palette.accent} /><Text style={styles.backText}>Todas as coleções</Text>
      </Pressable>
      <View style={styles.detailHead}>
        <View style={styles.iconBox}><Icon name={collection.icon} size={22} color={palette.accent} /></View>
        <View style={styles.flex}>
          <Text style={styles.detailTitle}>{collection.title}</Text>
          <Text style={styles.note}>{collection.note}</Text>
        </View>
      </View>
      <Text style={styles.summary}>{progress.saved} de {progress.total} guardados{progress.mastered ? ` · ${progress.mastered} ${progress.mastered === 1 ? "dominado" : "dominados"}` : ""}</Text>

      <View style={styles.actions}>
        {missing > 0 ? (
          <Pressable accessibilityRole="button" disabled={busy} onPress={() => void saveMissing()} style={({ pressed }) => [styles.primary, pressed && styles.pressed, busy && styles.disabled]}>
            {busy ? <ActivityIndicator color={palette.ctaText} /> : <Icon name="plus" size={16} color={palette.ctaText} />}
            <Text style={styles.primaryText}>{progress.saved ? `Guardar os ${missing} que faltam` : `Guardar os ${missing} versículos`}</Text>
          </Pressable>
        ) : null}
        {dueNow.length ? (
          <Pressable accessibilityRole="button" onPress={() => onTrain(dueNow.slice(0, 5))} style={({ pressed }) => [missing > 0 ? styles.secondary : styles.primary, pressed && styles.pressed]}>
            <Icon name="play" size={14} color={missing > 0 ? palette.accent : palette.ctaText} />
            <Text style={missing > 0 ? styles.secondaryText : styles.primaryText}>Treinar {Math.min(5, dueNow.length)} de {dueNow.length} para hoje</Text>
          </Pressable>
        ) : saved.length ? <Text style={styles.note}>Nada para revisar hoje nesta coleção.</Text> : null}
      </View>
      {message ? <Text accessibilityLiveRegion="polite" style={styles.warning}>{message}</Text> : null}

      {collection.verses.map((ref) => {
        const card = byId.get(verseCardId(ref));
        return (
          <View key={`${ref.osis}-${ref.chapter}-${ref.verse}`} style={styles.verseRow}>
            <Text style={styles.verseRef}>{verseLabel(ref)}</Text>
            {card ? <Text style={[styles.badge, card.dueDate <= today && styles.badgeDue]}>{card.box >= 5 ? "Dominado" : dueLabel(card.dueDate, today)}</Text> : <Text style={styles.badgeOff}>não guardado</Text>}
          </View>
        );
      })}
    </View>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  flex: { flex: 1 },
  list: { gap: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: p.card, borderRadius: 16, borderWidth: 1, borderColor: p.line, padding: 12 },
  pressed: { opacity: 0.8 },
  disabled: { opacity: 0.6 },
  iconBox: { width: 40, height: 40, borderRadius: 12, backgroundColor: p.groundDeep, alignItems: "center", justifyContent: "center" },
  title: { color: p.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  note: { color: p.textMuted, fontSize: 12, lineHeight: 17 },
  bar: { height: 4, borderRadius: 2, backgroundColor: p.groundDeep, marginTop: 6, overflow: "hidden" },
  barFill: { height: 4, borderRadius: 2, backgroundColor: p.accent },
  count: { color: p.textMuted, fontSize: 14, fontWeight: "700" },
  detail: { gap: 10 },
  backRow: { flexDirection: "row", alignItems: "center", gap: 4, alignSelf: "flex-start", paddingVertical: 4 },
  backText: { color: p.accent, fontSize: 14, fontWeight: "700" },
  detailHead: { flexDirection: "row", alignItems: "center", gap: 12 },
  detailTitle: { color: p.text, fontSize: 22, fontWeight: "800", fontFamily: fonts.title },
  summary: { color: p.text, fontSize: 14, fontWeight: "700" },
  actions: { gap: 8 },
  primary: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 48, borderRadius: 14, backgroundColor: p.cta, paddingHorizontal: 16 },
  primaryText: { color: p.ctaText, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  secondary: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 48, borderRadius: 14, borderWidth: 1, borderColor: p.accent, paddingHorizontal: 16 },
  secondaryText: { color: p.accent, fontSize: 16, fontWeight: "700" },
  warning: { color: p.error, fontSize: 14, lineHeight: 19 },
  verseRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: p.card, borderRadius: 12, borderWidth: 1, borderColor: p.line, paddingHorizontal: 12, paddingVertical: 10 },
  verseRef: { color: p.text, fontSize: 14, fontWeight: "700" },
  badge: { color: p.textMuted, fontSize: 12, fontWeight: "700" },
  badgeDue: { color: p.accent },
  badgeOff: { color: p.textMuted, fontSize: 12, opacity: 0.7 }
});
