import { fonts } from "../theme/fonts";
import { useEffect, useMemo, useRef, useState } from "react";
import { PushButton } from "../components/PushButton";
import { CountUp, GrowBar } from "../components/motion";
import { NotificationPrimer } from "../components/NotificationPrimer";
import { AccessibilityInfo, Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { journeyBooks } from "../../src/content/catalog";
import { toLocalDateKey } from "../../src/domain/streak";
import { lumiAnimationAssets } from "../assets/lumiAnimationAssets";
import { lumiMoodAssets } from "../assets/lumiMoodAssets";
import { lumiStreakMood } from "../domain/lumiMood";
import { useChallenges } from "../hooks/useChallenges";
import { LessonConfetti } from "../components/LessonConfetti";
import { LumiCharacter } from "../components/LumiCharacter";
import { Icon, type IconName } from "../components/navigation/Icons";
import { bookCelebration } from "../domain/bookCompletion";
import { loadCelebratedBooks } from "../services/bookCelebrations";
import { loadCelebratedMilestones } from "../services/milestones";
import { trackEvent } from "../services/funnel";
import { pendingMilestone } from "../domain/milestones";
import { mobileActivityRoute, mobileHubRoute, resolveMobileActivity, type MobileActivityKind } from "../domain/activityCatalog";
import { useFeedbackEffects } from "../hooks/useFeedbackEffects";
import { useLightStatusBar } from "../hooks/useLightStatusBar";
import { useMobileAuth } from "../providers/MobileAuthProvider";
import { useMobileProgress } from "../providers/MobileProgressProvider";
import { usePalette, useThemedStyles } from "../providers/ThemeProvider";
import type { Palette } from "../theme/tokens";

export default function ResultScreen() {
  useLightStatusBar();
  const params = useLocalSearchParams<{ activityId: string; activityTitle?: string; kind?: MobileActivityKind; nextId?: string; journeyMode?: "canonical" | "individual"; journeyBookId?: string; correct: string; incorrect: string; total: string; xpEarned: string; first?: string; passed: string; maxCombo?: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const palette = usePalette();
  const styles = useThemedStyles(makeStyles);
  const { progress, syncNow } = useMobileProgress();
  const challenges = useChallenges();
  const auth = useMobileAuth();
  const playFeedback = useFeedbackEffects(progress.settings);
  const kind = params.kind ?? "bible";
  const correct = Number(params.correct ?? 0);
  const total = Math.max(1, Number(params.total ?? 1));
  const xp = Number(params.xpEarned ?? 0);
  const maxCombo = Number(params.maxCombo ?? 0);
  const passed = params.passed !== "false";
  const accuracy = Math.round((correct / total) * 100);
  /** Passou, mas errou bastante: comemora com moderação e oferece a revisão. */
  const shaky = passed && accuracy < 60;
  const perfect = passed && correct === total;
  const activity = resolveMobileActivity(kind, params.activityId);
  const checkpoint = Boolean(activity?.checkpoint);
  const nextId = params.nextId || params.activityId;
  const nextRoute = mobileActivityRoute(kind, nextId);
  const hasNext = passed && nextId !== params.activityId;
  const coins = passed && params.first !== "false" && xp > 0 ? (checkpoint ? 25 : 5) : 0;
  const today = progress.activity[toLocalDateKey(new Date())];
  const lessonsToday = today?.lessons ?? 0;
  const xpToday = today?.xp ?? 0;
  const dailyGoal = Math.max(1, progress.profile.dailyGoal);
  const mood = lumiStreakMood({ streak: progress.streak, lastStudyDate: progress.lastStudyDate, goalRatio: xpToday / dailyGoal });
  const questsDone = challenges.quests.filter((quest) => quest.current >= quest.target).length;
  // Visitante: o convite para criar conta vem depois das primeiras lições, não antes.
  const lessonCount = progress.completedLessonIds.length;
  const inviteAccount = passed && auth.configured && !auth.session && (lessonCount <= 3 || lessonCount % 10 === 0);
  const [still, setStill] = useState(false);
  // Se esta atividade fechou um livro ainda não comemorado, o botão principal leva à tela de felicitações.
  const [celebrated, setCelebrated] = useState<string[]>();
  useEffect(() => { void loadCelebratedBooks().then(setCelebrated); }, []);
  const celebration = useMemo(() => (kind === "bible" && passed && celebrated
    ? bookCelebration({ books: journeyBooks, activityId: params.activityId, completedLessonIds: progress.completedLessonIds, completedCheckpointIds: progress.completedCheckpointIds, celebrated })
    : undefined), [kind, passed, celebrated, params.activityId, progress.completedLessonIds, progress.completedCheckpointIds]);
  // Sem livro novo, um marco de ofensiva (7, 14, 30… dias) ainda não comemorado também vira cartão.
  const [celebratedMilestones, setCelebratedMilestones] = useState<number[]>();
  useEffect(() => { void loadCelebratedMilestones().then(setCelebratedMilestones); }, []);
  const milestone = useMemo(() => (passed && !celebration && celebratedMilestones ? pendingMilestone(progress.streak, celebratedMilestones) : undefined), [passed, celebration, celebratedMilestones, progress.streak]);
  const appear = useRef([0, 1, 2, 3].map(() => new Animated.Value(0))).current;
  const hero = useRef(new Animated.Value(0)).current;

  useEffect(() => { void AccessibilityInfo.isReduceMotionEnabled().then(setStill); }, []);
  useEffect(() => {
    if (passed) { playFeedback(checkpoint ? "checkpoint" : "complete"); void trackEvent(checkpoint ? "first_checkpoint" : "first_lesson"); }
    void syncNow();
    const reduce = Boolean(progress.settings.reduceMotionEnabled);
    Animated.spring(hero, { toValue: 1, friction: 5, useNativeDriver: true }).start();
    Animated.stagger(reduce ? 0 : 120, appear.map((value) => Animated.timing(value, { toValue: 1, duration: reduce ? 0 : 320, delay: 300, easing: Easing.out(Easing.back(1.6)), useNativeDriver: true }))).start();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const openCelebration = () => {
    if (celebration) void trackEvent("first_book_done");
    if (celebration) router.replace({ pathname: "/book-complete/[bookId]", params: { bookId: celebration.book.id } });
    else if (milestone) router.replace({ pathname: "/milestone/[days]", params: { days: String(milestone) } });
  };

  const continueActivity = () => {
    const route = nextRoute as { pathname: string; params: Record<string, string> };
    router.replace({ pathname: route.pathname as never, params: { ...route.params, ...(kind === "bible" ? { journeyMode: params.journeyMode ?? "canonical", journeyBookId: params.journeyBookId ?? "" } : {}) } });
  };

  const title = !passed ? "Quase lá!" : shaky ? "Lição feita, vamos firmar?" : perfect && !checkpoint ? "Lição perfeita!" : checkpoint ? "Checkpoint vencido!" : "Lição concluída!";
  const subtitle = !passed
    ? `Você acertou ${accuracy}%. Revise e tente de novo: falta pouco.`
    : shaky
      ? `Você acertou ${correct} de ${total}. Errar faz parte: rever agora ajuda a fixar.`
      : celebration ? `Você concluiu ${celebration.book.title}! Tem uma surpresa esperando por você.`
      : milestone ? `${milestone} dias seguidos! Tem um cartão especial esperando por você.`
      : hasNext ? "A próxima lição já está liberada. Que tal continuar?" : "Você concluiu tudo o que estava disponível aqui.";
  const stats: { icon: IconName; color: string; value: string; label: string; count?: { value: number; prefix?: string; suffix?: string } }[] = [
    { icon: "star", color: palette.xp, value: `+${xp}`, label: "XP", count: { value: xp, prefix: "+" } },
    { icon: "check", color: palette.success, value: `${accuracy}%`, label: "acertos", count: { value: accuracy, suffix: "%" } },
    { icon: "flame", color: palette.streak, value: `x${maxCombo}`, label: "combo máx." },
    { icon: "coin", color: palette.xp, value: `+${coins}`, label: "moedas" }
  ];

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 24 }]} showsVerticalScrollIndicator={false}>
        <Animated.View style={[styles.hero, { transform: [{ scale: hero.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }], opacity: hero }]}>
          {passed && !shaky ? (
            <Image source={checkpoint || perfect ? lumiAnimationAssets.trofeu : lumiAnimationAssets.pular} style={styles.heroLumi} contentFit="contain" autoplay={!still && !progress.settings.reduceMotionEnabled} accessibilityLabel="Lumi comemorando" />
          ) : (
            <LumiCharacter mood="encouragement" motion="encouraging" style={styles.heroLumi} accessibilityLabel="Lumi encorajando" />
          )}
        </Animated.View>
        <Text style={[styles.title, { color: passed && !shaky ? (palette.isDark ? palette.xp : "#8a5a00") : palette.text }]}>{title}</Text>
        <Text style={styles.lessonName}>{activity?.title ?? params.activityTitle}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        <View style={styles.stats}>
          {stats.map((stat, index) => (
            <Animated.View key={stat.label} style={[styles.stat, { opacity: appear[index], transform: [{ translateY: appear[index].interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }] }]} accessible accessibilityLabel={`${stat.value} ${stat.label}`}>
              <Icon name={stat.icon} size={20} color={stat.color} strokeWidth={2.6} />
              {stat.count ? <CountUp value={stat.count.value} prefix={stat.count.prefix} suffix={stat.count.suffix} style={styles.statValue} duration={900} /> : <Text style={styles.statValue}>{stat.value}</Text>}
              <Text style={styles.statLabel}>{stat.label}</Text>
            </Animated.View>
          ))}
        </View>

        <Pressable accessibilityRole="button" accessibilityLabel={`Ofensiva: ${mood.label}. Ver calendário`} onPress={() => router.push("/streak")} style={styles.chain}>
          <View style={styles.chainRow}>
            <Image source={lumiMoodAssets[mood.mood]} style={styles.moodLumi} contentFit="contain" accessibilityElementsHidden />
            <Icon name="flame" size={22} color={palette.streak} />
            <Text style={styles.chainTitle}>{progress.streak} {progress.streak === 1 ? "dia" : "dias"} seguidos</Text>
            <Text style={styles.chainMeta}>{lessonsToday} {lessonsToday === 1 ? "lição" : "lições"} hoje</Text>
          </View>
          <View style={styles.goalTrack}><GrowBar style={[styles.goalFill, { width: `${Math.round(Math.min(1, xpToday / dailyGoal) * 100)}%` }]} /></View>
          <Text style={styles.chainHint}>{xpToday >= dailyGoal ? "Meta do dia batida! Cada lição a mais fortalece sua sequência." : `Faltam ${dailyGoal - xpToday} XP para a meta de hoje.`}</Text>
          <View style={styles.questRow}><Icon name="target" size={16} color={palette.accent} /><Text style={styles.chainQuests}>Missões de hoje: {questsDone}/3{challenges.pending ? ` · ${challenges.pending} recompensa${challenges.pending > 1 ? "s" : ""} para receber` : ""}</Text></View>
        </Pressable>

        {inviteAccount ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Criar conta para guardar o progresso" onPress={() => router.push({ pathname: "/(tabs)/profile", params: { login: "1" } })} style={styles.saveCard}>
            <Icon name="cloud" size={26} color={palette.accent} />
            <View style={styles.flex}><Text style={styles.saveTitle}>Guarde o que você já fez</Text><Text style={styles.saveNote}>Crie sua conta grátis para não perder seu progresso se trocar de aparelho.</Text></View>
            <Icon name="chevronRight" size={20} color={palette.textMuted} />
          </Pressable>
        ) : null}
      </ScrollView>

      <View style={[styles.actions, { paddingBottom: Math.max(insets.bottom, 12) + 4 }]}>
        <PushButton accessibilityRole="button" onPress={celebration || milestone ? openCelebration : continueActivity} style={({ pressed }) => [styles.primary, pressed && styles.primaryPressed]}>
          <Icon name={celebration || milestone ? "trophy" : "play"} size={18} color={palette.ctaText} />
          <Text style={styles.primaryText}>{celebration ? "Ver minha conquista" : milestone ? "Ver meu marco" : hasNext ? "Próxima lição" : passed ? "Revisar de novo" : "Tentar novamente"}</Text>
        </PushButton>
        {shaky && !celebration && !milestone ? (
          <Pressable accessibilityRole="button" onPress={() => router.replace("/review")} style={styles.secondary}>
            <Text style={styles.secondaryText}>Revisar meus erros</Text>
          </Pressable>
        ) : null}
        <Pressable accessibilityRole="button" onPress={() => router.dismissTo(kind === "bible" ? "/(tabs)" : mobileHubRoute(kind))} style={styles.secondary}>
          <Text style={styles.secondaryText}>Voltar à trilha</Text>
        </Pressable>
      </View>
      <LessonConfetti active={passed && !shaky} />
      {passed ? <NotificationPrimer /> : null}
    </View>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  root: { flex: 1, backgroundColor: p.ground },
  content: { paddingHorizontal: 20, paddingTop: 16, alignItems: "center", gap: 10 },
  hero: { width: 200, height: 200, alignItems: "center", justifyContent: "center" },
  heroLumi: { width: 200, height: 200 },
  moodLumi: { width: 46, height: 46, marginRight: -4 },
  chainQuests: { color: p.text, fontSize: 14, fontWeight: "700", flexShrink: 1 },
  questRow: { flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4 },
  saveCard: { flexDirection: "row", alignItems: "center", gap: 12, alignSelf: "stretch", padding: 14, borderRadius: 18, backgroundColor: p.activeTabBg, borderWidth: 1, borderColor: p.accent },
  saveTitle: { color: p.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  saveNote: { color: p.textMuted, fontSize: 14, lineHeight: 19 },
  flex: { flex: 1 },
  title: { fontSize: 28, fontWeight: "800", fontFamily: fonts.title, textAlign: "center" },
  lessonName: { color: p.text, fontSize: 16, fontWeight: "700", textAlign: "center" },
  subtitle: { color: p.textMuted, fontSize: 16, lineHeight: 21, textAlign: "center", marginBottom: 6 },
  stats: { flexDirection: "row", gap: 8, alignSelf: "stretch" },
  stat: { flex: 1, alignItems: "center", gap: 2, paddingVertical: 14, borderRadius: 18, backgroundColor: p.card, borderWidth: 2, borderColor: p.line, borderBottomWidth: 5 },
  statValue: { color: p.text, fontSize: 18, fontWeight: "800", fontFamily: fonts.title },
  statLabel: { color: p.textMuted, fontSize: 12, fontWeight: "600" },
  chain: { alignSelf: "stretch", gap: 8, padding: 16, marginTop: 6, borderRadius: 18, backgroundColor: p.card, borderWidth: 1, borderColor: p.line },
  chainRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  chainTitle: { flex: 1, color: p.text, fontSize: 16, fontWeight: "800", fontFamily: fonts.title },
  chainMeta: { color: p.textMuted, fontSize: 14, fontWeight: "700" },
  goalTrack: { height: 10, borderRadius: 5, backgroundColor: p.divider, overflow: "hidden" },
  goalFill: { height: "100%", borderRadius: 5, backgroundColor: p.xp },
  chainHint: { color: p.textMuted, fontSize: 12, fontWeight: "600" },
  actions: { gap: 6, paddingHorizontal: 18, paddingTop: 12, borderTopWidth: 1, borderTopColor: p.divider },
  primary: { flexDirection: "row", gap: 8, minHeight: 58, borderRadius: 16, alignItems: "center", justifyContent: "center", backgroundColor: p.cta, borderBottomWidth: 5, borderBottomColor: p.ctaShadow },
  primaryPressed: { borderBottomWidth: 2, marginTop: 3 },
  primaryText: { color: p.ctaText, fontSize: 18, fontWeight: "800", fontFamily: fonts.title },
  secondary: { minHeight: 48, alignItems: "center", justifyContent: "center" },
  secondaryText: { color: p.accent, fontSize: 16, fontWeight: "700" }
});
