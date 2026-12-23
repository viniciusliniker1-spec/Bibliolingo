import { useState } from "react";
import Constants from "expo-constants";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DAILY_GOALS, KNOWLEDGE_LEVELS, STUDY_GOALS } from "../../src/config/profile";
import { StreakChallengeCard } from "../components/challenges/ChallengeCards";
import { Icon } from "../components/navigation/Icons";
import { BottomSheet, Choice, Field, makeProfileStyles, Row, Section, SwitchRow } from "../components/profile/SettingsParts";
import { isFormationCode, isFormationUnlocked } from "../domain/accessCodes";
import { useChallenges } from "../hooks/useChallenges";
import { useLightStatusBar } from "../hooks/useLightStatusBar";
import { useMobileAuth } from "../providers/MobileAuthProvider";
import { useMobileProgress } from "../providers/MobileProgressProvider";
import { usePalette, useThemedStyles } from "../providers/ThemeProvider";
import { exportMobileBackup, importMobileBackup } from "../services/mobileBackup";

type SheetId = "goals" | "account" | "backup" | "access";
const version = Constants.nativeAppVersion ?? Constants.expoConfig?.version ?? "?";

/** Configurações: estudo, experiência, conta e dados (aberta pela engrenagem do Perfil). */
export default function SettingsScreen() {
  const trail = usePalette();
  const styles = useThemedStyles(makeProfileStyles);
  useLightStatusBar();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const auth = useMobileAuth();
  const api = useMobileProgress();
  const { progress } = api;
  const [sheet, setSheet] = useState<SheetId>();
  const challenges = useChallenges();
  const [accessCode, setAccessCode] = useState("");
  const [accessError, setAccessError] = useState("");
  const [notice, setNotice] = useState("");
  const [accountName, setAccountName] = useState(auth.session?.user.user_metadata?.display_name ?? progress.profile.name ?? "");
  const [username, setUsername] = useState(auth.session?.user.user_metadata?.username ?? "");
  const [newPassword, setNewPassword] = useState("");

  const goalLabel = STUDY_GOALS.find((item) => item.id === progress.profile.goal)?.label;
  const dailyLabel = DAILY_GOALS.find((item) => item.xp === progress.profile.dailyGoal);
  const say = (message: string) => { setNotice(message); setTimeout(() => setNotice(""), 2600); };

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: 12, paddingBottom: insets.bottom + 40 }]} showsVerticalScrollIndicator={false}>
        <Section title="Estudo">
          <Row icon="trail" title="Como quero estudar" value={dailyLabel ? `${dailyLabel.xp} XP por dia` : undefined} detail={goalLabel} onPress={() => setSheet("goals")} />
          <Row icon="bell" title="Lembretes" onPress={() => router.push("/notification-settings")} />
        </Section>
        <Section title="Experiência">
          <View style={styles.row}>
            <View style={styles.rowIcon}><Icon name="settings" size={18} color={trail.accent} /></View>
            <Text style={[styles.rowTitle, styles.flex]}>Aparência</Text>
            <View style={styles.segment} accessibilityRole="radiogroup" accessibilityLabel="Aparência">
              {(["system", "light", "dark"] as const).map((mode) => {
                const active = (progress.settings.themeMode ?? "system") === mode;
                return (
                  <Pressable key={mode} accessibilityRole="radio" accessibilityState={{ checked: active }} onPress={() => api.updatePreferences({}, { themeMode: mode })} style={[styles.segmentButton, active && styles.segmentActive]}>
                    <Text style={[styles.segmentText, active && styles.segmentTextActive]}>{mode === "system" ? "Auto" : mode === "light" ? "Claro" : "Escuro"}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
          <SwitchRow icon="play" title="Sons" value={Boolean(progress.settings.soundEnabled)} onChange={(value) => api.updatePreferences({}, { soundEnabled: value })} />
          <SwitchRow icon="memory" title="Vibração" value={Boolean(progress.settings.hapticsEnabled)} onChange={(value) => api.updatePreferences({}, { hapticsEnabled: value })} />
          <SwitchRow icon="settings" title="Reduzir movimento" value={Boolean(progress.settings.reduceMotionEnabled)} onChange={(value) => api.updatePreferences({}, { reduceMotionEnabled: value })} />
          <Row icon="play" title="Rever o tutorial da Lumi" detail="Boas-vindas e os recursos da sua rota" onPress={() => router.navigate({ pathname: "/(tabs)/profile", params: { tour: "1" } })} />
          <Row icon="star" title="Modo criança" detail="Histórias da Bíblia narradas, com atividades" onPress={() => router.push("/kids/setup")} />
          {isFormationUnlocked(progress.settings)
            ? <Row icon="shield" title="Formação Pastoral" detail="Liberada por código de acesso" onPress={() => router.push("/formation")} />
            : null}
          <Row icon="lock" title="Código de acesso" detail={isFormationUnlocked(progress.settings) ? "Formação Pastoral liberada" : "Libera percursos restritos"} onPress={() => { setAccessCode(""); setAccessError(""); setSheet("access"); }} />
        </Section>

        {auth.session ? (
          <Section title="Conta">
            <Row icon="user" title="Dados da conta" detail="Nome, usuário e senha" onPress={() => setSheet("account")} />
            <Row icon="cloud" title="Sincronização" value={syncLabel(api.syncStatus)} detail={api.lastSyncedAt ? `Última: ${new Date(api.lastSyncedAt).toLocaleString("pt-BR")}` : undefined}
              onPress={async () => { const ok = await api.syncNow(); say(ok ? "Progresso salvo na conta." : "Sem conexão agora. Seu progresso continua no aparelho."); }} />
            {api.migrationRequired ? <Row icon="cloud" title="Mesclar progresso deste aparelho" onPress={() => void api.importLocalProgress()} /> : null}
            {auth.biometricAvailable ? (
              <SwitchRow icon="lock" title="Entrar com biometria" value={auth.biometricEnabled} onChange={async (value) => {
                try { if (value) await auth.enableBiometrics(); else await auth.disableBiometrics(); say(value ? "Biometria ativada." : "Biometria desativada."); }
                catch (error) { say(error instanceof Error ? error.message : "Não foi possível alterar a biometria."); }
              }} />
            ) : null}
            <Row icon="copy" title="Cópia de segurança" detail="Exportar ou restaurar arquivo" onPress={() => setSheet("backup")} />
          </Section>
        ) : (
          <Pressable accessibilityRole="button" onPress={() => router.navigate({ pathname: "/(tabs)/profile", params: { login: "1" } })} style={styles.loginCard}>
            <Icon name="cloud" size={26} color={trail.accent} />
            <View style={styles.flex}><Text style={styles.cardTitle}>Crie sua conta</Text><Text style={styles.cardMeta}>Guarde seu progresso e continue em outros aparelhos.</Text></View>
            <Icon name="chevronRight" size={20} color={trail.textMuted} />
          </Pressable>
        )}

        {!auth.session ? (
          <Section title="Dados">
            <Row icon="copy" title="Cópia de segurança" detail="Exportar ou restaurar arquivo" onPress={() => setSheet("backup")} />
          </Section>
        ) : null}

        {auth.session ? (
          <View style={styles.footer}>
            <Pressable accessibilityRole="button" onPress={() => void auth.signOut()} style={styles.signOut}><Icon name="logout" size={18} color={trail.text} /><Text style={styles.signOutText}>Sair da conta</Text></Pressable>
            <Pressable accessibilityRole="button" onPress={() => Alert.alert("Excluir conta", "Os dados online serão excluídos. O progresso deste aparelho será preservado.", [
              { text: "Cancelar", style: "cancel" },
              { text: "Excluir", style: "destructive", onPress: () => void auth.deleteAccount() }
            ])}><Text style={styles.danger}>Excluir conta</Text></Pressable>
          </View>
        ) : null}

        {/* Suporte: segurar a versão abre o diagnóstico. */}
        <Pressable accessibilityRole="button" accessibilityLabel={`Versão ${version}`} delayLongPress={1200} onLongPress={() => router.push("/diagnostics")} style={styles.version}>
          <Text style={styles.versionText}>Bibliolingo · versão {version}</Text>
        </Pressable>
      </ScrollView>

      {notice ? <View style={styles.toast} pointerEvents="none" accessibilityLiveRegion="polite"><Text style={styles.toastText}>{notice}</Text></View> : null}

      <BottomSheet visible={sheet === "goals"} title="Como você quer estudar?" onClose={() => setSheet(undefined)}>
        <Text style={styles.sheetLabel}>Meta diária</Text>
        {DAILY_GOALS.map((item) => <Choice key={item.xp} title={`${item.title} · ${item.xp} XP`} note={item.note} selected={progress.profile.dailyGoal === item.xp} onPress={() => api.updatePreferences({ dailyGoal: item.xp })} />)}
        <Text style={styles.sheetLabel}>Objetivo</Text>
        {STUDY_GOALS.map((item) => <Choice key={item.id} title={item.label} selected={progress.profile.goal === item.id} onPress={() => api.updatePreferences({ goal: item.id })} />)}
        <Text style={styles.sheetLabel}>Nível de conhecimento</Text>
        {KNOWLEDGE_LEVELS.map((item) => <Choice key={item.id} title={item.title} note={item.note} selected={progress.profile.knowledgeLevel === item.id} onPress={() => api.updatePreferences({ knowledgeLevel: item.id })} />)}
        <Text style={styles.sheetLabel}>Desafio de ofensiva</Text>
        <StreakChallengeCard challenges={challenges} compact />
      </BottomSheet>

      <BottomSheet visible={sheet === "account"} title="Dados da conta" onClose={() => setSheet(undefined)}>
        <Field label="Nome" value={accountName} onChange={setAccountName} placeholder="Seu nome" />
        <Field label="Nome de usuário" value={username} onChange={setUsername} placeholder="nome_de_usuario" autoCapitalize="none" />
        <Field label="Nova senha (opcional)" value={newPassword} onChange={setNewPassword} placeholder="••••••••" secure />
        <Pressable accessibilityRole="button" style={styles.primary} onPress={async () => {
          try {
            await auth.updateProfile({ displayName: accountName.trim() || undefined, username: username.trim() || undefined, password: newPassword || undefined });
            api.updatePreferences({ name: accountName.trim() || undefined });
            setNewPassword(""); setSheet(undefined); say("Dados da conta atualizados.");
          } catch (error) { say(error instanceof Error ? error.message : "Não foi possível atualizar a conta."); }
        }}><Text style={styles.primaryText}>Salvar</Text></Pressable>
      </BottomSheet>

      <BottomSheet visible={sheet === "access"} title="Código de acesso" onClose={() => setSheet(undefined)}>
        {isFormationUnlocked(progress.settings) ? (
          <>
            <Text style={styles.accessNote}>A Formação Pastoral Nazarena está liberada neste aparelho e aparece na aba Estudar.</Text>
            <Pressable accessibilityRole="button" style={styles.primary} onPress={() => { setSheet(undefined); router.push("/formation"); }}><Text style={styles.primaryText}>Abrir a Formação Pastoral</Text></Pressable>
            <Pressable accessibilityRole="button" style={styles.accessHide} onPress={() => { api.updatePreferences({}, { formationUnlocked: false }); setSheet(undefined); say("Formação Pastoral ocultada."); }}>
              <Text style={styles.accessHideText}>Ocultar novamente</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.accessNote}>Recebeu um código da sua turma ou igreja? Digite-o para liberar o percurso correspondente.</Text>
            <Field label="Código" value={accessCode} onChange={(value) => { setAccessCode(value); setAccessError(""); }} placeholder="•••••" secure />
            {accessError ? <Text style={styles.accessError}>{accessError}</Text> : null}
            <Pressable accessibilityRole="button" style={styles.primary} onPress={() => {
              if (!isFormationCode(accessCode)) { setAccessError("Código inválido."); return; }
              api.updatePreferences({}, { formationUnlocked: true });
              setSheet(undefined); say("Formação Pastoral liberada! Ela está na aba Estudar.");
            }}><Text style={styles.primaryText}>Liberar</Text></Pressable>
          </>
        )}
      </BottomSheet>

      <BottomSheet visible={sheet === "backup"} title="Cópia de segurança" onClose={() => setSheet(undefined)}>
        <Text style={styles.sheetText}>{auth.session ? "Seu progresso já é salvo na conta. O arquivo é só uma cópia extra." : "Sem conta, o progresso fica só neste aparelho. Exporte uma cópia para não perdê-lo."}</Text>
        <Pressable accessibilityRole="button" style={styles.primary} onPress={async () => {
          try { await exportMobileBackup(progress); say("Cópia pronta para compartilhar."); } catch (error) { say(error instanceof Error ? error.message : "Não foi possível exportar."); }
        }}><Text style={styles.primaryText}>Exportar cópia</Text></Pressable>
        <Pressable accessibilityRole="button" style={styles.secondary} onPress={async () => {
          try { const restored = await importMobileBackup(progress); if (restored) { api.replaceProgress(restored); setSheet(undefined); say("Cópia restaurada."); } }
          catch (error) { say(error instanceof Error ? error.message : "Arquivo inválido."); }
        }}><Text style={styles.secondaryText}>Restaurar de um arquivo</Text></Pressable>
      </BottomSheet>
    </View>
  );
}

function syncLabel(status: string) {
  if (status === "syncing") return "Salvando…";
  if (status === "synced") return "Em dia";
  if (status === "offline") return "Aguardando internet";
  if (status === "error") return "Tentar de novo";
  return "Só neste aparelho";
}
