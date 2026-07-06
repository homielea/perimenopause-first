import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, type } from '../theme';
import { PatternLikelihood } from '../types';
import { DISCLAIMER } from '../state/trackingStore';

export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Display({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[type.display, styles.display, style]}>{children}</Text>;
}

export function Body({ children, soft, style }: { children: React.ReactNode; soft?: boolean; style?: TextStyle }) {
  return (
    <Text style={[type.body, { color: soft ? colors.soft : colors.text }, style]}>{children}</Text>
  );
}

export function Caption({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[type.caption, { color: colors.soft }, style]}>{children}</Text>;
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  kind = 'primary',
  disabled,
}: {
  label: string;
  onPress: () => void;
  kind?: 'primary' | 'quiet';
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        kind === 'primary' ? styles.buttonPrimary : styles.buttonQuiet,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={[type.title, { color: kind === 'primary' ? colors.bg : colors.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Calm likelihood pill — labeled words, never a percentage. */
export function LikelihoodPill({ likelihood }: { likelihood: PatternLikelihood }) {
  const label =
    likelihood === 'insufficient-data'
      ? 'still gathering'
      : `${likelihood} consistency with a peri pattern`;
  const bg =
    likelihood === 'high'
      ? colors.pillHigh
      : likelihood === 'moderate'
        ? colors.pillMid
        : colors.pillLow;
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      <Text style={[type.caption, styles.pillText]}>{label}</Text>
    </View>
  );
}

export function Disclaimer() {
  return (
    <View style={styles.disclaimer}>
      <Text style={[type.caption, { color: colors.soft }]}>{DISCLAIMER}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { flex: 1 },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    maxWidth: 560,
    width: '100%',
    alignSelf: 'center',
  },
  display: { color: colors.text, marginBottom: spacing.sm },
  card: {
    backgroundColor: colors.panel,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  button: {
    borderRadius: radius.md,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  buttonPrimary: { backgroundColor: colors.apricot },
  buttonQuiet: { borderWidth: 1, borderColor: colors.border, backgroundColor: colors.panel },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.85 },
  pill: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    paddingVertical: 7,
    paddingHorizontal: 14,
    marginBottom: spacing.md,
  },
  pillText: { color: colors.text, letterSpacing: 0.5 },
  disclaimer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    marginTop: spacing.md,
  },
});
