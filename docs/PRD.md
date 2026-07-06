# PRD — Perimenopause-First

## 1. Problem & insight

Perimenopause — the 4-to-8-year transition before menopause — begins in the late 30s and 40s while a woman is still cycling. Symptoms are scattered and non-obvious (disrupted sleep, mood swings, cycle changes, brain fog, anxiety, joint aches) and rarely add up to an obvious story on their own. Women are routinely told they are "too young" or "just stressed," so they spend years without a name for what is happening.

**Insight / wedge:** Everyone else builds for *menopause* — the diagnosed destination. The painful, unserved window is *perimenopause*: pre-diagnosis, pre-vocabulary, pre-clinician-buy-in. You cannot sell to someone who lacks the word for their problem. If we give her the word — and the confidence to act — we acquire her 5–7 years before any menopause app is relevant, and we own the highest-intent search moment in the category: *"is this perimenopause?"*

## 2. Target user

**Primary persona — "Still-cycling and dismissed."** Woman, 38–47, still menstruating, early symptoms in the last 6–24 months. Has probably been to a doctor once and left with "you're too young" or "it's stress/anxiety." Googles her symptoms at night. Wants **validation, a name, and a plan for the next appointment** — not a prescription yet.

**Anti-persona — "Already diagnosed and medicated."** Woman already diagnosed with menopause/perimenopause and stabilized on HRT who wants prescriptions, refills, or telehealth visits. That is the incumbents' market. If a feature is only valuable to her, it is out of scope. We do not prescribe.

Secondary (not designed-for, but welcome): a partner or friend trying to understand what she's going through — served incidentally by shareable content, not a built feature in MVP.

## 3. Non-negotiable product principles

1. **Educate and prepare — never diagnose or treat.** Everything is likelihood + education framing. The app's job ends at "here's what this could mean and how to talk to a clinician."
2. **Validation first.** Before any information, she should feel believed. "You're not imagining this, and you're not too young."
3. **The fog-namer is the product.** Tracking and library exist to feed and support the pattern engine, which is the reason to open the app.
4. **Leave the loop open.** Always name that other conditions can explain the same symptoms and are worth ruling out. Never present certainty.
5. **Warm, clarifying, zero condescension.** Plain language, no jargon walls, no infantilizing, no fear-mongering.
6. **Trust is the moat.** Medically reviewed, cited, privacy-respecting. One reckless claim undoes the category-credibility play.
7. **Pre-label, not prescribing.** We win on being earliest and clearest, not on being a pharmacy.

## 4. MVP scope

| # | Feature | What it is | Why it's in MVP | Spec |
|---|---|---|---|---|
| F1 | **Early-peri symptom + cycle tracking** | Logging tuned to early perimenopause signals (sleep, mood, cycle length/flow, brain fog, and peri-specific symptoms), not generic period tracking. | Feeds the fog-namer; low-friction daily hook. | `specs/F1-tracking.md` |
| F2 | **The fog-namer (pattern engine)** | Connects logged symptoms into a plain-language, likelihood-framed "this pattern is consistent with perimenopause, here's why" explanation. Signature mechanic. | The reason the app exists; the differentiator. | `specs/F2-fog-namer.md` |
| F3 | **"Is this normal?" library** | Warm, plain-language answers to the exact 3am questions, cited and medically reviewed. | Captures SEO intent; educates; supports validation. | `specs/F3-library.md` |
| F4 | **Doctor-conversation prep** | Turns her tracked patterns into what to ask, what to push on, and a shareable/printable summary. | Converts clarity into action; our "prep for clinician, don't replace them" promise made real. | `specs/F4-doctor-prep.md` |

## 5. Fast-follow (post-MVP, specced later)

- **Community / peer layer** — moderated peri-specific peer support ("100k members fast" signal). High retention value; deliberately deferred to keep MVP safe and shippable.
- **Trend insights over time** — "your cycles have shortened over 4 months."
- **Content-to-app deep links** — SEO article → pre-filled fog-namer.
- **Clinician-facing export format** tuned with real OB-GYN feedback.

## 6. Out of scope (MVP and likely ever)

- Prescribing, dosing, HRT guidance, supplement recommendations.
- Any statement that a user "has" a condition.
- Fertility/ovulation prediction as a primary use (peri cycles are erratic; predicting is both hard and off-mission).
- Telehealth visits / clinician marketplace.
- Wearable integrations (fast-follow at earliest).

## 7. Success metrics (directional)

These are direction-setting, not committed targets.

- **Activation:** % of new users who log ≥3 symptom entries in week 1 and reach a fog-namer result.
- **Aha moment:** % who complete a fog-namer read and rate it "this describes me."
- **Action:** % who generate a doctor-prep summary.
- **Retention:** week-4 return rate (proof we retain past the "aha," the core risk).
- **Acquisition/SEO:** organic sessions on the "is this perimenopause?" cluster → app installs; article-to-tool CTA click-through.
- **Trust:** low rate of "this felt like a diagnosis / felt alarming" negative feedback.
- **Monetization:** free→paid conversion on fog-namer depth / doctor-prep export.

## 8. Risks → mitigations

| Risk | Mitigation |
|---|---|
| Perceived/actual medical diagnosis → user harm + liability | HARD RULES: likelihood/education framing only, open-loop, disclaimers, deterministic + reviewed pattern logic. |
| Symptom overlap (thyroid, stress, depression) mislabeled as peri | Fog-namer always surfaces "could also be X, worth ruling out with a clinician." |
| Well-capitalized telehealth incumbents move earlier | Own the pre-label education + community wedge; prep-for-clinician, not prescribing. |
| SEO slow/expensive | Concentrate on a tight ownable question cluster first; seed peri communities. |
| Retention drop after she gets her answer | Ongoing tracking, evolving education, doctor-prep, fast-follow community. |
| Privacy concern over sensitive health data | Local-first storage; no symptom data to analytics/third parties. |

## 9. Open questions

- What is the minimum symptom set + time window before the fog-namer will produce a confident (still non-diagnostic) read vs. "keep tracking"?
- How do we word the open-loop ("could also be...") without undermining validation?
- Free vs. paid line: is the *first* fog-namer read free and depth/history paid, or is the tool paid from the start?
- Do we localize the "is this normal?" thresholds (cycle norms vary) in MVP or defer?
- Age-gating: how do we handle users outside 38–47 who still want the tool?
