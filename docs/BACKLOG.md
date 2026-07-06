# BACKLOG — Perimenopause-First

Ordered, agent-sized tickets. Work the lowest-numbered unblocked ticket. Each ticket links to its feature spec in `docs/specs/`. Read the spec before starting.

## Global Definition of Done (every ticket)

- [ ] Acceptance criteria in the ticket are all met.
- [ ] `npx tsc --noEmit` is clean (strict mode).
- [ ] Unit tests pass; new pure domain logic has tests covering the spec's examples (incl. edge cases).
- [ ] No HARD RULE violated (see `AGENTS.md`) — re-checked for any fog-namer/library/doctor-prep work.
- [ ] No diagnosis or treatment language; open-loop + disclaimer present where required (banned-words check passes).
- [ ] No secrets/keys in client; any AI call goes through `services/aiProxy.ts`.
- [ ] Domain logic is pure (no React/I/O in `src/domain/`).
- [ ] Copy follows DESIGN voice rules; passes banned-phrase check.
- [ ] Self-reviewed against acceptance criteria before reporting.

---

## Milestone M0 — Foundation

### T-001 — Project scaffold
Set up Expo SDK 56 + TypeScript (strict) + expo-router + Zustand + AsyncStorage. Base folder structure per ARCHITECTURE §2.
- [ ] `npx expo start` runs an empty home route.
- [ ] `npx tsc --noEmit` clean with `strict: true`.
- [ ] Test runner configured; a trivial domain test passes.
- [ ] `services/aiProxy.ts` stub exists with a typed interface and NO keys.

### T-002 — Theme + core components
Implement `theme/` tokens (color/type/spacing per DESIGN) and base primitives: `ValidationBanner`, `DisclaimerNote`, `LikelihoodPill`, `SymptomChip`, `SeveritySelector`, `EmptyState`.
- [ ] Tokens match DESIGN tables; light + dark supported.
- [ ] Components are typed presentational, render in a demo screen.
- [ ] No pure red in health-signal UI.

### T-003 — Data model + storage + tracking store
Implement `types.ts`, `data/storage.ts` (typed AsyncStorage), and `state/trackingStore.ts`.
- [ ] `types.ts` matches ARCHITECTURE §4.
- [ ] `upsertDayLog` / `getDayLog` / `getRange` work and persist across reload.
- [ ] Health data stays local; nothing sent to analytics.

---

## Milestone M1 — Tracking (F1)  → spec: `specs/F1-tracking.md`

### T-010 — Symptom catalog (early-peri tuned)
Define the `SymptomDef` catalog focused on early-peri signals (sleep, mood, cognitive, cycle, vasomotor, physical, libido).
- [ ] Catalog is typed data, each entry flags `earlyPeriSignal`.
- [ ] Reviewed against spec's required symptom list.

### T-011 — Daily logging screen
`app/track/` — log symptoms (chip + severity) and cycle info for a day in <15s.
- [ ] Can create/edit a `DayLog`; persists.
- [ ] Cycle entry (period day + flow) optional.
- [ ] Quick-add from home.

### T-012 — Cycle math (pure)
`domain/cycleMath.ts` — compute `CycleStats` (avg length, variability, cycles observed) from logs.
- [ ] Pure function; unit-tested incl. erratic/insufficient data.
- [ ] Handles <2 cycles → returns `cyclesObserved` honestly, no fabricated averages.

---

## Milestone M2 — The fog-namer (F2)  → spec: `specs/F2-fog-namer.md`  ⭐ signature

### T-020 — Pattern engine core (pure, deterministic)
`domain/patternEngine.ts` — `evaluate(logs): FogNamerResult`. Deterministic likelihood from symptom combinations + cycle stats. Always sets `alsoConsider` and `nextSteps`.
- [ ] Pure, fully unit-tested against spec's example patterns.
- [ ] Returns `insufficient-data` when below the data threshold.
- [ ] `likelihood` never expressed as a probability of "having" anything.
- [ ] `alsoConsider` is never empty; `nextSteps` limited to track/learn/clinician.
- [ ] No diagnosis/treatment strings (banned-phrase test).

### T-021 — Fog-namer result surface
`app/fog-namer/` + `FogNamerResultCard`, `AlsoConsiderBlock`, `NextStepsList`. Renders `FogNamerResult`.
- [ ] Validation line first, likelihood pill, explanation, contributing signals, also-consider, next steps, disclaimer — all present.
- [ ] Insufficient-data state is warm ("keep tracking"), not a failure.

### T-022 — AI phrasing (optional, guarded)
Use `aiProxy` (Anthropic Claude via backend proxy) to warmly phrase `validation`/`explanation` ONLY. Deterministic fields unchanged. Output runs through banned-phrase post-check.
- [ ] No keys in client; call goes through proxy.
- [ ] Model cannot change `likelihood`/`contributingSignals`/`alsoConsider`.
- [ ] Post-check rejects any banned phrase; falls back to deterministic copy on failure.

---

## Milestone M3 — Library (F3)  → spec: `specs/F3-library.md`

### T-030 — Library content model + seed
`LibraryArticle` content set (question-first, cited, reviewed-by). Seed the top "is this normal?" questions.
- [ ] Content typed; each article has citations + reviewer fields.
- [ ] Slugs map to planned SEO URLs.

### T-031 — Library browse + article view
`app/library/` — browse by question/category, read article.
- [ ] Search/filter by category and question text.
- [ ] Article shows citations + reviewed-by footer + disclaimer.
- [ ] Soft, non-diagnostic CTA into fog-namer.

---

## Milestone M4 — Doctor-prep (F4)  → spec: `specs/F4-doctor-prep.md`

### T-040 — Doctor-prep summary builder (pure)
`domain/doctorPrep.ts` — build `DoctorPrepSummary` from logs + cycle stats + fog-namer result.
- [ ] Pure, unit-tested.
- [ ] `patternSummary` mirrors likelihood framing; no diagnosis.
- [ ] Questions/push-on lists derived from her actual tracked signals.

### T-041 — Doctor-prep screen + share/export
`app/doctor-prep/` + `DoctorPrepSheet`. View, print/share summary.
- [ ] Renders summary; share/export works.
- [ ] Disclaimer present; no treatment recommendations.

---

## Fast-follow (not scheduled)
- Community/peer layer, trend insights, content deep-links, clinician-tuned export. Specced later.
