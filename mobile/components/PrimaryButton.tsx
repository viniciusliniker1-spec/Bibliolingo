import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, type ViewStyle } from "react-native";
import { radius, spacing, type Palette } from "../theme/tokens";
import { useThemedStyles } from "../providers/ThemeProvider";
import { PushButton } from "./PushButton";

interface PrimaryButtonProps {
  children: ReactNode;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "text";
  style?: ViewStyle;
  accessibilityLabel?: string;
}

export function PrimaryButton({
  children,
  onPress,
  disabled = false,
  variant = "primary",
  style,
  accessibilityLabel
}: PrimaryButtonProps) {
  const styles = useThemedStyles(makeStyles);
  const label = (
    <Text style={[styles.label, variant === "secondary" && styles.secondaryLabel, variant === "text" && styles.textLabel, disabled && variant === "primary" && styles.disabledLabel]}>
      {children}
    </Text>
  );
  if (variant === "text") {
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} disabled={disabled} onPress={onPress}
        style={({ pressed }) => [styles.base, styles.text, pressed && { opacity: 0.6 }, style]}>
        {label}
      </Pressable>
    );
  }
  return (
    <PushButton accessibilityRole="button" accessibilityLabel={accessibilityLabel} disabled={disabled} onPress={onPress}
      style={[styles.base, styles[variant], disabled && variant === "primary" && styles.disabled, style]}>
      {label}
    </PushButton>
  );
}

const makeStyles = (p: Palette) => StyleSheet.create({
  base: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md
  },
  primary: {
    backgroundColor: p.cta,
    borderBottomColor: p.ctaShadow,
    borderBottomWidth: 4
  },
  secondary: {
    backgroundColor: p.card,
    borderColor: p.accent,
    borderWidth: 2
  },
  text: {
    backgroundColor: "transparent"
  },
  disabled: {
    backgroundColor: p.node,
    borderBottomColor: p.nodeShadow
  },
  label: {
    color: p.ctaText,
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center"
  },
  secondaryLabel: {
    color: p.accent
  },
  disabledLabel: { color: p.textMuted },
  textLabel: {
    color: p.accent
  }
});
