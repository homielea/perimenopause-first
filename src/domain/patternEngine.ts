import { assertCopySafe } from './bannedPhrases';
import { symptomById } from './catalog';
import { cycleStats } from './cycleMath';
import {
  DayLog,
  FogNamerResult,
  PatternLikelihood,
  PatternSignal,
  SymptomCategory,
} from '../types';

// The fog-namer core (T-020) ⭐. Deterministic, pure, inspectable. The
// likelihood is a statement about pattern CONSISTENCY with perimenopause —
// never a probability of having anything, never a diagnosis. AI may later
// re-phrase validation/explanation; it may never touch these judgments.

const MIN_DAYS_LOGGED = 14;
const WINDOW_DAYS = 90;

const ALSO_CONSIDER = [
  'Thyroid changes can produce a very similar mix of sleep, mood, and energy shifts — a simple blood test can rule this in or out.',
  'Sustained stress and burnout overlap heavily with this picture — and stress can sit alongside perimenopause rather than instead of it.',
  'Iron deficiency, sleep disorders, and some medications can drive fatigue, fog, and heart flutters — worth reviewing with a clinician.',
];

const NEXT_STEPS = {
  track: 'Keep logging — every tracked day makes the picture harder to wave away.',
  learn: 'Read the library answers behind your signals, so the vocabulary is yours before the appointment.',
  clinician:
    'Bring your doctor-prep summary to a clinician you trust — this pattern deserves an informed conversation, on your terms.',
};

export function evaluate(logs: DayLog[], now: string): FogNamerResult {
  const daysLogged = logs.length;
  const stats = cycleStats(logs, WINDOW_DAYS);
  const signals = collectSignals(logs, stats);

  let likelihood: PatternLikelihood;
  if (daysLogged < MIN_DAYS_LOGGED) {
    likelihood = 'insufficient-data';
  } else {
    const clusters = new Set(signals.map((s) => s.category)).size;
    if (clusters >= 3) likelihood = 'high';
    else if (clusters === 2) likelihood = 'moderate';
    else likelihood = 'low';
  }

  const result: FogNamerResult = {
    likelihood,
    validation:
      likelihood === 'insufficient-data'
        ? "You're not imagining this — and you've started doing the one thing that makes it visible."
        : "You're not imagining this, and you're not too young for this to be real.",
    explanation: explanationFor(likelihood, signals),
    contributingSignals: likelihood === 'insufficient-data' ? [] : signals,
    alsoConsider: ALSO_CONSIDER,
    nextSteps:
      likelihood === 'insufficient-data'
        ? [NEXT_STEPS.track, NEXT_STEPS.learn]
        : [NEXT_STEPS.track, NEXT_STEPS.learn, NEXT_STEPS.clinician],
    disclaimerShown: true,
    generatedAt: now,
  };

  // The engine polices its own mouth: every string passes the banned-phrase
  // check before the result leaves this function.
  assertCopySafe([
    result.validation,
    result.explanation,
    ...result.contributingSignals.flatMap((s) => [s.label, s.rationale]),
    ...result.alsoConsider,
    ...result.nextSteps,
  ]);

  return result;
}

function addTo(
  map: Map<SymptomCategory, Set<string>>,
  category: SymptomCategory,
  date: string
): void {
  const set = map.get(category);
  if (set) set.add(date);
  else map.set(category, new Set([date]));
}

function collectSignals(logs: DayLog[], stats: ReturnType<typeof cycleStats>): PatternSignal[] {
  const signals: PatternSignal[] = [];

  // Cycle change signals from math, not vibes.
  if (stats.variabilityDays !== undefined && stats.variabilityDays >= 7 && stats.cyclesObserved >= 2) {
    signals.push({
      label: 'Cycle variability',
      category: 'cycle',
      rationale: `Your observed cycles varied by about ${stats.variabilityDays} days — increasing variability is one of the earliest changes many people notice in perimenopause.`,
    });
  }
  if (stats.averageLengthDays !== undefined && stats.averageLengthDays < 26 && stats.cyclesObserved >= 2) {
    signals.push({
      label: 'Shortening cycles',
      category: 'cycle',
      rationale: `Your average observed cycle was about ${stats.averageLengthDays} days — cycles often shorten before they lengthen in the perimenopausal transition.`,
    });
  }

  // Symptom clusters: a category counts when logged on 4+ days, with early-
  // peri signals weighted by needing fewer days (3+).
  const daysByCategory = new Map<SymptomCategory, Set<string>>();
  const earlyDaysByCategory = new Map<SymptomCategory, Set<string>>();
  for (const log of logs) {
    for (const entry of log.symptoms) {
      if (entry.severity === 0) continue;
      const def = symptomById(entry.symptomId);
      if (!def) continue;
      addTo(daysByCategory, def.category, log.date);
      if (def.earlyPeriSignal) addTo(earlyDaysByCategory, def.category, log.date);
    }
  }

  const CLUSTER_COPY: Partial<Record<SymptomCategory, { label: string; rationale: string }>> = {
    sleep: {
      label: 'Broken sleep, early-hours waking',
      rationale:
        'Waking in the small hours — often before any night sweats — clusters tightly with the hormonal shifts of early perimenopause.',
    },
    cognitive: {
      label: 'Brain fog and word-finding',
      rationale:
        'Cognitive fog that comes and goes is one of the most commonly reported — and most commonly dismissed — early signals.',
    },
    mood: {
      label: 'Mood swings that feel unlike you',
      rationale:
        'New irritability or anxiety, out of proportion to what triggers it, tracks with fluctuating estrogen more than most people are told.',
    },
    vasomotor: {
      label: 'Heat: flushes or night sweats',
      rationale: 'The classic signal — often the last to arrive, not the first.',
    },
    physical: {
      label: 'Aches, headaches, or palpitations',
      rationale:
        'Joint aches and heart flutters are frequently part of this picture, though they are also exactly the symptoms worth ruling out separately.',
    },
  };

  for (const [category, copy] of Object.entries(CLUSTER_COPY) as [SymptomCategory, { label: string; rationale: string }][]) {
    const all = daysByCategory.get(category)?.size ?? 0;
    const early = earlyDaysByCategory.get(category)?.size ?? 0;
    if (all >= 4 || early >= 3) {
      signals.push({ label: copy.label, category, rationale: copy.rationale });
    }
  }

  return signals;
}

function explanationFor(likelihood: PatternLikelihood, signals: PatternSignal[]): string {
  switch (likelihood) {
    case 'insufficient-data':
      return 'There is not enough logged data yet to read a pattern honestly — that is a statement about the data, not about you. Around two weeks of logging usually gives the picture enough shape to say something useful.';
    case 'low':
      return 'The log so far stands mostly on its own — one thread rather than a weave. On its own it says little either way about perimenopause; patterns earn their meaning by repeating and clustering.';
    case 'moderate':
      return 'Your log shows two of the signal groups that commonly travel together in perimenopause. That is a pattern worth taking seriously and worth saying out loud to a clinician — as a question backed by data, not a hunch.';
    case 'high':
      return `Several distinct signal groups in your log — ${signals
        .slice(0, 3)
        .map((s) => s.label.toLowerCase())
        .join(', ')} — are moving together. This combination is strongly consistent with the perimenopausal transition as one plausible lens. It is a pattern, clearly documented; what it means medically is a conversation for you and a clinician.`;
  }
}
