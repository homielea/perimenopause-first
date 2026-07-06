import { LibraryArticle } from '../../types';

// F3 — the library. Question-first, plain-language answers with citations to
// reputable sources. reviewedBy is intentionally unset until clinical review
// signs off; the UI labels these as awaiting review.

export const ARTICLES: LibraryArticle[] = [
  {
    id: 'cycle-shorten-42',
    slug: 'is-it-normal-cycle-shortening-early-40s',
    question: 'Is it normal for my cycle to get shorter in my early 40s?',
    answerMarkdown:
      'Often, yes — and it surprises people that cycles usually shorten before they lengthen. In the years before menopause, shifting hormone levels commonly pull cycles closer together and make them less predictable. A change like 28 days becoming 24–26, or lengths bouncing around, is one of the earliest patterns many people notice.\n\nShortening cycles alone do not settle anything — thyroid changes and other causes belong on the list too. What makes the observation useful is writing it down: a tracked pattern is something a clinician can work with.',
    categories: ['cycle'],
    citations: [
      { label: 'NHS — Menopause: symptoms', url: 'https://www.nhs.uk/conditions/menopause/symptoms/' },
      { label: 'NAMS — Menopause 101', url: 'https://menopause.org/patient-education' },
    ],
  },
  {
    id: 'waking-3am',
    slug: 'why-do-i-wake-at-3am',
    question: 'Why do I keep waking at 3am?',
    answerMarkdown:
      'The early-hours wake — asleep fine at 11, wide awake at 3 — is one of the most commonly reported early perimenopause signals, and it often shows up years before hot flushes. Fluctuating estrogen and progesterone affect the sleep architecture directly; night sweats are not required.\n\nIt is also a classic symptom of stress, depression, and some thyroid states, which is exactly why it is worth tracking rather than guessing: the company it keeps in your log is what gives it meaning.',
    categories: ['sleep'],
    citations: [
      { label: 'Sleep Foundation — Menopause and sleep', url: 'https://www.sleepfoundation.org/women-sleep/menopause-and-sleep' },
    ],
  },
  {
    id: 'brain-fog-real',
    slug: 'is-brain-fog-real',
    question: 'Is the brain fog real, or is it me?',
    answerMarkdown:
      "It is real, it is measurable, and it is not your intelligence changing. Studies of the menopausal transition consistently find temporary, real effects on memory and verbal recall — the word-on-the-tip-of-the-tongue, the reread paragraph. For most people it improves after the transition.\n\nBecause fog is also a signature of thyroid issues, poor sleep, and stress, the honest move is the same as ever: track it, notice what it clusters with, and bring the pattern — not an apology — to a clinician.",
    categories: ['cognitive'],
    citations: [
      { label: 'SWAN study overview', url: 'https://www.swanstudy.org/' },
    ],
  },
  {
    id: 'rage-hormones',
    slug: 'sudden-rage-perimenopause',
    question: 'Where is this sudden rage coming from?',
    answerMarkdown:
      'If a version of you with a shorter fuse has shown up — zero to fury, then shame about it — you are in very large company. Estrogen interacts with the same systems that regulate mood, and its fluctuation (not exactly its decline) is what makes early perimenopause emotionally loud.\n\nNew or intensified anxiety belongs in the same bucket. None of this means the feelings are fake or the stressors are not real — it means the volume knob has moved, and that is worth saying to a clinician in exactly those words.',
    categories: ['mood'],
    citations: [
      { label: 'NHS — Menopause and your mental wellbeing', url: 'https://www.nhs.uk/conditions/menopause/help-and-support/' },
    ],
  },
  {
    id: 'too-young-40',
    slug: 'am-i-too-young-at-40',
    question: 'Am I too young for this at 38–42?',
    answerMarkdown:
      'No. Perimenopause most commonly begins in the early-to-mid 40s and can start in the late 30s; it typically runs 4–8 years before the final period. "Too young" is the single most common dismissal — and it is often out of date.\n\nWhat earns the conversation is documentation. A clinician looking at eight weeks of tracked sleep, mood, cycle, and heat data has something real to reason about, whatever conclusion you reach together.',
    categories: ['cycle', 'other'],
    citations: [
      { label: 'NAMS — When does menopause happen?', url: 'https://menopause.org/patient-education' },
    ],
  },
];
