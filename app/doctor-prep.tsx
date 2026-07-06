import React, { useMemo } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { Body, Button, Caption, Card, Disclaimer, Screen } from '../src/components/ui';
import { buildDoctorPrep } from '../src/domain/doctorPrep';
import { useTrackingStore } from '../src/state/trackingStore';
import { colors, spacing, type } from '../src/theme';

// F4 — doctor-prep. Her data, her questions, her pushbacks. Shared only by
// her explicit action.

export default function DoctorPrep() {
  const logsMap = useTrackingStore((s) => s.logs);
  const prep = useMemo(() => {
    const logs = Object.values(logsMap)
      .filter((d) => d.symptoms.length > 0 || d.cycle?.isPeriodDay)
      .sort((a, b) => a.date.localeCompare(b.date));
    return buildDoctorPrep(logs, new Date().toISOString());
  }, [logsMap]);

  const shareText = () => {
    const lines = [
      'Symptom summary (self-tracked)',
      prep.patternSummary,
      '',
      ...prep.topSymptoms.map(
        (t) => `- ${t.label}: ${t.frequency}× logged, typical strength ${t.typicalSeverity}/3`
      ),
      prep.cycleStats.averageLengthDays
        ? `Cycles observed: ${prep.cycleStats.cyclesObserved}, average ${prep.cycleStats.averageLengthDays} days, spread ${prep.cycleStats.variabilityDays ?? 0} days`
        : '',
      '',
      'Questions:',
      ...prep.questionsToAsk.map((q) => `- ${q}`),
    ].filter(Boolean);
    void Share.share({ message: lines.join('\n') }).catch(() => undefined);
  };

  return (
    <Screen>
      <Text style={[type.display, styles.h]}>Walk in with the pattern in hand.</Text>
      <Body soft style={styles.lead}>{prep.patternSummary}</Body>

      {prep.topSymptoms.length > 0 && (
        <>
          <Caption style={styles.section}>what you've logged most</Caption>
          <Card>
            {prep.topSymptoms.map((t) => (
              <View key={t.label} style={styles.row}>
                <Text style={[type.body, { color: colors.text }]}>{t.label}</Text>
                <Caption>
                  {t.frequency}× · typical {t.typicalSeverity}/3
                </Caption>
              </View>
            ))}
            {prep.cycleStats.averageLengthDays !== undefined && (
              <Caption style={styles.cycleLine}>
                {prep.cycleStats.cyclesObserved} cycles observed · avg{' '}
                {prep.cycleStats.averageLengthDays} days · spread{' '}
                {prep.cycleStats.variabilityDays} days
              </Caption>
            )}
          </Card>
        </>
      )}

      <Caption style={styles.section}>questions to ask</Caption>
      {prep.questionsToAsk.map((q) => (
        <Body key={q} style={styles.item}>
          → {q}
        </Body>
      ))}

      <Caption style={styles.section}>if you get brushed off</Caption>
      {prep.thingsToPushOn.map((p) => (
        <Body key={p} soft style={styles.item}>
          · {p}
        </Body>
      ))}

      <Text style={styles.spacer} />
      <Button label="Share the summary (your call)" onPress={shareText} />
      <Disclaimer />
    </Screen>
  );
}

const styles = StyleSheet.create({
  h: { color: colors.text, marginBottom: spacing.sm },
  lead: { marginBottom: spacing.md },
  section: {
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  cycleLine: { marginTop: spacing.sm },
  item: { marginBottom: spacing.sm },
  spacer: { height: spacing.md },
});
