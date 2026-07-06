import { assertCopySafe } from './bannedPhrases';
import { symptomById } from './catalog';
import { cycleStats } from './cycleMath';
import { evaluate } from './patternEngine';
import { DayLog, DoctorPrepSummary, Severity } from '../types';

// F4 — the doctor-prep summary. Her data, her questions, her asks. Mirrors
// the fog-namer's likelihood framing; never a diagnosis.

const WINDOW_DAYS = 90;

export function buildDoctorPrep(logs: DayLog[], now: string): DoctorPrepSummary {
  const stats = cycleStats(logs, WINDOW_DAYS);
  const fog = evaluate(logs, now);

  const byId = new Map<string, Severity[]>();
  for (const log of logs) {
    for (const e of log.symptoms) {
      if (e.severity === 0) continue;
      const list = byId.get(e.symptomId);
      if (list) list.push(e.severity);
      else byId.set(e.symptomId, [e.severity]);
    }
  }
  const topSymptoms = [...byId.entries()]
    .map(([id, sevs]) => {
      const numeric: number[] = sevs;
      return {
        label: symptomById(id)?.label ?? id,
        frequency: sevs.length,
        typicalSeverity: Math.round(
          numeric.reduce((a, b) => a + b, 0) / numeric.length
        ) as Severity,
      };
    })
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, 6);

  const summary: DoctorPrepSummary = {
    generatedAt: now,
    windowDays: WINDOW_DAYS,
    topSymptoms,
    cycleStats: stats,
    questionsToAsk: [
      'Given this log, could perimenopause be part of the picture — and how would we explore that?',
      'Which of these symptoms would you want to rule out other causes for, like thyroid or iron?',
      'What would you want tracked, and for how long, to make the next visit more conclusive?',
    ],
    thingsToPushOn: [
      'If the response is "too young" — the pattern is documented across weeks; ask what else would explain the cluster.',
      'If the response is "it\'s stress" — stress can overlap here, and so can perimenopause; ask how to distinguish the two.',
      'Ask for the reasoning to be noted in your record, whichever way the conversation goes.',
    ],
    patternSummary:
      fog.likelihood === 'insufficient-data'
        ? 'Early days of logging; the record below is what exists so far.'
        : `Self-tracked over ${logs.length} logged days: a pattern ${
            fog.likelihood === 'high' ? 'strongly consistent' : 'partially consistent'
          } with the perimenopausal transition, brought for discussion — with other causes explicitly on the table.`,
  };

  assertCopySafe([summary.patternSummary, ...summary.questionsToAsk, ...summary.thingsToPushOn]);
  return summary;
}
