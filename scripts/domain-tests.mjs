// npm test — compiles the pure domain with tsc and runs node assertions.

import { execSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const out = mkdtempSync(join(tmpdir(), 'peri-domain-'));
execSync(
  `npx tsc src/domain/*.ts src/data/library/articles.ts src/types.ts --ignoreConfig --outDir ${out} --module commonjs --target es2020 --moduleResolution bundler --skipLibCheck`,
  { stdio: 'inherit' }
);

const { cycleStats } = await import(join(out, 'domain/cycleMath.js'));
const { evaluate } = await import(join(out, 'domain/patternEngine.js'));
const { buildDoctorPrep } = await import(join(out, 'domain/doctorPrep.js'));
const { findBannedPhrases, assertCopySafe } = await import(join(out, 'domain/bannedPhrases.js'));
const { ARTICLES } = await import(join(out, 'data/library/articles.js'));

const NOW = '2026-07-06T12:00:00.000Z';
const day = (date, symptoms = [], cycle) => ({ date, symptoms, cycle });
const sym = (symptomId, severity = 2) => ({ symptomId, severity });

// cycle math: starts on 01-01, 01-25, 02-20 -> lengths 24, 26 -> avg 25, spread 2
const cycleLogs = [
  day('2026-01-01', [], { isPeriodDay: true }),
  day('2026-01-02', [], { isPeriodDay: true }),
  day('2026-01-25', [], { isPeriodDay: true }),
  day('2026-02-20', [], { isPeriodDay: true }),
];
const stats = cycleStats(cycleLogs, 90);
assert.equal(stats.cyclesObserved, 2);
assert.equal(stats.averageLengthDays, 25);
assert.equal(stats.variabilityDays, 2);

// insufficient data: < 14 days logged
const few = Array.from({ length: 5 }, (_, i) => day(`2026-06-0${i + 1}`, [sym('brain-fog')]));
const insufficient = evaluate(few, NOW);
assert.equal(insufficient.likelihood, 'insufficient-data');
assert.ok(insufficient.nextSteps.length >= 2);
assert.ok(insufficient.alsoConsider.length > 0, 'alsoConsider present even at insufficient-data');

// single isolated symptom over enough days -> low
const isolated = Array.from({ length: 20 }, (_, i) =>
  day(`2026-05-${String(i + 1).padStart(2, '0')}`, i % 6 === 0 ? [sym('headache')] : [])
);
assert.equal(evaluate(isolated, NOW).likelihood, 'low');

// strong multi-cluster pattern -> high, with signals + open loop
const strong = Array.from({ length: 30 }, (_, i) => {
  const d = `2026-05-${String(i + 1).padStart(2, '0')}`;
  const symptoms = [];
  if (i % 2 === 0) symptoms.push(sym('wake-3am', 2));
  if (i % 3 === 0) symptoms.push(sym('brain-fog', 2));
  if (i % 4 === 0) symptoms.push(sym('rage', 3));
  if (i % 5 === 0) symptoms.push(sym('night-sweats', 2));
  return day(d, symptoms);
});
const high = evaluate(strong, NOW);
assert.equal(high.likelihood, 'high');
assert.ok(high.contributingSignals.length >= 3);
assert.ok(high.alsoConsider.length > 0, 'open loop always');
assert.ok(high.nextSteps.length === 3);
assert.ok(!/%/.test(high.explanation), 'no percentages');
assert.equal(high.disclaimerShown, true);

// every generated string passes the banned check (evaluate() self-asserts,
// but verify from outside too)
assertCopySafe([
  high.validation,
  high.explanation,
  ...high.contributingSignals.flatMap((s) => [s.label, s.rationale]),
  ...high.alsoConsider,
  ...high.nextSteps,
]);

// the checker itself catches violations
assert.ok(findBannedPhrases('you have perimenopause, you should take HRT').length >= 2);
assert.ok(findBannedPhrases("it's just stress, don't worry").length >= 2);

// doctor prep mirrors framing, never diagnoses
const prep = buildDoctorPrep(strong, NOW);
assert.ok(prep.topSymptoms.length > 0);
assert.ok(prep.questionsToAsk.length === 3);
assertCopySafe([prep.patternSummary, ...prep.questionsToAsk, ...prep.thingsToPushOn]);

// library articles pass the banned check too
for (const a of ARTICLES) {
  assertCopySafe([a.question, a.answerMarkdown]);
  assert.ok(a.citations.length > 0, `${a.id} has citations`);
}

console.log('DOMAIN TESTS OK');
