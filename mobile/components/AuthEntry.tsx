import { fonts } from "../theme/fonts";
import { useState, type ComponentProps } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useMobileAuth } from "../providers/MobileAuthProvider";
import { legacyColors, radius, spacing, type Palette } from "../theme/tokens";
import { usePalette, useThemedStyles } from "../providers/ThemeProvider";
import { PrimaryButton } from "./PrimaryButton";
import { Screen } from "./Screen";
import { mobileFeedbackAssets } from "../assets/feedbackAssets";

type Mode = "login" | "signup" | "recovery";
interface AuthEntryProps { showGuestAction?: boolean; profileContext?: boolean; onBack?: () => void; }

export function AuthEntry({ showGuestAction = true, profileContext = false, onBack }: AuthEntryProps) {
  const styles = useThemedStyles(makeStyles);
  const auth = useMobileAuth();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");

  if (auth.biometricLocked) {
    return (
      <Screen contentStyle={styles.screen}>
        <View style={styles.brand}>
          <View style={styles.biometricMark}><Text style={styles.biometricIcon}>◎</Text></View>
          <Text style={styles.eyebrow}>CONTA PROTEGIDA</Text>
          <Text style={styles.title}>Entre com sua digital</Text>
          <Text style={styles.muted}>Seu progresso continua protegido neste aparelho.</Text>
        </View>
        <PrimaryButton onPress={async () => {
          setBusy("biometric"); setNotice("");
          try {
            if (!await auth.unlockWithBiometrics()) setNotice("Biometria não confirmada. Tente novamente ou use sua senha.");
          } catch (error) { setNotice(error instanceof Error ? error.message : "Não foi possível usar a biometria."); }
          finally { setBusy(""); }
        }}>{busy === "biometric" ? "Aguarde…" : "Usar digital ou biometria"}</PrimaryButton>
        <PrimaryButton variant="secondary" onPress={() => void auth.usePasswordInstead()}>Entrar com e-mail e senha</PrimaryButton>
        {notice ? <Text accessibilityLiveRegion="polite" style={styles.notice}>{notice}</Text> : null}
      </Screen>
    );
  }

  const title = mode === "signup" ? "Criar conta" : mode === "recovery" ? "Recuperar senha" : "Entrar";
  const missingRequired = !email.trim() || (mode !== "recovery" && password.length < 6) || (mode === "signup" && !name.trim());

  const submit = async () => {
    setBusy("email"); setNotice("");
    try {
      if (mode === "recovery") {
        await auth.recover(email.trim());
        setNotice("Confira seu e-mail para recuperar a senha.");
      } else if (mode === "signup") {
        const result = await auth.signUp(email.trim(), password, name);
        setNotice(result === "confirm-email" ? "Conta criada. Confirme o e-mail para entrar." : "Conta criada.");
      } else await auth.signIn(email.trim(), password);
    } catch (error) { setNotice(error instanceof Error ? error.message : "Não foi possível concluir."); }
    finally { setBusy(""); }
  };

  const social = async (provider: "google" | "facebook") => {
    setBusy(provider); setNotice("");
    try { await auth.signInSocial(provider); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Não foi possível entrar."); }
    finally { setBusy(""); }
  };

  return (
    <Screen contentStyle={styles.screen}>
      <View style={styles.brand}>
        <Image source={mobileFeedbackAssets.welcome} style={styles.lumiWelcome} resizeMode="contain" accessibilityLabel="Lumi dando boas-vindas" />
        <Text style={styles.eyebrow}>BIBLIOLINGO</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.muted}>{profileContext ? "Entre para sincronizar seu progresso entre o celular e a Web." : "Sua jornada bíblica pode continuar em todos os seus dispositivos."}</Text>
      </View>

      {!auth.configured ? (
        <View style={styles.warning} accessibilityRole="alert">
          <Text style={styles.warningTitle}>Conta online indisponível nesta versão</Text>
          <Text style={styles.warningText}>Você pode estudar normalmente como visitante; seu progresso fica salvo neste aparelho.</Text>
        </View>
      ) : null}

      <View style={styles.card}>
        {mode === "signup" ? <Field label="Nome" value={name} onChangeText={setName} autoComplete="name" /> : null}
        <Field label="E-mail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" />
        {mode !== "recovery" ? <Field label="Senha" value={password} onChangeText={setPassword} secureTextEntry autoComplete={mode === "signup" ? "new-password" : "current-password"} /> : null}
        <PrimaryButton disabled={Boolean(busy) || !auth.configured || missingRequired} onPress={() => void submit()}>
          {busy === "email" ? "Aguarde…" : mode === "signup" ? "Criar conta" : mode === "recovery" ? "Enviar instruções" : "Entrar"}
        </PrimaryButton>
        {mode !== "recovery" && (auth.googleEnabled || auth.facebookEnabled) ? <View style={styles.divider}><View style={styles.line}/><Text style={styles.or}>OU</Text><View style={styles.line}/></View> : null}
        {mode !== "recovery" && auth.googleEnabled ? <PrimaryButton variant="secondary" disabled={Boolean(busy)} onPress={() => void social("google")}>{busy === "google" ? "Abrindo Google…" : mode === "signup" ? "Criar conta com Google" : "Continuar com Google"}</PrimaryButton> : null}
        {mode !== "recovery" && auth.facebookEnabled ? <PrimaryButton variant="secondary" disabled={Boolean(busy)} onPress={() => void social("facebook")}>{busy === "facebook" ? "Abrindo Facebook…" : mode === "signup" ? "Criar conta com Facebook" : "Continuar com Facebook"}</PrimaryButton> : null}
      </View>

      {notice ? <Text accessibilityLiveRegion="polite" style={styles.notice}>{notice}</Text> : null}
      <View style={styles.links}>
        {mode !== "login" ? <ModeButton title="Já tenho conta" onPress={() => setMode("login")} /> : null}
        {mode !== "signup" ? <ModeButton title="Criar conta" onPress={() => setMode("signup")} /> : null}
        {mode !== "recovery" ? <ModeButton title="Esqueci a senha" onPress={() => setMode("recovery")} /> : null}
      </View>
      {onBack ? <ModeButton title="Voltar" onPress={onBack} /> : null}
      {showGuestAction ? <PrimaryButton variant="secondary" onPress={() => void auth.continueAsGuest()}>Continuar como visitante</PrimaryButton> : null}
      <Text style={styles.guest}>O progresso visitante permanece salvo somente neste aparelho até você entrar.</Text>
    </Screen>
  );
}

function Field(props: ComponentProps<typeof TextInput> & { label: string }) {
  const styles = useThemedStyles(makeStyles);
  const palette = usePalette();
  const { label, ...input } = props;
  return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput {...input} style={styles.input} placeholderTextColor={palette.textMuted} accessibilityLabel={label} /></View>;
}
function ModeButton({ title, onPress }: { title: string; onPress: () => void }) {
  const styles = useThemedStyles(makeStyles);
  return <Pressable accessibilityRole="button" onPress={onPress} style={styles.link}><Text style={styles.linkText}>{title}</Text></Pressable>;
}
const makeStyles = (p: Palette) => { const colors = legacyColors(p); return StyleSheet.create({
  screen:{justifyContent:"center",minHeight:"100%"},lumiWelcome:{width:150,height:132},brand:{alignItems:"center",gap:spacing.sm},mark:{width:64,height:64,borderRadius:radius.full,backgroundColor:colors.teal,alignItems:"center",justifyContent:"center"},
  markText:{color:colors.surface,fontSize:30,fontWeight: "800"},biometricMark:{width:78,height:78,borderRadius:39,backgroundColor:p.activeTabBg,alignItems:"center",justifyContent:"center"},
  biometricIcon:{color:colors.tealDark,fontSize:48,fontWeight: "800"},eyebrow:{color:colors.tealDark,fontSize:12,fontWeight: "700",letterSpacing:1.5},
  title:{color:colors.navy,fontSize:28,fontWeight: "800", fontFamily: fonts.title,textAlign:"center"},muted:{color:colors.muted,fontSize:16,lineHeight:24,textAlign:"center"},
  card:{backgroundColor:colors.surface,borderColor:colors.border,borderWidth:1,borderRadius:radius.lg,padding:spacing.lg,gap:spacing.md},field:{gap:spacing.xs},
  label:{color:colors.navy,fontWeight: "700"},input:{minHeight:50,borderColor:colors.border,borderWidth:1,borderRadius:radius.md,paddingHorizontal:spacing.md,color:colors.navy,fontSize:16,backgroundColor:colors.surface},
  warning:{backgroundColor:"#fff3cf",borderColor:"#e6c86c",borderWidth:1,padding:spacing.md,borderRadius:radius.md,gap:spacing.xs},warningTitle:{color:"#6b5011",fontWeight: "700"},
  warningText:{color:"#6b5011",lineHeight:21},notice:{backgroundColor:p.activeTabBg,color:colors.tealDark,padding:spacing.md,borderRadius:radius.md},
  links:{flexDirection:"row",flexWrap:"wrap",justifyContent:"center",gap:spacing.sm},link:{minHeight:44,alignItems:"center",justifyContent:"center",paddingHorizontal:spacing.sm},linkText:{color:colors.tealDark,fontWeight: "700"},
  guest:{color:colors.muted,textAlign:"center",fontSize:14,lineHeight:19},divider:{flexDirection:"row",alignItems:"center",gap:spacing.sm},line:{height:1,flex:1,backgroundColor:colors.border},or:{color:colors.muted,fontSize:12,fontWeight: "700"}
}); };
