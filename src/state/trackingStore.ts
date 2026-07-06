import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { DayLog, Severity } from '../types';

// Health data stays local (HARD RULE 8): this store persists to AsyncStorage
// and nothing else. No analytics, no sync.

interface TrackingState {
  logs: Record<string, DayLog>; // keyed by ISO date
  hydrated: boolean;

  setSeverity: (date: string, symptomId: string, severity: Severity) => void;
  setPeriodDay: (date: string, isPeriodDay: boolean) => void;
  setNote: (date: string, note: string) => void;
  allLogs: () => DayLog[];
  setHydrated: () => void;
}

function emptyDay(date: string): DayLog {
  return { date, symptoms: [] };
}

export const useTrackingStore = create<TrackingState>()(
  persist(
    (set, get) => ({
      logs: {},
      hydrated: false,

      setSeverity: (date, symptomId, severity) =>
        set((s) => {
          const day = s.logs[date] ?? emptyDay(date);
          const others = day.symptoms.filter((x) => x.symptomId !== symptomId);
          const symptoms =
            severity === 0 ? others : [...others, { symptomId, severity }];
          return { logs: { ...s.logs, [date]: { ...day, symptoms } } };
        }),

      setPeriodDay: (date, isPeriodDay) =>
        set((s) => {
          const day = s.logs[date] ?? emptyDay(date);
          return {
            logs: {
              ...s.logs,
              [date]: { ...day, cycle: { ...day.cycle, isPeriodDay } },
            },
          };
        }),

      setNote: (date, note) =>
        set((s) => {
          const day = s.logs[date] ?? emptyDay(date);
          return {
            logs: { ...s.logs, [date]: { ...day, note: note.trim() || undefined } },
          };
        }),

      allLogs: () =>
        Object.values(get().logs)
          .filter((d) => d.symptoms.length > 0 || d.cycle?.isPeriodDay || d.note)
          .sort((a, b) => a.date.localeCompare(b.date)),

      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: 'peri-first-tracking-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ logs }) => ({ logs }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    }
  )
);

export const DISCLAIMER =
  'This app educates and organizes what you track. It does not provide medical conclusions or replace a clinician — it prepares you to talk to one.';

// Web-only hook so end-to-end tests can seed history through the store's own
// API (never by writing storage directly). Harmless in production bundles.
if (typeof window !== 'undefined') {
  (globalThis as unknown as Record<string, unknown>).__periTrackingStore = useTrackingStore;
}
