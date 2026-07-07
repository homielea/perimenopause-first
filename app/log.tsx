import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Body, Caption, Card, Disclaimer, Screen } from '../src/components/ui';
import { SYMPTOMS } from '../src/domain/catalog';
import { shiftDate } from '../src/domain/cycleMath';
import { useTrackingStore } from '../src/state/trackingStore';
import { colors, radius, spacing, type } from '../src/theme';
import { Severity } from '../src/types';

// F1 — logging in under 15 seconds: tap a symptom to cycle its severity.
// Tapping, not typing.

function todayISO(): string {
  return shiftDate(new Date().toISOString().slice(0, 10), 0);
}

const SEVERITY_GLYPHS = ['', '◔', '◑', '●'] as const;
const SEVERITY_WORDS = ['not today', 'mild', 'moderate', 'strong'] as const;

export default function Log() {
  const [date, setDate] = useState(todayISO());
  const logs = useTrackingStore((s) => s.logs);
  const setSeverity = useTrackingStore((s) => s.setSeverity);
  const setPeriodDay = useTrackingStore((s) => s.setPeriodDay);

  const day = logs[date];
  const severityOf = useMemo(() => {
    const map = new Map<string, Severity>();
    for (const e of day?.symptoms ?? []) map.set(e.symptomId, e.severity);
    return map;
  }, [day]);

  const cycle = (symptomId: string) => {
    const current = severityOf.get(symptomId) ?? 0;
    setSeverity(date, symptomId, ((current + 1) % 4) as Severity);
  };

  return (
    <Screen>
      <View style={styles.dateRow}>
        <Pressable onPress={() => setDate(shiftDate(date, -1))} style={styles.dateNav}>
          <Text style={[type.title, { color: colors.apricot }]}>‹ earlier</Text>
        </Pressable>
        <Text style={[type.title, styles.date]}>
          {new Date(`${date}T12:00:00`).toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
          })}
        </Text>
        <Pressable
          onPress={() => setDate(shiftDate(date, 1))}
          style={styles.dateNav}
          disabled={date >= todayISO()}
        >
          <Text style={[type.title, { color: date >= todayISO() ? colors.border : colors.apricot }]}>
            later ›
          </Text>
        </Pressable>
      </View>
      <Caption style={styles.hint}>Tap a symptom to set how strongly it showed up. Tap again to adjust.</Caption>

      {SYMPTOMS.map((s) => {
        const sev = severityOf.get(s.id) ?? 0;
        return (
          <Pressable
            key={s.id}
            onPress={() => cycle(s.id)}
            accessibilityRole="button"
            accessibilityLabel={`${s.label}: ${SEVERITY_WORDS[sev]}`}
            style={[styles.row, sev > 0 && styles.rowActive]}
          >
            <View style={styles.rowText}>
              <Text style={[type.body, { color: colors.text }]}>{s.label}</Text>
              {s.helpText && sev === 0 && <Caption>{s.helpText}</Caption>}
            </View>
            <Text style={[type.title, { color: sev > 0 ? colors.apricot : colors.border }]}>
              {sev > 0 ? `${SEVERITY_GLYPHS[sev]} ${SEVERITY_WORDS[sev]}` : '○'}
            </Text>
          </Pressable>
        );
      })}

      <Card style={styles.periodCard}>
        <View style={styles.periodRow}>
          <View style={styles.rowText}>
            <Text style={[type.title, { color: colors.text }]}>Period day</Text>
            <Caption>Erratic is normal here — that's the point of writing it down.</Caption>
          </View>
          <Switch
            accessibilityLabel="Period day"
            value={day?.cycle?.isPeriodDay ?? false}
            onValueChange={(v) => setPeriodDay(date, v)}
            trackColor={{ true: colors.apricotDeep, false: colors.border }}
            thumbColor={day?.cycle?.isPeriodDay ? colors.apricot : colors.soft}
          />
        </View>
      </Card>

      <Body soft style={styles.saved}>
        Saved as you tap — nothing else to do.
      </Body>
      <Disclaimer />
    </Screen>
  );
}

const styles = StyleSheet.create({
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  dateNav: { paddingVertical: spacing.sm },
  date: { color: colors.text },
  hint: { marginBottom: spacing.md },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.xs,
  },
  rowActive: { borderColor: colors.apricotDeep },
  rowText: { flex: 1 },
  periodCard: { marginTop: spacing.md },
  periodRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  saved: { textAlign: 'center', marginTop: spacing.sm },
});
