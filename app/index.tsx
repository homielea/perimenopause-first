import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Body, Button, Caption, Card, Disclaimer, Screen } from '../src/components/ui';
import { useTrackingStore } from '../src/state/trackingStore';
import { colors, spacing, type } from '../src/theme';

const FOG_THRESHOLD = 14;

export default function Home() {
  const hydrated = useTrackingStore((s) => s.hydrated);
  const logsMap = useTrackingStore((s) => s.logs);

  if (!hydrated) return <Screen>{null}</Screen>;

  const loggedDays = Object.values(logsMap).filter(
    (d) => d.symptoms.length > 0 || d.cycle?.isPeriodDay
  ).length;
  const enough = loggedDays >= FOG_THRESHOLD;

  return (
    <Screen>
      <Text style={styles.eyebrow}>perimenopause-first</Text>
      <Text style={[type.display, styles.title]}>
        You're not too young.{'\n'}You're not imagining it.
      </Text>
      <Body soft style={styles.lead}>
        Track the scattered stuff — the 3am wakes, the fog, the fuse — and let the
        pattern speak before anyone hands you a label. Everything stays on this phone.
      </Body>

      <Button label="Log today" onPress={() => router.push('/log')} />

      <Card>
        <Text style={[type.title, styles.cardTitle]}>
          {enough
            ? 'See what your pattern is telling us'
            : `The pattern needs ${FOG_THRESHOLD - loggedDays} more logged ${FOG_THRESHOLD - loggedDays === 1 ? 'day' : 'days'}`}
        </Text>
        <Caption style={styles.cardSub}>
          {enough
            ? `${loggedDays} days logged — enough shape to read honestly.`
            : `${loggedDays} of ${FOG_THRESHOLD} days so far. Every day makes it harder to wave away.`}
        </Caption>
        <Button
          label={enough ? 'Read my pattern' : 'Peek anyway'}
          kind={enough ? 'primary' : 'quiet'}
          onPress={() => router.push('/fog')}
        />
      </Card>

      <Button kind="quiet" label="Straight answers" onPress={() => router.push('/library')} />
      <Button kind="quiet" label="Prepare for the appointment" onPress={() => router.push('/doctor-prep')} />
      <Disclaimer />
    </Screen>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    ...type.caption,
    color: colors.apricot,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  title: { color: colors.text, marginBottom: spacing.sm },
  lead: { marginBottom: spacing.lg },
  cardTitle: { color: colors.text, marginBottom: spacing.xs },
  cardSub: { marginBottom: spacing.sm },
});
