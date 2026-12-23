import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { getLevelProgress } from "../../../src/domain/gamification";
import { AuthEntry } from "../../components/AuthEntry";
import { LumiCharacter } from "../../components/LumiCharacter";
import { ProfilePhotoEditor } from "../../components/ProfilePhotoEditor";
import { StreakCalendar } from "../../components/StreakCalendar";
import { Icon, type IconName } from "../../components/navigation/Icons";
import { BottomSheet, makeProfileStyles } from "../../components/profile/SettingsParts";
import { skinById } from "../../domain/lumiWallet";
import { useLightStatusBar } from "../../hooks/useLightStatusBar";
import { useLumiWallet } from "../../hooks/useLumiWallet";
import { useMobileAuth } from "../../providers/MobileAuthProvider";
import { useMobileLumi } from "../../providers/MobileLumiProvider";
import { useMobileProgress } from "../../providers/MobileProgressProvider";
import { usePalette, useThemedStyles } from "../../providers/ThemeProvider";
import { useTour } from "../../providers/TourProvider";
import { tintFor } from "../../theme/tokens";

/** Perfil: quem é o aluno e como ele está indo. As preferências ficam na engrenagem (/settings). */
export default function ProfileScreen() {
  const trail = usePalette();
  const styles = useThemedStyles(makeProfileStyles);
  useLightStatusBar();
  const router = useRouter();
  const params = useLocalSearchParams<{ login?: string; tour?: string }>();
  const insets = useSafeAreaInsets();
  const auth = useMobileAuth();
  const { progress } = useMobileProgress();
  const lumiAccount = useMobileLumi();
  const wallet = useLumiWallet();
  const tour = useTour();
  const [sheet, setSheet] = useState<"photo" | "login">();

  // Pedidos vindos de outras telas: abrir o login ou rever o tutorial.
  useEffect(() => {
    if (params.login) { setSheet("login"); router.setParams({ login: undefined }); }
    if (params.tour) { router.setParams({ tour: undefined }); tour.start(); }
  }, [params.login, params.tour]); // eslint-disable-line react-hooks/exhaustive-deps
  // Entrou na conta: fecha a folha de login.
  useEffect(() => { if (auth.session) setSheet((current) => (current === "login" ? undefined : current)); }, [auth.session]);

  const level = getLevelProgress(progress.xp);
  const displayName = auth.session?.user.user_metadata?.display_name ?? progress.profile.name ?? "Estudante";
  const handle = auth.session ? (auth.session.user.user_metadata?.username ? `@${auth.session.user.user_metadata.username}` : auth.session.user.email) : "Visitante · progresso neste aparelho";
  const accuracy = progress.attempts.length ? Math.round(progress.attempts.filter((item) => item.correct).length / progress.attempts.length * 100) : undefined;

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 8 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Text style={styles.screenTitle}>Perfil</Text>
          <Pressable accessibilityRole="button" accessibilityLabel="Configurações" onPress={() => router.push("/settings")} hitSlop={6} style={({ pressed }) => [styles.gear, pressed && styles.pressed]}>
            <Icon name="settings" size={22} color={trail.text} />
          </Pressable>
        </View>

        {/* Identidade */}
        <View style={styles.identity}>
          <Pressable accessibilityRole="button" accessibilityLabel={auth.session ? "Trocar foto de perfil" : "Foto de perfil disponível com conta"} onPress={() => setSheet(auth.session ? "photo" : "login")} style={styles.avatar}>
            {lumiAccount.profilePhotoUrl ? <Image source={{ uri: lumiAccount.profilePhotoUrl }} style={styles.avatarImage} /> : <Text style={styles.avatarInitial}>{displayName.slice(0, 1).toUpperCase()}</Text>}
            <View style={styles.avatarEdit}><Icon name="edit" size={12} color={trail.onAccent} strokeWidth={2.6} /></View>
          </Pressable>
          <View style={styles.flex}>
            <Text style={styles.name} numberOfLines={1}>{displayName}</Text>
            <Text style={styles.handle} numberOfLines={2}>{handle}</Text>
            <View style={styles.levelRow}>
              <Text style={styles.levelBadge}>Nível {level.level}</Text>
              <View style={styles.levelTrack}><View style={[styles.levelFill, { width: `${Math.round(Math.min(1, level.xpIntoLevel / Math.max(1, level.xpNeeded)) * 100)}%` }]} /></View>
            </View>
            <Text style={styles.levelHint}>{Math.max(0, level.xpNeeded - level.xpIntoLevel)} XP para o nível {level.level + 1}</Text>
          </View>
        </View>

        {/* Números principais */}
        <View style={styles.stats}>
          <Stat icon="flame" color={trail.streak} value={String(progress.streak)} label="ofensiva" />
          <Stat icon="star" color={trail.xp} value={String(progress.xp)} label="XP total" />
          <Stat icon="book" color={trail.accent} value={String(progress.completedLessonIds.length)} label="lições" />
          <Stat icon="check" color={tintFor(trail, "#8fb8ff")} value={accuracy === undefined ? "—" : `${accuracy}%`} label="acertos" />
        </View>

        {/* Lumi */}
        <Pressable accessibilityRole="button" accessibilityLabel={`Minha Lumi: ${skinById(wallet.equippedSkinId)?.name}, ${wallet.balance} moedas. Abrir loja`} onPress={() => router.push("/lumi-store")} style={({ pressed }) => [styles.lumiCard, pressed && styles.pressed]}>
          <LumiCharacter mood="proud" motion="encouraging" skinId={wallet.equippedSkinId} style={styles.lumi} accessibilityLabel="Sua Lumi com a skin equipada" />
          <View style={styles.flex}>
            <Text style={styles.cardEyebrow}>MINHA LUMI</Text>
            <Text style={styles.cardTitle}>{skinById(wallet.equippedSkinId)?.name ?? "Lumi Original"}</Text>
            <Text style={styles.coins}>◆ {wallet.balance} moedas</Text>
          </View>
          <View style={styles.shopButton}><Icon name="shop" size={18} color={trail.ctaText} /><Text style={styles.shopText}>Loja</Text></View>
        </Pressable>

        {/* Constância */}
        <StreakCalendar showHero={false} />
        {auth.configured ? (
          <Pressable accessibilityRole="button" onPress={() => router.push("/social")} style={({ pressed }) => [styles.streakLink, pressed && styles.pressed]}>
            <Icon name="trophy" size={18} color={trail.xp} />
            <Text style={styles.streakLinkText}>Ranking e amigos</Text>
            <Icon name="chevronRight" size={16} color={trail.textMuted} />
          </Pressable>
        ) : null}
        <Pressable accessibilityRole="button" onPress={() => router.push("/streak")} style={({ pressed }) => [styles.streakLink, pressed && styles.pressed]}>
          <Icon name="flame" size={18} color={trail.streak} />
          <Text style={styles.streakLinkText}>Ofensiva, humor da Lumi e desafios</Text>
          <Icon name="chevronRight" size={16} color={trail.textMuted} />
        </Pressable>

        {!auth.session ? (
          <Pressable accessibilityRole="button" onPress={() => setSheet("login")} style={styles.loginCard}>
            <Icon name="cloud" size={26} color={trail.accent} />
            <View style={styles.flex}><Text style={styles.cardTitle}>Crie sua conta</Text><Text style={styles.cardMeta}>Guarde seu progresso e continue em outros aparelhos.</Text></View>
            <Icon name="chevronRight" size={20} color={trail.textMuted} />
          </Pressable>
        ) : null}
      </ScrollView>

      <BottomSheet visible={sheet === "photo"} title="Foto de perfil" onClose={() => setSheet(undefined)}><ProfilePhotoEditor /></BottomSheet>

      <BottomSheet visible={sheet === "login"} title="Conta online" onClose={() => setSheet(undefined)}>
        <AuthEntry showGuestAction={false} profileContext />
      </BottomSheet>
    </View>
  );
}

function Stat({ icon, color, value, label }: { icon: IconName; color: string; value: string; label: string }) {
  const styles = useThemedStyles(makeProfileStyles);
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${value} ${label}`}>
      <Icon name={icon} size={18} color={color} strokeWidth={2.6} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
