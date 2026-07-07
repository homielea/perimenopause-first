# Perimenopause-First

> **One-liner:** An app for the 7-year "what is happening to my body" fog *before* the menopause label — it names the fog, gives her the words, and preps her for the doctor who keeps saying "you're too young."

Working name: **Fogbook** (placeholder — rename before launch).

---

## The insight (the wedge)

Everyone builds for **menopause** — the destination, the diagnosis, the prescription. The terrifying, undiagnosed, unnamed part is **perimenopause**: it starts in the late 30s–40s, symptoms scatter across sleep, mood, cycle, and cognition, and women are routinely told they're "too young" or "just stressed."

You cannot market to someone who lacks the word for their problem. **Own the word, own the customer 5–7 years earlier than every menopause app becomes relevant to her.**

Signals behind the bet: "perimenopause" surfaced as a breakout search topic; a peri-specific community crossed 100k members quickly; most incumbents still bundle peri into "menopause."

## Positioning

**For** women 38–47 who are still cycling but sense something has shifted, **who** are told they're too young or too stressed to be taken seriously, **Perimenopause-First** is a **pre-diagnosis clarity app** that **connects scattered symptoms into a plain-language "this is likely perimenopause, here's why" and preps her for the clinician** — **unlike** menopause trackers and telehealth prescribers, which only engage her once she is already diagnosed.

We win on the **earliest, pre-label education wedge and validation**, not on prescribing.

## Target user

- **Primary:** Women 38–47, still cycling, early symptoms starting (sleep disruption, mood shifts, cycle changes, brain fog), often dismissed by clinicians. Confused, pre-diagnosis, searching at 3am.
- **Anti-persona:** Women who are already diagnosed and stabilized on HRT and want a prescriber/refill service — that is the incumbents' game, not ours.

## MVP

1. **Symptom + cycle tracking** tuned to *early* peri signals (not generic period tracking).
2. **The fog-namer** — the signature pattern engine: connects scattered symptoms into a plain-language, likelihood-framed "this pattern is consistent with perimenopause, here's why" explanation. **Never a diagnosis.**
3. **"Is this normal?" library** — answers the exact 3am questions in warm, plain language.
4. **Doctor-conversation prep** — turns her tracked patterns into what to ask, what to push on, and a printable/shareable summary.
5. *(Fast-follow)* Community / peer layer.

## The signature mechanic: the fog-namer

The one thing this app does that nothing else does. It takes seemingly unrelated inputs — "poor sleep + irritability + shorter cycles + word-finding trouble" — and returns a **validation-first, education-forward** narrative: what these symptoms have in common, why perimenopause is a *plausible* explanation, and what to do next (track more, read this, bring this to a clinician). It gives her language and confidence **before any clinician will say the word**, while being scrupulously careful to frame everything as likelihood and education, never diagnosis or treatment.

## Monetization

- **Subscription** (monthly / annual) gating the fog-namer depth, history, and doctor-prep exports; free tier for basic tracking + a slice of the library.
- **Content-SEO led acquisition** — the app is the back end of a content engine that owns "is this perimenopause?" intent.

## Go-to-market — owning "is this perimenopause?" SEO

The GTM *is* the moat. She is already searching; we intend to be the answer.

- **Own the question cluster:** "is this perimenopause," "am I too young for perimenopause," "perimenopause vs stress," "perimenopause brain fog," "perimenopause or anxiety," "first signs of perimenopause at 40," "irregular periods late 30s."
- **Content → tool bridge:** every article ends in a soft, non-diagnostic CTA into the fog-namer ("see how your specific pattern reads").
- **Symptom-combination long-tail:** programmatic-but-human pages for high-intent symptom pairs (e.g. "night sweats + short cycles at 42").
- **Distribution:** SEO first; peri-specific communities (Reddit, Facebook groups) second; clinician/OB-GYN referral cards third.
- **Trust content only** — medically reviewed, cited, never fear-mongering. This is a category-credibility play.

## Risks

| Risk | Mitigation |
|---|---|
| Well-capitalized telehealth players (Midi, etc.) move earlier | Win the *pre-label* education + community wedge; we prep for clinicians, we don't compete on prescribing. |
| Medical/liability exposure from "diagnosing" | Hard product rule: likelihood + education framing only, never diagnosis or treatment. Medical review + disclaimers throughout. |
| SEO is slow / expensive to win | Concentrate on a tight, ownable question cluster before broadening; pair with community seeding. |
| Symptom overlap (thyroid, stress, other conditions) mislabeled as peri | Fog-namer always surfaces "this could also be X — worth ruling out with a clinician." Never closes the loop. |
| Retention post-answer (she gets clarity, then leaves) | Ongoing tracking value, cycle-of-change education, doctor-prep, and community keep her past the "aha." |

## Tech stack

Docs-only package; no app code yet. Target build stack (see `docs/ARCHITECTURE.md`):

- **Expo SDK 56 + React Native + TypeScript**
- **expo-router** (file-based navigation)
- **Zustand** (state) + **AsyncStorage** (local persistence)
- **Any AI / backend work → Anthropic Claude via a backend proxy. NEVER ship API keys in the client.**

## Run instructions (once the app exists)

```bash
npm install
npx expo start        # dev server + QR for Expo Go / dev client
npx tsc --noEmit      # typecheck gate (must pass before every commit)
```

There is no runnable app in this package yet — it is the specification an implementation agent builds from. Start with `AGENTS.md`.

## What's in this package

```
perimenopause-first/
├── README.md            ← you are here
├── AGENTS.md            ← build-agent instructions + HARD RULES
├── CLAUDE.md            ← points at AGENTS.md
└── docs/
    ├── PRD.md           ← problem, principles, scope, metrics
    ├── ARCHITECTURE.md  ← stack, folders, data model, conventions
    ├── DESIGN.md        ← visual system, components, voice
    ├── BACKLOG.md       ← ordered T-001… tickets, DoD
    └── specs/           ← one spec per MVP feature (F1…F4)
```

## End-to-end verification

The browser journey that verified this app during development is committed,
not ephemeral. With the app running on web:

```bash
npx expo start --web --port 8098   # terminal 1
npm run e2e                          # terminal 2
```

`e2e/verify.mjs` drives the full first-run journey in a real browser and
asserts the product's promises, not just that screens render. `PORT`
overrides the port; `PW_CHROMIUM` points at a chromium binary when
playwright's own download isn't available.
