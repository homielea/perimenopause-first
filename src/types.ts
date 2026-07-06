// src/types.ts — shared data model per docs/ARCHITECTURE.md §4.

/** ISO date string, e.g. "2026-07-05" */
export type ISODate = string;

export type SymptomCategory =
  | 'sleep'
  | 'mood'
  | 'cognitive' // brain fog, word-finding
  | 'cycle'
  | 'vasomotor' // hot flushes, night sweats
  | 'physical' // joint aches, headaches, palpitations
  | 'libido'
  | 'other';

/** A tracked symptom definition (catalog entry). */
export interface SymptomDef {
  id: string;
  label: string;
  category: SymptomCategory;
  /** Whether this symptom is a notable early-peri signal. */
  earlyPeriSignal: boolean;
  helpText?: string;
}

/** Severity on a small, consistent scale. */
export type Severity = 0 | 1 | 2 | 3; // none, mild, moderate, strong

/** One logged symptom on a given day. */
export interface SymptomEntry {
  symptomId: string;
  severity: Severity;
}

/** Cycle/period info for a day (optional; peri cycles are erratic). */
export interface CycleEntry {
  isPeriodDay: boolean;
  flow?: 'spotting' | 'light' | 'medium' | 'heavy';
}

/** A single day's log. */
export interface DayLog {
  date: ISODate;
  symptoms: SymptomEntry[];
  cycle?: CycleEntry;
  note?: string;
}

/** Derived cycle stats over a window. */
export interface CycleStats {
  averageLengthDays?: number;
  variabilityDays?: number; // spread; high variability is an early signal
  cyclesObserved: number;
  windowDays: number;
}

/**
 * The fog-namer output. NOTE: this is education + likelihood, NEVER a diagnosis.
 * `likelihood` describes how consistent the pattern is with perimenopause,
 * it is not a probability of "having" anything.
 */
export type PatternLikelihood = 'insufficient-data' | 'low' | 'moderate' | 'high';

export interface PatternSignal {
  /** Human-readable name of the contributing pattern, e.g. "shortening cycles". */
  label: string;
  category: SymptomCategory;
  /** Plain-language why this contributes. */
  rationale: string;
}

export interface FogNamerResult {
  likelihood: PatternLikelihood;
  /** Validation-first opening line. */
  validation: string;
  /** Plain-language explanation, likelihood-framed. */
  explanation: string;
  /** The specific signals that drove the read. */
  contributingSignals: PatternSignal[];
  /** ALWAYS present: other things that can cause these symptoms. */
  alsoConsider: string[];
  /** Allowed next steps ONLY: track more, learn, talk to a clinician. */
  nextSteps: string[];
  /** Disclaimer text reference; must be shown. */
  disclaimerShown: true;
  generatedAt: string; // ISO datetime
}

/** Library article (F3). Medically reviewed content. */
export interface LibraryArticle {
  id: string;
  slug: string; // maps to SEO URL
  question: string; // "Is it normal for my cycle to shorten at 42?"
  answerMarkdown: string;
  categories: SymptomCategory[];
  reviewedBy?: string; // clinician reviewer credential
  reviewedAt?: ISODate;
  citations: { label: string; url: string }[];
}

/** Doctor-prep summary (F4). */
export interface DoctorPrepSummary {
  generatedAt: string;
  windowDays: number;
  topSymptoms: { label: string; frequency: number; typicalSeverity: Severity }[];
  cycleStats: CycleStats;
  questionsToAsk: string[];
  thingsToPushOn: string[];
  /** Mirrors fog-namer framing; never a diagnosis. */
  patternSummary: string;
}
