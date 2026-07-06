# F1 — Early-Peri Symptom + Cycle Tracking

**Backlog:** T-010, T-011, T-012 (Milestone M1). Depends on M0.

## User story

> As a still-cycling woman in my early 40s who senses something has shifted, I want to log my symptoms and cycle in a few taps each day, so that the app can start connecting the dots I can't see on my own.

This is not generic period tracking. It is tuned to the *early* perimenopause signals that women and doctors miss, and its purpose is to feed the fog-namer (F2).

## Flow

1. From home, she taps **"Log today."**
2. She sees symptom chips grouped by category (sleep, mood, cognitive, cycle, vasomotor, physical, libido). Tapping a chip sets severity (none → mild → moderate → strong).
3. Optionally she marks a period day and flow.
4. Optional free note.
5. Save → returns to home with today marked done. Whole flow < 15 seconds.
6. She can edit any past day.

## Required symptom coverage (early-peri tuned)

At minimum the catalog must include, flagged `earlyPeriSignal` where noted:
- **Sleep:** trouble falling asleep, waking at 3am, unrefreshing sleep. *(signal)*
- **Mood:** irritability, anxiety, low mood, rage/short fuse. *(signal)*
- **Cognitive:** brain fog, word-finding trouble, forgetfulness. *(signal)*
- **Cycle:** shorter cycles, longer cycles, heavier flow, skipped periods, spotting. *(signal)*
- **Vasomotor:** hot flushes, night sweats. *(signal)*
- **Physical:** joint aches, headaches/migraine changes, palpitations, breast tenderness.
- **Libido:** reduced libido, vaginal dryness.

## Acceptance criteria

- [ ] Symptom catalog is typed `SymptomDef[]`; each entry has `category` and `earlyPeriSignal`.
- [ ] Catalog covers all categories and symptoms listed above.
- [ ] A day can be logged with symptoms (each with severity 0–3) and optional cycle info + note.
- [ ] Logging a full day takes ≤ 15 seconds of taps (no required typing).
- [ ] `DayLog`s persist to AsyncStorage and survive app reload.
- [ ] Past days can be edited.
- [ ] `cycleMath.computeStats` returns avg length, variability, and cycles observed from logs, is pure and unit-tested.
- [ ] With < 2 observed cycles, stats report `cyclesObserved` honestly and do not fabricate an average.
- [ ] No health data is sent to analytics or any third party.

## Notes for later

- Reminders/nudges to log (respectful, not nagging).
- Backfill / "log yesterday" convenience.
- Trend charts (cycle shortening over months) — belongs to fast-follow insights.
- Localized cycle-length norms.
