import { CycleStats, DayLog } from '../types';

// Pure cycle math (T-012). Period-start days -> cycle lengths -> stats.
// Peri cycles are erratic by nature; variability itself is the signal.

export function cycleStats(logs: DayLog[], windowDays: number): CycleStats {
  const periodDays = logs
    .filter((l) => l.cycle?.isPeriodDay)
    .map((l) => l.date)
    .sort();

  // A period START is a period day with no period day the day before.
  const starts: string[] = [];
  const daySet = new Set(periodDays);
  for (const d of periodDays) {
    const prev = shiftDate(d, -1);
    if (!daySet.has(prev)) starts.push(d);
  }

  if (starts.length < 2) {
    return { cyclesObserved: Math.max(0, starts.length - 1), windowDays };
  }

  const lengths: number[] = [];
  for (let i = 1; i < starts.length; i++) {
    lengths.push(daysBetween(starts[i - 1], starts[i]));
  }
  const avg = lengths.reduce((a, b) => a + b, 0) / lengths.length;
  const spread = Math.max(...lengths) - Math.min(...lengths);

  return {
    averageLengthDays: Math.round(avg * 10) / 10,
    variabilityDays: spread,
    cyclesObserved: lengths.length,
    windowDays,
  };
}

export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

export function shiftDate(iso: string, days: number): string {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  const day = `${d.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${day}`;
}
