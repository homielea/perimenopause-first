import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import {
  Body,
  Button,
  Caption,
  Card,
  Disclaimer,
  LikelihoodPill,
  Screen,
} from '../src/components/ui';
import { evaluate } from '../src/domain/patternEngine';
import { useTrackingStore } from '../src/state/trackingStore';
import { colors, spacing, type } from '../src/theme';

// F2 ⭐ — the fog-namer result surface. Validation first, then the calm
// likelihood pill, explanation, signals, the always-open loop, and only
// track/learn/clinician next steps. Deterministic engine; education framing.

export default function Fog() {
  const logsMap = useTrackingStore((s) => s.logs);
  const result = useMemo(() => {
    const logs = Object.values(logsMap)
      .filter((d) => d.symptoms.length > 0 || d.cycle?.isPeriodDay)
      .sort((a, b) => a.date.localeCompare(b.date));
    return evaluate(logs, new Date().toISOString());
  }, [logsMap]);

  return (
    <Screen>
      <Text style={[type.display, styles.validation]}>{result.validation}</Text>
      <LikelihoodPill likelihood={result.likelihood} />
      <Body style={styles.explanation}>{result.explanation}</Body>

      {result.contributingSignals.length > 0 && (
        <>
          <Caption style={styles.section}>what's driving that read</Caption>
          {result.contributingSignals.map((s) => (
            <Card key={s.label}>
              <Text style={[type.title, styles.signalLabel]}>{s.label}</Text>
              <Body soft>{s.rationale}</Body>
            </Card>
          ))}
        </>
      )}

      <Caption style={styles.section}>also worth considering</Caption>
      <Card style={styles.alsoCard}>
        {result.alsoConsider.map((a) => (
          <Body key={a} soft style={styles.alsoItem}>
            · {a}
          </Body>
        ))}
      </Card>

      <Caption style={styles.section}>what to do with this</Caption>
      {result.nextSteps.map((n) => (
        <Body key={n} style={styles.step}>
          → {n}
        </Body>
      ))}

      <Text style={styles.spacer} />
      <Button label="Prepare for the appointment" onPress={() => router.push('/doctor-prep')} />
      <Button kind="quiet" label="Read the answers behind this" onPress={() => router.push('/library')} />
      <Disclaimer />
    </Screen>
  );
}

const styles = StyleSheet.create({
  validation: { color: colors.text, marginBottom: spacing.md },
  explanation: { marginBottom: spacing.md },
  section: {
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  signalLabel: { color: colors.apricot, marginBottom: spacing.xs },
  alsoCard: { borderColor: colors.apricotDeep },
  alsoItem: { marginBottom: spacing.sm },
  step: { marginBottom: spacing.sm },
  spacer: { height: spacing.md },
});
