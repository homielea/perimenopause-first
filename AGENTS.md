# AGENTS.md — Build-Agent Instructions

You are an implementation agent building **Perimenopause-First**. Read this file fully before writing any code. This document governs how you work in this repo.

## Read these first, in this order

1. `README.md` — product overview and why this exists.
2. `docs/PRD.md` — problem, principles, MVP scope, what is out of scope.
3. `docs/ARCHITECTURE.md` — stack, folder structure, data model, conventions.
4. `docs/DESIGN.md` — visual system, components, voice & banned words.
5. `docs/BACKLOG.md` — the ordered tickets you will implement.
6. `docs/specs/*.md` — the detailed spec for the feature your ticket belongs to.

Do not start a ticket until you have read the backlog entry **and** its linked feature spec.

---

## HARD RULES (non-negotiable)

These are safety- and liability-critical. Violating any of them is a failed ticket, regardless of test status.

1. **No medical diagnosis. Ever.** The app educates and prepares her for a clinician. It never tells a user she "has" perimenopause or any condition. Every pattern output uses **likelihood + education framing**: "this pattern is *consistent with* / *commonly associated with* perimenopause," never "you have" or "this is perimenopause."
2. **No treatment claims or recommendations.** No dosing, no "you should take/start/stop" anything, no supplement or HRT advice. The only "what to do next" allowed is: track more, learn more (library), and talk to a clinician.
3. **Always leave the loop open.** Any fog-namer output must surface that other conditions (e.g. thyroid, stress, other health issues) can cause overlapping symptoms and are worth ruling out with a clinician. Never present peri as the sole or confirmed explanation.
4. **Validation-first, never condescending or alarmist.** Warm, clarifying, plain language. No fear-mongering, no infantilizing. See `docs/DESIGN.md` banned-words list.
5. **No API keys in the client.** All AI/LLM/backend calls go through a backend proxy. If a ticket needs AI, call the proxy endpoint; never embed provider keys, tokens, or secrets in the app bundle or repo. AI provider is **Anthropic Claude** via that proxy.
6. **Pattern logic is deterministic and inspectable.** The fog-namer's rules live in typed, pure domain functions with unit tests. AI may *phrase* the explanation, but the likelihood judgment and safety guardrails are code, not model discretion.
7. **Medical disclaimer is always reachable.** Disclaimer copy is present on the fog-namer result, the library, and doctor-prep surfaces.
8. **Privacy by default.** Health data stays local (AsyncStorage) unless a spec explicitly introduces sync; never log symptom data to analytics or third parties.
9. **Docs are the source of truth.** If code and docs disagree, stop and reconcile. Do not invent scope. If a spec is ambiguous, add an open question to the ticket rather than guessing on a safety-relevant decision.
10. **Strict TypeScript, always.** No `any`, no `@ts-ignore` to silence real errors. `npx tsc --noEmit` must pass.

---

## Workflow per ticket

1. **Pick** the lowest-numbered unblocked ticket in `docs/BACKLOG.md`.
2. **Read** the ticket's acceptance criteria and its linked feature spec in `docs/specs/`.
3. **Plan** briefly: which files, which types, which pure functions. Domain logic (pattern engine, cycle math) goes in pure, testable modules — no React, no I/O.
4. **Implement** against the acceptance criteria only. Do not gold-plate or pull future tickets forward.
5. **Verify safety:** re-read the HARD RULES against your output. For any fog-namer / library / doctor-prep work, confirm no diagnosis/treatment language slipped in.
6. **Run the gates** (below). All must pass.
7. **Self-review** against the ticket's acceptance criteria checklist and the global Definition of Done in `docs/BACKLOG.md`.
8. **Report** what you built, which criteria are met, and any open questions.

---

## Run commands

```bash
npm install            # once, or after dependency changes
npx expo start         # run the app (Expo Go / dev client)
npx tsc --noEmit       # REQUIRED gate — strict typecheck, must be clean
npm run lint           # if configured
npm test               # unit tests for domain logic (pattern engine, cycle math)
```

**Gate to pass before declaring a ticket done:** `npx tsc --noEmit` is clean, unit tests pass, and no HARD RULE is violated.

Never commit secrets. Never disable the typecheck to "make it pass."
