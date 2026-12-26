import { fonts, installFonts } from "../theme/fonts";
import { probeSetVersion } from "../services/startupProbe";
import Constants from "expo-constants";
import "react-native-gesture-handler";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { MobileAuthProvider } from "../providers/MobileAuthProvider";
import { MobileProgressProvider } from "../providers/MobileProgressProvider";
import { MobileLumiProvider } from "../providers/MobileLumiProvider";
import { DeferredMobileNotificationCoordinator } from "../components/DeferredMobileNotificationCoordinator";
import { MotionSettingsSync } from "../components/motion";
import { AppIconCoordinator } from "../components/AppIconCoordinator";
import { BibleSkinCoordinator } from "../components/BibleSkinCoordinator";
import { HeartRegenCoordinator } from "../components/HeartRegenCoordinator";
import { startSounds } from "../services/sounds";
import { AppThemeProvider, usePalette } from "../providers/ThemeProvider";

startSounds();
installFonts();
probeSetVersion(String(Constants.nativeAppVersion ?? Constants.expoConfig?.version ?? "?"));

export const unstable_settings = {
  initialRouteName: "index"
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <MobileAuthProvider>
        <MobileLumiProvider>
        <MobileProgressProvider>
          <DeferredMobileNotificationCoordinator />
          <MotionSettingsSync />
          <AppIconCoordinator />
          <BibleSkinCoordinator />
          <HeartRegenCoordinator />
          <AppThemeProvider>
          <ThemedStack />
          </AppThemeProvider>
        </MobileProgressProvider>
        </MobileLumiProvider>
      </MobileAuthProvider>
    </SafeAreaProvider>
  );
}

function ThemedStack() {
  const palette = usePalette();
  return (
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: palette.groundDeep },
              headerTintColor: palette.text,
              headerTitleStyle: { fontWeight: "700", color: palette.text },
              headerShadowVisible: false,
              animation: "slide_from_right",
              animationDuration: 220,
              contentStyle: { backgroundColor: palette.ground }
            }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false, freezeOnBlur: true }} />
            <Stack.Screen name="book/[bookId]" options={{ headerShown: false }} />
            <Stack.Screen name="lesson/[activityId]" options={{ animation: "slide_from_bottom", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="activity/[kind]/[activityId]" options={{ animation: "slide_from_bottom", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="result" options={{ animation: "fade", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="book-complete/[bookId]" options={{ animation: "fade", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="diagnostics" options={{ title: "Diagnóstico" }} />
            <Stack.Screen name="plan-card/[enrollmentId]" options={{ animation: "fade", headerShown: false }} />
            <Stack.Screen name="stickers" options={{ title: "Álbum de cartas" }} />
            <Stack.Screen name="plans" options={{ title: "Planos de leitura" }} />
            <Stack.Screen name="weekly-summary" options={{ animation: "fade", headerShown: false }} />
            <Stack.Screen name="milestone/[days]" options={{ animation: "fade", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="challenge-card/[id]" options={{ animation: "fade", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="devotional-card" options={{ animation: "fade", headerShown: false }} />
            <Stack.Screen name="notification-settings" options={{ title: "Notificações" }} />
            <Stack.Screen name="streak" options={{ title: "Ofensiva" }} />
            <Stack.Screen name="challenges" options={{ title: "Desafios" }} />
            <Stack.Screen name="social/index" options={{ title: "Ranking" }} />
            <Stack.Screen name="social/[id]" options={{ title: "Aluno" }} />
            <Stack.Screen name="social/search" options={{ title: "Buscar alunos" }} />
            <Stack.Screen name="noah" options={{ title: "Professor Noah" }} />
            <Stack.Screen name="hebrew/index" options={{ headerShown: false }} />
            <Stack.Screen name="greek/index" options={{ headerShown: false }} />
            <Stack.Screen name="hebrew/dictionary" options={{ title: "Dicionário Hebraico/Aramaico" }} />
            <Stack.Screen name="study/notebook" options={{ title: "Meu caderno" }} />
            <Stack.Screen name="study/memory" options={{ title: "Memorizar" }} />
            <Stack.Screen name="study/search" options={{ title: "Busca bíblica" }} />
            <Stack.Screen name="deepen/index" options={{ title: "Aprofundar" }} />
            <Stack.Screen name="formation/index" options={{ title: "Formação Pastoral" }} />
            <Stack.Screen name="study/maps/index" options={{ title: "Mapas bíblicos" }} />
            <Stack.Screen name="kids/index" options={{ headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="kids/story/[id]" options={{ animation: "slide_from_bottom", headerShown: false }} />
            <Stack.Screen name="reader/[lang]/index" options={{ title: "Leitor" }} />
            <Stack.Screen name="reader/[lang]/[id]" options={{ animation: "slide_from_bottom", headerShown: false, gestureEnabled: false }} />
            <Stack.Screen name="alphabet/[lang]" options={{ title: "Alfabeto" }} />
            <Stack.Screen name="kids/album" options={{ headerShown: false }} />
            <Stack.Screen name="kids/certificate" options={{ headerShown: false }} />
            <Stack.Screen name="study/context" options={{ title: "Linha do tempo" }} />
            <Stack.Screen name="settings" options={{ title: "Configurações" }} />
            <Stack.Screen name="feedback-settings" options={{ title: "Sons e feedback" }} />
            <Stack.Screen name="lumi-store" options={{ title: "Loja Lumi", presentation: "card" }} />
            <Stack.Screen name="auth/callback" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" options={{ title: "Página não encontrada" }} />
          </Stack>
  );
}
