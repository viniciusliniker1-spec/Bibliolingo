import { fonts } from "../theme/fonts";
import { brand } from "../theme/tokens";
import { useMemo, useState } from "react";
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { lumiRewardValues } from "../../src/domain/lumi";
import { getMobileLumiSkinAsset } from "../assets/lumiSkinAssets";
import { BIBLE_SKINS, bibleSkinById } from "../domain/bibleSkins";
import { mobileFeedbackAssets } from "../assets/feedbackAssets";
import { Icon } from "../components/navigation/Icons";
import type { LumiSkinState } from "../domain/lumiWallet";
import { useLumiWallet } from "../hooks/useLumiWallet";
import { useLightStatusBar } from "../hooks/useLightStatusBar";
import type { Palette } from "../theme/tokens";
import { usePalette, useThemedStyles } from "../providers/ThemeProvider";

const rarityLabel = { common: "Comum", uncommon: "Incomum", rare: "Rara", epic: "Épica", legendary: "Lendária" } as const;
const stateBadge: Record<LumiSkinState, string> = { equipped: "Equipada", owned: "Sua", available: "", insufficient: "", locked: "Bloqueada" };

type StoreTab = "costumes" | "bible";
type CostumeFilter = "all" | "affordable" | "mine";
const FILTER_LABEL: Record<CostumeFilter, string> = { all: "Todas", affordable: "Posso comprar", mine: "Minhas" };

export default function LumiStoreScreen() {
  const trail = usePalette();
  const styles = useThemedStyles(makeStyles);
  const insets = useSafeAreaInsets();
  useLightStatusBar();
  const wallet = useLumiWallet();
  const [selectedId, setSelectedId] = useState(wallet.equippedSkinId);
  const [tab, setTab] = useState<StoreTab>("costumes");
  const [filter, setFilter] = useState<CostumeFilter>("all");
  const selected = wallet.skins.find((skin) => skin.id === selectedId) ?? wallet.skins[0];
  const art = (id: typeof selected.id) => getMobileLumiSkinAsset(id) ?? mobileFeedbackAssets.proud;
  const groups = useMemo(() => {
    const bible = (testament: "old" | "new") => wallet.skins.filter((skin) => bibleSkinById(skin.id)?.testament === testament);
    // Fantasias e skins básicas ficam juntas, da mais barata à mais cara (o preço é a única diferença entre elas).
    const costumes = wallet.skins.filter((skin) => !bibleSkinById(skin.id)).map((skin, index) => ({ skin, index }))
      .sort((x, y) => x.skin.price - y.skin.price || x.index - y.index).map(({ skin }) => skin);
    return {
      costumes,
      ownedCostumes: costumes.filter((skin) => skin.state === "owned" || skin.state === "equipped").length,
      old: bible("old"),
      new: bible("new"),
      unlocked: wallet.skins.filter((skin) => bibleSkinById(skin.id) && skin.state !== "locked").length
    };
  }, [wallet.skins]);
  const visibleCostumes = useMemo(() => groups.costumes.filter((skin) =>
    filter === "all" ? true : filter === "affordable" ? skin.state === "available" : skin.state === "owned" || skin.state === "equipped"
  ), [groups.costumes, filter]);

  const buy = () => {
    Alert.alert("Comprar skin", `Comprar ${selected.name} por ${selected.price} moedas?`, [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Comprar",
        onPress: () => {
          const result = wallet.purchase(selected.id);
          if (!result.ok) {
            const message = result.reason === "insufficient" ? `Faltam ${result.missing} moedas.`
              : result.reason === "locked" ? `${result.requirement ?? "Conclua o requisito"} para liberar esta skin.`
                : result.reason === "owned" ? "Esta skin já é sua." : "Skin indisponível.";
            Alert.alert("Não foi possível comprar", message);
            return;
          }
          Alert.alert("Skin adquirida!", `${selected.name} agora é sua. Quer equipar agora? Ela aparece no seu Perfil, como sua companheira.`, [
            { text: "Depois", style: "cancel" },
            { text: "Equipar agora", onPress: () => wallet.equip(selected.id) }
          ]);
        }
      }
    ]);
  };

  const action = (() => {
    switch (selected.state) {
      case "equipped": return { label: "Equipada", disabled: true };
      case "owned": return { label: "Equipar", disabled: false, onPress: () => wallet.equip(selected.id) };
      case "available": return { label: selected.price ? `Comprar por ${selected.price}` : "Resgatar", disabled: false, onPress: buy };
      case "insufficient": return { label: `Faltam ${selected.price - wallet.balance} moedas`, disabled: true };
      case "locked": return { label: selected.requirementLabel ?? "Requisito pendente", disabled: true };
    }
  })();

  const renderSection = (title: string, skins: typeof wallet.skins, note?: string) => skins.length ? (
    <View key={title} style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {note ? <Text style={styles.sectionNote}>{note}</Text> : null}
      <View style={styles.grid}>
        {skins.map((skin) => {
          const active = skin.id === selected.id;
          return (
            <Pressable
              key={skin.id}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${skin.name}, ${stateBadge[skin.state] || `${skin.price} moedas`}`}
              onPress={() => setSelectedId(skin.id)}
              style={[styles.card, active && styles.cardActive]}
            >
              <Image source={art(skin.id)} style={[styles.cardArt, skin.state === "locked" && styles.silhouette]} resizeMode="contain" />
              <Text style={styles.cardName} numberOfLines={2}>{skin.name}</Text>
              {stateBadge[skin.state] ? (
                <Text style={[styles.cardBadge, skin.state === "equipped" && { color: trail.accent }]}>{stateBadge[skin.state]}</Text>
              ) : (
                <Text style={[styles.cardPrice, skin.state === "insufficient" && { color: trail.textMuted }]}>◆ {skin.price}</Text>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  ) : null;

  return (
    <View style={styles.root}>
    <ScrollView style={styles.flex} contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 110 }]}>
      <View style={styles.balanceCard} accessible accessibilityLabel={`Você tem ${wallet.balance} moedas Lumi`}>
        <View style={styles.coinBadge}><Text style={styles.coinGlyph}>◆</Text></View>
        <View style={styles.flex}>
          <Text style={styles.balanceValue}>{wallet.balance}</Text>
          <Text style={styles.balanceLabel}>moedas Lumi</Text>
        </View>
      </View>
      <Text style={styles.earnHint}>
        Ganhe {lumiRewardValues.completedLesson} por lição, {lumiRewardValues.checkpoint} por checkpoint, {lumiRewardValues.eligibleAchievement} por conquista e {lumiRewardValues.completedBook} por livro concluído.
      </Text>

      <View style={styles.preview}>
        <Image source={art(selected.id)} style={[styles.previewArt, selected.state === "locked" && styles.silhouette]} resizeMode="contain" accessibilityLabel={`Prévia: ${selected.name}`} />
        <Text style={styles.previewName}>{selected.name}</Text>
        <Text style={styles.previewMeta}>{bibleSkinById(selected.id) ? `${rarityLabel[selected.rarity]} · ` : ""}{selected.free ? "Liberada ao concluir o livro" : selected.price ? `◆ ${selected.price} moedas` : "Grátis"}</Text>
        <Text style={styles.previewDescription}>{selected.description}</Text>
      </View>

      <View style={styles.tabs} accessibilityRole="tablist">
        {([["costumes", "Fantasias"], ["bible", "Bíblia"]] as const).map(([id, label]) => (
          <Pressable key={id} accessibilityRole="tab" accessibilityState={{ selected: tab === id }} onPress={() => setTab(id)} style={[styles.tab, tab === id && styles.tabActive]}>
            <Text style={[styles.tabText, tab === id && styles.tabTextActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {tab === "costumes" ? (
        <>
          <Text style={styles.sectionNote}>
            Fantasias para a sua companheira, da mais simples à mais especial. Compre com as moedas Lumi que você ganha estudando. {groups.ownedCostumes} de {groups.costumes.length} na sua coleção.
          </Text>
          <View style={styles.filters}>
            {(Object.keys(FILTER_LABEL) as CostumeFilter[]).map((id) => (
              <Pressable key={id} accessibilityRole="button" accessibilityState={{ selected: filter === id }} onPress={() => setFilter(id)} style={[styles.chip, filter === id && styles.chipActive]}>
                <Text style={[styles.chipText, filter === id && styles.chipTextActive]}>{FILTER_LABEL[id]}</Text>
              </Pressable>
            ))}
          </View>
          {visibleCostumes.length ? renderSection("Fantasias", visibleCostumes) : (
            <Text style={styles.emptyNote}>{filter === "affordable" ? "Nenhuma fantasia ao seu alcance agora. Continue estudando para juntar mais moedas." : "Você ainda não tem fantasias. Escolha uma na lista completa."}</Text>
          )}
        </>
      ) : (
        <>
          {renderSection("Antigo Testamento", groups.old, `Cada livro concluído libera a sua skin, sem custo. ${groups.unlocked} de ${BIBLE_SKINS.length} liberadas.`)}
          {renderSection("Novo Testamento", groups.new)}
        </>
      )}
    </ScrollView>
    <View style={[styles.bar, { paddingBottom: insets.bottom + 10 }]}>
      <Image source={art(selected.id)} style={[styles.barArt, selected.state === "locked" && styles.silhouette]} resizeMode="contain" />
      <View style={styles.flex}>
        <Text style={styles.barName} numberOfLines={1}>{selected.name}</Text>
        <Text style={styles.barMeta} numberOfLines={1}>
          {selected.state === "equipped" ? "Equipada agora" : selected.state === "owned" ? "Na sua coleção" : selected.free ? "Liberada ao concluir o livro" : selected.price ? `◆ ${selected.price} moedas` : "Grátis"}
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: action.disabled }}
        disabled={action.disabled}
        onPress={action.onPress}
        style={({ pressed }) => [styles.barAction, action.disabled && styles.actionDisabled, pressed && styles.barActionPressed]}
      >
        {selected.state === "locked" ? <Icon name="lock" size={16} color={trail.textMuted} /> : null}
        <Text style={[styles.actionText, action.disabled && styles.actionTextDisabled]} numberOfLines={2}>{action.label}</Text>
      </Pressable>
    </View>
    </View>
  );
}

const makeStyles = (trail: Palette) => StyleSheet.create({
  root: { flex: 1, backgroundColor: trail.ground },
  content: { padding: 16, gap: 14 },
  flex: { flex: 1 },
  balanceCard: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: 20, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  coinBadge: { width: 52, height: 52, borderRadius: 26, alignItems: "center", justifyContent: "center", backgroundColor: trail.goldSoft, borderWidth: 2, borderColor: trail.xp },
  coinGlyph: { color: trail.xp, fontSize: 24 },
  balanceValue: { color: trail.text, fontSize: 28, fontWeight: "800", fontFamily: fonts.title },
  balanceLabel: { color: trail.textMuted, fontSize: 14, fontWeight: "700" },
  earnHint: { color: trail.textMuted, fontSize: 14, lineHeight: 19 },
  preview: { alignItems: "center", gap: 6, padding: 18, borderRadius: 24, backgroundColor: trail.sheet },
  previewArt: { width: 180, height: 180 },
  silhouette: { tintColor: "#3a4d63", opacity: 0.55 },
  previewName: { color: brand.ink, fontSize: 22, fontWeight: "800", marginTop: 4 },
  previewMeta: { color: brand.goldDark, fontSize: 13, fontWeight: "800" },
  previewDescription: { color: brand.slate, fontSize: 14, lineHeight: 20, textAlign: "center" },
  action: { alignSelf: "stretch", marginTop: 8, minHeight: 52, borderRadius: 16, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: trail.cta, borderBottomWidth: 5, borderBottomColor: trail.ctaShadow },
  actionDisabled: { backgroundColor: "#dfe7ee", borderBottomColor: "#c9d5df" },
  actionPressed: { borderBottomWidth: 2, marginTop: 11 },
  actionText: { color: trail.ctaText, fontSize: 16, fontWeight: "700" },
  actionTextDisabled: { color: "#4f6378" },
  section: { gap: 8 },
  sectionNote: { color: trail.textMuted, fontSize: 14, lineHeight: 19 },
  sectionTitle: { color: trail.text, fontSize: 18, fontWeight: "800", fontFamily: fonts.title, marginTop: 6 },
  tabs: { flexDirection: "row", padding: 4, borderRadius: 16, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  tab: { flex: 1, minHeight: 44, alignItems: "center", justifyContent: "center", borderRadius: 12 },
  tabActive: { backgroundColor: trail.cta },
  tabText: { color: trail.textMuted, fontSize: 16, fontWeight: "700" },
  tabTextActive: { color: trail.ctaText },
  filters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { minHeight: 40, paddingHorizontal: 14, alignItems: "center", justifyContent: "center", borderRadius: 20, borderWidth: 1.5, borderColor: trail.line, backgroundColor: trail.card },
  chipActive: { borderColor: trail.accent, backgroundColor: trail.goldSoft },
  chipText: { color: trail.textMuted, fontSize: 14, fontWeight: "700" },
  chipTextActive: { color: trail.text },
  emptyNote: { color: trail.textMuted, fontSize: 14, lineHeight: 20, textAlign: "center", paddingVertical: 24 },
  bar: { position: "absolute", left: 0, right: 0, bottom: 0, flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingTop: 10, backgroundColor: trail.card, borderTopWidth: 1, borderTopColor: trail.line },
  barArt: { width: 48, height: 48 },
  barName: { color: trail.text, fontSize: 16, fontWeight: "700" },
  barMeta: { color: trail.textMuted, fontSize: 12, fontWeight: "700" },
  barAction: { minHeight: 48, maxWidth: 170, paddingHorizontal: 16, borderRadius: 14, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, backgroundColor: trail.cta, borderBottomWidth: 4, borderBottomColor: trail.ctaShadow },
  barActionPressed: { borderBottomWidth: 1, marginTop: 3 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  card: { width: "31%", alignItems: "center", gap: 4, paddingVertical: 10, paddingHorizontal: 6, borderRadius: 16, backgroundColor: trail.card, borderWidth: 2, borderColor: trail.line },
  cardActive: { borderColor: trail.accent },
  cardArt: { width: 72, height: 72 },
  cardName: { color: trail.text, fontSize: 12, fontWeight: "700" },
  cardBadge: { color: trail.textMuted, fontSize: 11, fontWeight: "800" },
  cardPrice: { color: trail.xp, fontSize: 12, fontWeight: "700" }
});
