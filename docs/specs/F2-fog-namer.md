# F2 — The Fog-Namer (Pattern Engine) ⭐ Signature mechanic

**Backlog:** T-020 (core), T-021 (surface), T-022 (AI phrasing) — Milestone M2. Depends on F1.

This is the reason the app exists. It connects scattered symptoms into a plain-language "this pattern is *consistent with* perimenopause, here's why" — giving her the words and confidence to act, **before any clinician will say the word.** It is education and likelihood, **never a diagnosis and never treatment advice.**

## User story

> As a woman who's been told she's "too young" or "just stressed," I want the app to take my scattered symptoms and tell me — in plain, warm language — what they add up to and why, so that I feel believed and know how to act, without being told I "have" something or what to take.

## Flow

1. After she has logged enough data (threshold below), home surfaces **"See what your pattern is telling us."**
2. She opens the fog-namer. It reads her logs + cycle stats and produces a `FogNamerResult`.
3. She sees, in order:
   - **Validation** first ("You're not imagining this, and you're not too young for this to be real.").
   - A calm **likelihood pill** (`insufficient-data` / `low` / `moderate` / `high`) — labeled, never a percentage of "having" anything.
   - A plain-language **explanation** of what these symptoms share and why perimenopause is a plausible lens.
   - The specific **contributing signals** ("your cycles have gotten shorter and more variable," "3am waking + brain fog cluster together").
   - **Also consider** — the open loop: "these can also come from thyroid changes, stress, and other things worth ruling out with a clinician."
   - **Next steps** — only: keep tracking, read the relevant library answers, and prepare for a clinician conversation (link to F4).
   - A reachable **disclaimer.**
4. She can jump straight to doctor-prep (F4) or the library (F3).

## Pattern logic (deterministic, in `domain/patternEngine.ts`)

- Input: `DayLog[]` (recent window) + `CycleStats`.
- The engine scores category **clusters** and cycle changes into a `likelihood`. Illustrative logic (tune with clinical review):
  - Cycle variability increasing + vasomotor + sleep disruption + cognitive → higher consistency with peri.
  - A single isolated symptom → `low` or `insufficient-data`, with encouragement to keep tracking.
  - Below data threshold (e.g. < 14 days logged or < 1 observed cycle context) → `insufficient-data`, warm "keep tracking" copy.
- Output is a `FogNamerResult` with `contributingSignals`, and **always** a non-empty `alsoConsider` and a `nextSteps` limited to track/learn/clinician.
- The likelihood is a statement about **pattern consistency**, not a probability that she "has" a condition. Copy must reflect this.

## Safety guardrails (HARD RULES applied)

- **No diagnosis:** never "you have / this is / you are in perimenopause." Use "consistent with / commonly associated with."
- **No treatment:** no dosing, HRT, supplements, "you should take."
- **Open loop always:** `alsoConsider` is never empty.
- **Determinism:** likelihood, contributing signals, and also-consider are set by code. AI (T-022) may only re-phrase `validation`/`explanation` more warmly and must pass the banned-phrase post-check; on any failure, fall back to deterministic copy. Provider is Anthropic Claude via backend proxy — no client keys.

## Acceptance criteria

- [ ] `patternEngine.evaluate(logs)` is pure and returns a valid `FogNamerResult`.
- [ ] Unit tests cover: strong multi-cluster pattern → `moderate`/`high`; single isolated symptom → `low`; below threshold → `insufficient-data`.
- [ ] `likelihood` is never rendered as a percentage or as "chance you have X."
- [ ] `alsoConsider` is non-empty in every non-`insufficient-data` result.
- [ ] `nextSteps` only ever contains track-more / learn / talk-to-clinician actions.
- [ ] Result surface renders validation-first, then likelihood, explanation, signals, also-consider, next steps, disclaimer.
- [ ] `insufficient-data` state is warm and encouraging, not a dead-end error.
- [ ] Banned-phrase test passes on all generated strings (deterministic and any AI-phrased).
- [ ] If AI phrasing is enabled: no client key; model cannot alter deterministic fields; post-check enforced with deterministic fallback.

## Notes for later

- Explain *changes over time* ("this shifted since spring").
- Let her tap a contributing signal to see the library answer behind it.
- Confidence tuning with real clinical review + de-identified data.
- Handle users outside 38–47 gracefully.
