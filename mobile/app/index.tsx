import { Redirect } from "expo-router";
import { ActivityIndicator } from "react-native";
import { useState } from "react";
import { AuthEntry } from "../components/AuthEntry";
import { WelcomeEntry } from "../components/WelcomeEntry";
import { Screen } from "../components/Screen";
import { useMobileAuth } from "../providers/MobileAuthProvider";
import { usePalette } from "../providers/ThemeProvider";

export default function EntryScreen() {
  const auth = useMobileAuth();
  const palette = usePalette();
  const [hasAccount, setHasAccount] = useState(false);

  if (auth.loading) {
    return (
      <Screen scroll={false} contentStyle={{ alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={palette.cta} size="large" />
      </Screen>
    );
  }

  if (auth.session || auth.guestMode) {
    return <Redirect href="/(tabs)" />;
  }

  // Primeiro a lição, depois a conta: o convite para criar conta aparece após as primeiras lições.
  if (!hasAccount && !auth.biometricLocked) return <WelcomeEntry onStart={() => void auth.continueAsGuest()} onLogin={() => setHasAccount(true)} />;

  return <AuthEntry onBack={auth.biometricLocked ? undefined : () => setHasAccount(false)} />;
}
