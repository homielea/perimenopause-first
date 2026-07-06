import React, { useState } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Body, Caption, Card, Disclaimer, Screen } from '../src/components/ui';
import { ARTICLES } from '../src/data/library/articles';
import { colors, spacing, type } from '../src/theme';

// F3 — question-first library. Honest about review status; citations shown.

export default function Library() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Screen>
      <Body soft style={styles.lead}>
        The questions women actually type at 3am, answered plainly. Each answer keeps
        other explanations on the table — that's what makes it trustworthy.
      </Body>
      {ARTICLES.map((a) => {
        const open = openId === a.id;
        return (
          <Pressable key={a.id} onPress={() => setOpenId(open ? null : a.id)}>
            <Card style={open ? styles.cardOpen : undefined}>
              <Text style={[type.title, { color: open ? colors.apricot : colors.text }]}>
                {a.question}
              </Text>
              {open && (
                <>
                  {a.answerMarkdown.split('\n\n').map((p, i) => (
                    <Body key={i} style={styles.para}>
                      {p}
                    </Body>
                  ))}
                  <Caption style={styles.citations}>
                    Sources: {a.citations.map((c) => c.label).join(' · ')}
                  </Caption>
                  <Caption>
                    {a.reviewedBy
                      ? `Reviewed by ${a.reviewedBy}`
                      : 'Awaiting clinical review — sources cited above.'}
                  </Caption>
                </>
              )}
            </Card>
          </Pressable>
        );
      })}
      <Disclaimer />
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { marginBottom: spacing.md },
  cardOpen: { borderColor: colors.apricotDeep },
  para: { marginTop: spacing.sm },
  citations: { marginTop: spacing.md, marginBottom: spacing.xs },
});
