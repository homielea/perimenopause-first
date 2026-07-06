import { SymptomDef } from '../types';

// Early-peri-tuned symptom catalog (T-010). The point of the tuning: the
// symptoms nobody connects — 3am waking, word-finding, rage-out-of-nowhere —
// sit front and center, not buried under hot flushes.

export const SYMPTOMS: SymptomDef[] = [
  { id: 'wake-3am', label: 'Woke at 3–4am', category: 'sleep', earlyPeriSignal: true, helpText: 'The early-hours wake, often before any hot flushes appear.' },
  { id: 'sleep-trouble', label: 'Trouble falling asleep', category: 'sleep', earlyPeriSignal: false },
  { id: 'brain-fog', label: 'Brain fog', category: 'cognitive', earlyPeriSignal: true, helpText: 'Losing the thread mid-sentence, rereading the same page.' },
  { id: 'word-finding', label: 'Word-finding trouble', category: 'cognitive', earlyPeriSignal: true },
  { id: 'rage', label: 'Sudden irritability or rage', category: 'mood', earlyPeriSignal: true, helpText: 'The zero-to-sixty kind that feels unlike you.' },
  { id: 'anxiety-new', label: 'New or worse anxiety', category: 'mood', earlyPeriSignal: true },
  { id: 'low-mood', label: 'Low mood', category: 'mood', earlyPeriSignal: false },
  { id: 'cycle-shorter', label: 'Cycle came early', category: 'cycle', earlyPeriSignal: true },
  { id: 'cycle-heavier', label: 'Heavier period than usual', category: 'cycle', earlyPeriSignal: true },
  { id: 'hot-flush', label: 'Hot flush', category: 'vasomotor', earlyPeriSignal: false },
  { id: 'night-sweats', label: 'Night sweats', category: 'vasomotor', earlyPeriSignal: true },
  { id: 'joint-aches', label: 'Joint aches', category: 'physical', earlyPeriSignal: true },
  { id: 'headache', label: 'Headache / migraine', category: 'physical', earlyPeriSignal: false },
  { id: 'palpitations', label: 'Heart palpitations', category: 'physical', earlyPeriSignal: true },
  { id: 'low-libido', label: 'Lower libido', category: 'libido', earlyPeriSignal: false },
];

export function symptomById(id: string): SymptomDef | undefined {
  return SYMPTOMS.find((s) => s.id === id);
}
