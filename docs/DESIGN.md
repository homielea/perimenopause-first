# DESIGN — Perimenopause-First

The design job: make a scared, dismissed, 3am user feel **believed and clear**. Warm, calm, grown-up. Not clinical, not cutesy, not alarming.

## 1. Design principles

1. **Calm over clinical.** Soft, warm palette; generous whitespace. No red-alert medical UI.
2. **Validation is visible.** The first thing she reads on any result is that she's believed.
3. **Plain language, big enough to read at night.** Legible type, high contrast, dark-mode-first friendly.
4. **Low-friction logging.** Tapping, not typing. She can log a day in under 15 seconds.
5. **Never alarmist.** No scary iconography, no countdowns, no doom.

## 2. Color tokens

Warm, muted, reassuring. Define in `src/theme/tokens.ts`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#FBF7F4` | `#1A1618` | App background (warm off-white / warm near-black) |
| `surface` | `#FFFFFF` | `#262023` | Cards, sheets |
| `text` | `#2C2422` | `#F3ECE8` | Primary text |
| `textMuted` | `#6B5E58` | `#B8A8A0` | Secondary text |
| `primary` | `#B0668A` | `#D98FB0` | Warm plum — primary actions, accents |
| `primaryMuted` | `#EFDDE6` | `#3A2C34` | Primary tint backgrounds |
| `accent` | `#C88A5C` | `#E0A878` | Warm amber — highlights, "aha" moments |
| `success` | `#6E8E6A` | `#9BBF97` | Gentle affirmation (not medical green) |
| `caution` | `#C98A3C` | `#E0A860` | Soft "worth checking with a clinician" — amber, never red |
| `border` | `#EADFD8` | `#3A312D` | Hairlines, dividers |

**No pure red** anywhere in the health-signal UI — amber `caution` is the strongest alert tone, because nothing here is an emergency-diagnosis.

## 3. Type scale

System font stack (SF/Roboto). Warm, readable. Define in `theme/typography.ts`.

| Token | Size / line | Weight | Use |
|---|---|---|---|
| `display` | 30 / 38 | 600 | Screen hero / fog-namer headline |
| `title` | 24 / 32 | 600 | Section titles |
| `heading` | 20 / 28 | 600 | Card headings |
| `body` | 17 / 26 | 400 | Primary reading text (comfortable at night) |
| `bodyStrong` | 17 / 26 | 600 | Emphasis in body |
| `caption` | 14 / 20 | 400 | Metadata, disclaimers |
| `micro` | 12 / 16 | 500 | Labels, tags |

Minimum interactive body text 17px. Disclaimers never below 12px and never below `textMuted` contrast.

## 4. Spacing

4-point base scale: `xs 4, sm 8, md 12, lg 16, xl 24, 2xl 32, 3xl 48`. Screen gutters `lg (16)`. Card padding `lg–xl`. Vertical rhythm between blocks `xl (24)`.

Corner radius: `sm 8` (chips), `md 12` (buttons/inputs), `lg 20` (cards/sheets). Warm, rounded, soft — never sharp.

## 5. Components to build

Reusable, typed, presentational (`src/components/`):

- `ValidationBanner` — the believed-first opening line block (used atop fog-namer + doctor-prep).
- `SymptomChip` — tap-to-log chip with severity state (0–3), category-colored tint.
- `SeveritySelector` — 4-step (none/mild/moderate/strong), no numeric anxiety.
- `DayLogCard` — a day's summary; quick-add entry point.
- `CycleStrip` — calm horizontal cycle/period visualization; shows variability without alarm.
- `FogNamerResultCard` — likelihood pill + validation + explanation + contributing signals + "also consider" + next steps + disclaimer. The signature surface.
- `LikelihoodPill` — `insufficient-data / low / moderate / high` as calm, labeled pills (never a percentage, never a diagnosis).
- `AlsoConsiderBlock` — the open-loop "these symptoms can also come from…" block (amber `caution`, gentle).
- `NextStepsList` — track more / learn / talk to a clinician (the only allowed actions).
- `LibraryCard` / `ArticleView` — question-first cards; cited, reviewed-by footer.
- `DisclaimerNote` — reusable, reachable disclaimer.
- `DoctorPrepSheet` — printable/shareable summary layout.
- `EmptyState` — warm "let's start naming the fog" prompts.

## 6. Voice & copy rules

**Voice:** warm, clarifying, grown-up peer who has done the reading. Believes her first, explains second, never talks down, never scares.

Do:
- Lead with validation: "You're not imagining this."
- Use likelihood + education: "This pattern is *consistent with* perimenopause."
- Keep the loop open: "It's also worth ruling out things like thyroid changes with your clinician."
- Plain words: "brain fog," not "cognitive dysfunction," unless immediately translated.
- Short sentences. Readable at 3am.

Don't:
- Diagnose or confirm: never "you have," "this is perimenopause," "you are in perimenopause."
- Recommend treatment: never dosing, HRT, supplements, "you should take/start/stop."
- Alarm or catastrophize.
- Condescend or infantilize.

### Banned-words / banned-phrases list

Enforce with the deterministic safety post-check (ARCHITECTURE §6). Reject copy or AI output containing:

**Diagnosis / certainty (banned):**
- "you have", "you've got", "this is perimenopause", "you are (in) perimenopause", "diagnosed", "diagnosis", "confirms", "confirmed", "definitely", "certainly", "for sure", "guaranteed", "100%", percentages of "having" a condition.

**Treatment / medical advice (banned):**
- "you should take", "start taking", "stop taking", "prescribe", "dose", "dosage", "HRT will", "supplement", "treatment plan", "cure", "fix your hormones".

**Alarm / fear (banned):**
- "dangerous", "warning!", "alert", "urgent", "scary", "you're at risk", "failing", "declining" (of the body), doom/countdown framing.

**Condescension / infantilizing (banned):**
- "just", "simply", "don't worry your", "sweetie", "hon", "silly", "hysterical", "all in your head", "calm down", "it's not a big deal", "obviously".

**Preferred replacements:**
- "you have" → "this pattern is consistent with"
- "you should" → "you might bring this to your clinician"
- "don't worry" → "here's what we can look at together"
- "just stress" (never dismiss) → "stress can overlap here, and so can perimenopause"

Every fog-namer, library, and doctor-prep string passes this check before shipping or displaying.
