import { fonts } from "../../theme/fonts";
import { brand } from "../../theme/tokens";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePalette, useThemedStyles } from "../../providers/ThemeProvider";
import type { Palette } from "../../theme/tokens";
import { Icon, type IconName } from "../navigation/Icons";

/** Peças das telas de Perfil e Configurações (linhas, seções, folhas) e seus estilos. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  const styles = useThemedStyles(makeProfileStyles);
  return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text><View style={styles.sectionBody}>{children}</View></View>;
}

export function Row({ icon, title, value, detail, onPress }: { icon: IconName; title: string; value?: string; detail?: string; onPress: () => void }) {
  const trail = usePalette();
  const styles = useThemedStyles(makeProfileStyles);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={[title, value, detail].filter(Boolean).join(". ")} onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      <View style={styles.rowIcon}><Icon name={icon} size={18} color={trail.accent} /></View>
      <View style={styles.flex}><Text style={styles.rowTitle}>{title}</Text>{detail ? <Text style={styles.rowDetail} numberOfLines={2}>{detail}</Text> : null}</View>
      {value ? <Text style={styles.rowValue}>{value}</Text> : null}
      <Icon name="chevronRight" size={18} color={trail.textMuted} />
    </Pressable>
  );
}

export function SwitchRow({ icon, title, value, onChange }: { icon: IconName; title: string; value: boolean; onChange: (value: boolean) => void }) {
  const trail = usePalette();
  const styles = useThemedStyles(makeProfileStyles);
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}><Icon name={icon} size={18} color={trail.accent} /></View>
      <Text style={[styles.rowTitle, styles.flex]}>{title}</Text>
      <Switch accessibilityLabel={title} value={value} onValueChange={onChange} trackColor={{ true: trail.cta, false: trail.line }} thumbColor={brand.white} />
    </View>
  );
}

export function Choice({ title, note, selected, onPress }: { title: string; note?: string; selected: boolean; onPress: () => void }) {
  const styles = useThemedStyles(makeProfileStyles);
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected }} onPress={onPress} style={[styles.choice, selected && styles.choiceSelected]}>
      <View style={styles.flex}><Text style={styles.choiceTitle}>{title}</Text>{note ? <Text style={styles.choiceNote}>{note}</Text> : null}</View>
      {selected ? <Icon name="check" size={20} color={brand.tealDark} strokeWidth={3} /> : null}
    </Pressable>
  );
}

export function Field({ label, value, onChange, placeholder, secure, autoCapitalize }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; secure?: boolean; autoCapitalize?: "none" }) {
  const styles = useThemedStyles(makeProfileStyles);
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput accessibilityLabel={label} value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor="#8a97a6" secureTextEntry={secure} autoCapitalize={autoCapitalize} style={styles.input} />
    </View>
  );
}

export function BottomSheet({ visible, title, onClose, children }: { visible: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const styles = useThemedStyles(makeProfileStyles);
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar" style={styles.backdrop} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <View style={styles.handleBar} />
          <View style={styles.sheetHeader}><Text style={styles.sheetTitle}>{title}</Text><Pressable accessibilityRole="button" accessibilityLabel="Fechar" onPress={onClose} hitSlop={10}><Icon name="close" size={22} color={brand.slateSoft} /></Pressable></View>
          <ScrollView contentContainerStyle={styles.sheetBody} keyboardShouldPersistTaps="handled">{children}</ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export const makeProfileStyles = (trail: Palette) => StyleSheet.create({
  streakLink: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: -6, padding: 14, borderRadius: 18, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  streakLinkText: { flex: 1, color: trail.text, fontSize: 16, fontWeight: "700" },
  accessNote: { color: trail.textMuted, fontSize: 14, lineHeight: 20 },
  accessError: { color: trail.error, fontSize: 14, fontWeight: "700" },
  accessHide: { minHeight: 46, alignItems: "center", justifyContent: "center" },
  accessHideText: { color: trail.error, fontSize: 16, fontWeight: "700" },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  screenTitle: { color: trail.text, fontSize: 28, fontWeight: "800", fontFamily: fonts.title },
  gear: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  version: { alignItems: "center", minHeight: 44, justifyContent: "center" },
  versionText: { color: trail.textMuted, fontSize: 12 },
  root: { flex: 1, backgroundColor: trail.ground },
  content: { paddingHorizontal: 16, paddingBottom: 40, gap: 14 },
  flex: { flex: 1 },
  pressed: { opacity: 0.85 },
  identity: { flexDirection: "row", alignItems: "center", gap: 16, paddingVertical: 8 },
  avatar: { width: 84, height: 84, borderRadius: 42, alignItems: "center", justifyContent: "center", backgroundColor: trail.activeTabBg, borderWidth: 3, borderColor: trail.accent },
  avatarImage: { width: "100%", height: "100%", borderRadius: 42 },
  avatarInitial: { color: trail.text, fontSize: 34, fontWeight: "800" },
  avatarEdit: { position: "absolute", right: -2, bottom: -2, width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: trail.accent, borderWidth: 2, borderColor: trail.ground },
  name: { color: trail.text, fontSize: 22, fontWeight: "800", fontFamily: fonts.title },
  handle: { color: trail.textMuted, fontSize: 14, fontWeight: "600", marginTop: 2 },
  levelRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10 },
  levelBadge: { color: trail.ctaText, backgroundColor: trail.xp, fontSize: 11, fontWeight: "800", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, overflow: "hidden" },
  levelTrack: { flex: 1, height: 8, borderRadius: 4, backgroundColor: trail.card, overflow: "hidden" },
  levelFill: { height: "100%", borderRadius: 4, backgroundColor: trail.xp },
  levelHint: { color: trail.textMuted, fontSize: 12, fontWeight: "600", marginTop: 4 },
  stats: { flexDirection: "row", gap: 8 },
  stat: { flex: 1, alignItems: "center", gap: 2, paddingVertical: 12, borderRadius: 16, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  statValue: { color: trail.text, fontSize: 18, fontWeight: "800", fontFamily: fonts.title },
  statLabel: { color: trail.textMuted, fontSize: 12, fontWeight: "600", textAlign: "center" },
  lumiCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12, borderRadius: 20, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  lumi: { width: 72, height: 72 },
  cardEyebrow: { color: trail.accent, fontSize: 12, fontWeight: "700", letterSpacing: 1.2 },
  cardTitle: { color: trail.text, fontSize: 18, fontWeight: "800", fontFamily: fonts.title },
  cardMeta: { color: trail.textMuted, fontSize: 12, fontWeight: "600" },
  coins: { color: trail.xp, fontSize: 14, fontWeight: "700", marginTop: 2 },
  shopButton: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 40, paddingHorizontal: 12, borderRadius: 12, backgroundColor: trail.cta },
  shopText: { color: trail.ctaText, fontWeight: "700" },
  card: { gap: 10, padding: 16, borderRadius: 20, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line },
  cardHeader: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between" },
  heatmap: { flexDirection: "row", flexWrap: "wrap", gap: 6 },
  heatCell: { width: "12.2%", aspectRatio: 1, borderRadius: 6, backgroundColor: trail.heat[0] },
  heat1: { backgroundColor: trail.heat[1] },
  heat2: { backgroundColor: brand.teal },
  heat3: { backgroundColor: brand.mint },
  section: { gap: 8, marginTop: 4 },
  sectionTitle: { color: trail.textMuted, fontSize: 12, fontWeight: "700", letterSpacing: 1.2, textTransform: "uppercase" },
  sectionBody: { borderRadius: 18, backgroundColor: trail.card, borderWidth: 1, borderColor: trail.line, overflow: "hidden" },
  row: { flexDirection: "row", alignItems: "center", gap: 12, minHeight: 56, paddingHorizontal: 14, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: trail.divider },
  rowPressed: { backgroundColor: trail.activeTabBg },
  rowIcon: { width: 32, height: 32, borderRadius: 10, alignItems: "center", justifyContent: "center", backgroundColor: trail.activeTabBg },
  rowTitle: { color: trail.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  rowDetail: { color: trail.textMuted, fontSize: 12, marginTop: 1 },
  rowValue: { color: trail.textMuted, fontSize: 14, fontWeight: "600" },
  segment: { flexDirection: "row", padding: 3, borderRadius: 12, backgroundColor: trail.ground },
  segmentButton: { minHeight: 34, paddingHorizontal: 10, alignItems: "center", justifyContent: "center", borderRadius: 9 },
  segmentActive: { backgroundColor: trail.cta },
  segmentText: { color: trail.textMuted, fontSize: 12, fontWeight: "700" },
  segmentTextActive: { color: trail.ctaText },
  loginCard: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16, borderRadius: 20, backgroundColor: trail.activeTabBg, borderWidth: 1, borderColor: trail.accent },
  footer: { alignItems: "center", gap: 16, marginTop: 10 },
  signOut: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, alignSelf: "stretch", minHeight: 50, borderRadius: 16, borderWidth: 1, borderColor: trail.line },
  signOutText: { color: trail.text, fontWeight: "700" },
  danger: { color: trail.heartText, fontWeight: "700", paddingVertical: 8 },
  toast: { position: "absolute", bottom: 20, alignSelf: "center", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: trail.sheet },
  toastText: { color: brand.ink, fontWeight: "700" },
  backdrop: { flex: 1, backgroundColor: "rgba(4,12,22,0.6)" },
  sheet: { maxHeight: "88%", backgroundColor: trail.sheet, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  handleBar: { alignSelf: "center", width: 44, height: 5, borderRadius: 3, backgroundColor: "#c9d5df", marginTop: 10 },
  sheetHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 12 },
  sheetTitle: { color: brand.ink, fontSize: 22, fontWeight: "800", fontFamily: fonts.title },
  sheetBody: { padding: 20, gap: 10 },
  sheetLabel: { color: brand.slateSoft, fontSize: 12, fontWeight: "700", letterSpacing: 1, textTransform: "uppercase", marginTop: 8 },
  sheetText: { color: brand.slate, fontSize: 14, lineHeight: 20 },
  choice: { flexDirection: "row", alignItems: "center", gap: 10, minHeight: 52, padding: 12, borderRadius: 14, borderWidth: 1, borderColor: "#dde5ec", backgroundColor: brand.white },
  choiceSelected: { borderColor: brand.tealDark, backgroundColor: "#eef8f6" },
  choiceTitle: { color: brand.ink, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  choiceNote: { color: brand.slateSoft, fontSize: 12, marginTop: 2 },
  field: { gap: 6 },
  fieldLabel: { color: brand.slate, fontSize: 14, fontWeight: "700" },
  input: { minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: "#dde5ec", backgroundColor: brand.white, paddingHorizontal: 12, fontSize: 16, color: brand.ink },
  primary: { minHeight: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: trail.cta, marginTop: 6 },
  primaryText: { color: trail.ctaText, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  secondary: { minHeight: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: brand.ink },
  secondaryText: { color: brand.ink, fontSize: 16, fontWeight: "700" }
});
