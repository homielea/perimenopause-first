# ARCHITECTURE — Perimenopause-First

## 1. Stack decisions

| Concern | Decision | Notes |
|---|---|---|
| App framework | **Expo SDK 56 + React Native** | Cross-platform (iOS/Android), fast iteration, OTA updates. |
| Language | **TypeScript (strict)** | `strict: true`. No `any`, no silencing `@ts-ignore`. |
| Navigation | **expo-router** | File-based routing under `app/`. |
| State | **Zustand** | Small, typed stores. No Redux. |
| Local persistence | **AsyncStorage** | Local-first health data; sensitive data never leaves device in MVP. |
| Domain logic | **Pure TypeScript modules** | Pattern engine + cycle math are pure, framework-free, unit-tested. |
| AI / LLM | **Anthropic Claude via a backend proxy** | Client calls our proxy endpoint only. **No provider keys in the client, ever.** Model phrases explanations; safety + likelihood logic stays in code. |
| Backend (any) | **Thin proxy service** | Holds secrets, calls Claude, enforces rate limits + safety post-checks. Client never talks to the provider directly. |
| Testing | **Jest (or Expo's default) for domain logic** | Pattern engine and cycle math have unit tests. |
| Analytics | **Privacy-safe events only** | Never send symptom/health content. Counts and funnel events only. |

> **Rule:** For ANY AI or backend feature, the client calls the backend proxy. The proxy holds the Anthropic key and applies a deterministic safety filter to model output before returning it. If you cannot do a feature without a client-side key, the design is wrong — stop and re-plan.

## 2. Folder structure

```
perimenopause-first/            # app root (created by the build agent)
├── app/                        # expo-router routes
│   ├── _layout.tsx
│   ├── index.tsx               # home / today
│   ├── track/                  # F1 symptom + cycle logging
│   ├── fog-namer/              # F2 pattern engine result surfaces
│   ├── library/                # F3 "is this normal?" library
│   └── doctor-prep/            # F4 doctor-conversation prep
├── src/
│   ├── domain/                 # PURE logic — no React, no I/O
│   │   ├── patternEngine.ts    # the fog-namer rules (deterministic)
│   │   ├── patternEngine.test.ts
│   │   ├── cycleMath.ts        # cycle length/variability helpers
│   │   └── cycleMath.test.ts
│   ├── types.ts                # shared data model (see §4)
│   ├── state/                  # Zustand stores
│   │   ├── trackingStore.ts
│   │   └── settingsStore.ts
│   ├── data/
│   │   ├── storage.ts          # AsyncStorage read/write, typed
│   │   └── library/            # library content (JSON/MD), medically reviewed
│   ├── services/
│   │   └── aiProxy.ts          # calls backend proxy; NO keys here
│   ├── components/             # reusable UI (see DESIGN.md)
│   └── theme/                  # tokens (color, type, spacing)
├── docs/                       # this package
├── app.json                    # Expo config
├── tsconfig.json               # strict: true
└── package.json
```

## 3. Layering rules

- `app/` (routes) → may use `state/`, `components/`, `services/`, `domain/`.
- `state/` → may use `domain/`, `data/`. No UI imports.
- `domain/` → **pure.** Imports only `types.ts` and stdlib. No React, no AsyncStorage, no network. This is what makes the fog-namer testable and safe.
- `services/aiProxy.ts` → the ONLY module that talks to the network for AI. Never holds secrets.

## 4. Data model (`src/types.ts`)

```ts
// src/types.ts

/** ISO date string, e.g. "2026-07-05" */
export type ISODate = string;

export type SymptomCategory =
  | 'sleep'
  | 'mood'
  | 'cognitive'      // brain fog, word-finding
  | 'cycle'
  | 'vasomotor'      // hot flushes, night sweats
  | 'physical'       // joint aches, headaches, palpitations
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
  variabilityDays?: number;   // spread; high variability is an early signal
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
  slug: string;               // maps to SEO URL
  question: string;           // "Is it normal for my cycle to shorten at 42?"
  answerMarkdown: string;
  categories: SymptomCategory[];
  reviewedBy?: string;        // clinician reviewer credential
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
```

## 5. State-management contract

- **Stores are typed Zustand stores.** Each store exposes a typed state shape and typed actions. No untyped `set` blobs.
- **`trackingStore`** owns `DayLog`s. Actions: `upsertDayLog`, `getDayLog(date)`, `getRange(from,to)`. It persists through `data/storage.ts` to AsyncStorage on write and hydrates on init. UI reads via selectors, never mutates state objects directly.
- **`settingsStore`** owns user preferences (birth-year/age band, units, disclaimer-acknowledged flag).
- **Derived data is computed by pure `domain/` functions**, not stored: `cycleMath.computeStats(logs)` and `patternEngine.evaluate(logs)` take logs in, return values out. The fog-namer result may be *cached* but is always reproducible from logs.
- **The fog-namer never mutates health data.** It reads logs and returns a `FogNamerResult`.
- **AI is optional phrasing, not logic.** `patternEngine.evaluate()` produces the likelihood + signals deterministically. `aiProxy` may be used only to *render* the `explanation`/`validation` text more warmly; the `likelihood`, `contributingSignals`, and `alsoConsider` are set by code and must not be overridden by the model.

## 6. Conventions for agents

- **Strict TypeScript.** `tsconfig.json` has `"strict": true`. No `any`. No `@ts-ignore` to hide real errors.
- **Pure domain logic.** Anything decision-bearing (pattern likelihood, cycle math, safety framing) lives in `src/domain/` as pure functions with unit tests. No React or I/O in `domain/`.
- **Typecheck gate:** `npx tsc --noEmit` must be clean before any ticket is done.
- **Tests:** every pure domain function ships with unit tests covering the acceptance-criteria examples in its feature spec (especially edge cases: insufficient data, ambiguous overlap).
- **No secrets in client.** Confirm `services/aiProxy.ts` only ever calls our backend URL.
- **Safety post-check:** if AI phrasing is used, run output through a deterministic banned-phrase check (see DESIGN.md banned words + no diagnosis/treatment language) before display.
- **Small, single-purpose components.** Presentational components take typed props; no data fetching inside leaf components.
