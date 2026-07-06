# F3 — "Is This Normal?" Library

**Backlog:** T-030 (content model + seed), T-031 (browse + article). Milestone M3.

The library answers the exact questions she's Googling at 3am — warmly, in plain language, cited and medically reviewed. It is also the back end of the SEO play: each answer maps to an "is this perimenopause?" search-intent URL and bridges softly into the fog-namer.

## User story

> As a woman searching "is it normal for my period to be all over the place at 43," I want a straight, warm, trustworthy answer, so that I stop spiraling and understand what's plausible — without being diagnosed or sold to.

## Flow

1. She reaches the library from home, from a fog-namer contributing signal, or from an SEO article (deep link).
2. She browses/searches question-first cards ("Is it normal to wake at 3am every night at 44?").
3. She opens an article: plain-language answer, citations, "reviewed by" footer, disclaimer.
4. Ends with a soft, **non-diagnostic** CTA: "Want to see how *your* specific pattern reads? Try the fog-namer." → F2.

## Content requirements

- Each `LibraryArticle` is question-first (`question`), answer in plain-language markdown, tagged by `categories`.
- Every article has `citations[]` and, where reviewed, `reviewedBy` + `reviewedAt`.
- `slug` maps to the planned SEO URL for that question.
- Seed set covers the highest-intent questions, e.g.: "is this perimenopause," "am I too young for perimenopause," "perimenopause vs stress/anxiety," "perimenopause brain fog," "why is my cycle shorter at 42," "3am waking perimenopause," "first signs of perimenopause."
- Tone follows DESIGN voice: validation-first, no diagnosis, no treatment, no fear.

## Acceptance criteria

- [ ] `LibraryArticle` content is typed and matches ARCHITECTURE §4.
- [ ] Seed set includes the high-intent questions listed above.
- [ ] Browse/search filters by category and matches question text.
- [ ] Article view renders answer, citations (with links), and reviewed-by footer when present.
- [ ] Every article shows a reachable disclaimer.
- [ ] Each article ends with a soft, non-diagnostic CTA into the fog-namer.
- [ ] No article contains diagnosis or treatment language (banned-phrase check passes).
- [ ] Slugs are unique and map to planned SEO URLs.

## Notes for later

- Full content-SEO article rendering on web (shared content source).
- Programmatic symptom-combination long-tail pages.
- Related-questions and "others also asked."
- Localized cycle norms.
