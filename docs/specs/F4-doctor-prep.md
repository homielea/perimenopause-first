# F4 — Doctor-Conversation Prep

**Backlog:** T-040 (summary builder), T-041 (screen + share/export). Milestone M4. Depends on F1, F2.

This is the promise made real: **we prepare her for the clinician, we don't replace them.** It turns her tracked patterns into a focused summary — what to ask, what to push on if dismissed — she can bring or send to her appointment.

## User story

> As a woman who has been dismissed before, I want to walk into my appointment with a clear one-page summary of my patterns and the right questions to ask, so that I'm taken seriously and don't freeze up or forget — without the app telling me my diagnosis or what to be prescribed.

## Flow

1. From the fog-namer result or home, she taps **"Prepare for my appointment."**
2. The app builds a `DoctorPrepSummary` from her logs, cycle stats, and fog-namer read.
3. She sees:
   - **Top symptoms** (frequency + typical severity) over the window.
   - **Cycle stats** (avg length, variability, cycles observed).
   - **Pattern summary** — mirrors the fog-namer's likelihood framing; **no diagnosis.**
   - **Questions to ask** (e.g. "Could my symptoms be perimenopause?", "What could we rule out?").
   - **Things to push on** if dismissed (e.g. "I've tracked this for N months; I'd like it taken seriously").
4. She **shares/prints/exports** it (PDF/share sheet).

## Content requirements

- `questionsToAsk` and `thingsToPushOn` are derived from her *actual* tracked signals, not a static list.
- `patternSummary` reuses fog-namer framing ("this pattern is consistent with…"), never "you have."
- **No treatment content:** the summary never suggests medications, dosages, or that she request a specific prescription. It asks questions and requests to be taken seriously.
- Disclaimer present.

## Acceptance criteria

- [ ] `doctorPrep.build(...)` is pure and returns a valid `DoctorPrepSummary`; unit-tested.
- [ ] Top symptoms reflect actual logged frequency/severity over the chosen window.
- [ ] Cycle stats come from `cycleMath` (single source of truth).
- [ ] `questionsToAsk` / `thingsToPushOn` are derived from her tracked signals.
- [ ] `patternSummary` contains no diagnosis or treatment language (banned-phrase check passes).
- [ ] Summary can be shared/printed/exported.
- [ ] Disclaimer is present on the summary.

## Notes for later

- Clinician-tuned export format validated with real OB-GYNs.
- Post-appointment follow-up ("what did they say? what's next?").
- Save/version multiple prep summaries over time.
