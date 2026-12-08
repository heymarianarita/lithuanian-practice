# Project brief: Lithuanian A1.1 practice site (v2)

Read this fully before changing anything. It is the agreed plan from a long planning conversation with the user.

## Goal

A static practice site for the user's **Lithuanian A1.1 written exam on 9 December 2026**. It should feel like the workbook exercises, score the user, explain every mistake, send them to the right revision card, and show at the end whether **Žodynas (vocabulary)** or **Gramatika (grammar)** is their weaker side.

Hosting: GitHub Pages. **No backend of our own, no build step, no frameworks.** Plain HTML, CSS and JavaScript. Scores live in `localStorage`.

Exception agreed with the user: optional sign-in to sync progress between devices, via Supabase (email sign-in link, or Google when `google: true`). It lives in `sync.js` + `sync-config.js` (empty by default = local-only site, no outside requests) and `supabase/setup.sql`; merge rules are `mergeData` in `app.js`. The site must keep working fully without signing in.

The exam has **no audio part**. Do not build listening features, pictures, or free-writing tasks.

## Starting point

A working v1 already exists (unzip `lithuanian-a1-practice.zip` into the repo root; that folder is `lt-a1/`):

- `index.html`, `style.css`, `app.js` (about 700 lines, vanilla JS, hash routing)
- `data/qlib.js`: helpers `m` (multiple choice), `f` (type the answer), `o` (word order), `x` (match pairs)
- `data/questions-1.js`, `data/questions-2.js`: 289 loose questions across 23 topics
- `data/topics.js`: 23 revision cards (HTML) plus chapter groups
- `README.md`

v1 already has: mock test (30 questions, no feedback until the end, back/forward), practice by topic with instant feedback, weak-spots mode, retry-missed loop, results page with mistakes and explanations, history chart and table, export/import, strict-spelling setting, on-screen ą č ę ė į š ų ū ž keys. Reuse as much as possible. v1 was tested with Playwright; keep it working.

## What to change

### 1. Tag every question with group, area, topic

Add `group` and `area` to every item (topic stays, it drives revision cards). A card can feed both groups; the tag lives on the item, not the topic.

**Žodynas**: phrases and greetings · numbers · time words (days, seasons, frequency) · family and people (incl. nationalities) · describing words (adjectives) · food and market · verb meanings

**Gramatika**
- verbs: būti/nebūti, present-tense endings, ne- negation, imperative
- cases: vocative, genitive, locative, accusative, į vs pas, accusative vs genitive after negatives
- agreement and plurals: gender, plural nouns and adjectives, numbers by gender, comparatives
- pronouns and questions: personal and possessive pronouns, šis/tas, man patinka, koks/kokia
- sentence building

Pronunciation and spelling: **not tested** (the user asked to remove the missing-letter, spelling-choice and sound items). The "Alphabet and pronunciation" card stays for reading only; do not add letter or sound questions.

Note: many current topics mix both groups (e.g. "days": *pirmadienis = Monday* is Žodynas, *antradienį* "on Tuesday" is Gramatika/cases). Tag per item.

### 2. Exercise-based test format (like the workbook)

The user's teacher said the exam is similar to the workbook exercises: short numbered exercises with a Lithuanian instruction, e.g. *Įrašykite tinkamą žodį*, *Sujunkite sakinio dalis*, *Parašykite tinkamą formą*, 4 to 8 items each.

- Introduce an **exercise** as a unit: `{id, instruction (Lithuanian + short English gloss), group/area tags, items[]}`. Items keep the existing types (mcq, fill, order, match).
- Add types as needed: **odd one out**, **choose the right word**, **clue-to-word** (replaces crosswords), **short text with true/false** (Teisingas / Neteisingas; reading text plus 3 to 4 statements).
- **Mock test**: 40 items on about 10 exercise pages, weighted **60% Žodynas / 40% Gramatika** (changed after the teacher said vocabulary matters more than endings; the ratio is `MOCK_GRAMMAR_SHARE` at the top of `app.js`). Every mock covers **every topic and every area** at least once (the user's request), except `MOCK_SKIP_TOPICS` (future tense and plural nouns: the teacher said chapter 8 and plurals are not in the exam; they stay in practice); `pickMock` picks items one by one, least-seen first, then groups them into pages and avoids pages of one or two items. A "Mock test feedback" switch (setting `mockAtEnd`): **After each answer** (default, the user's request: Check, feedback, Continue, as in practice) or **At the end** (no feedback until the end; the user can go back and change answers).
- Each item scores individually. Show the exercise instruction and number items inside the exercise (1., 2., 3.) on one screen where sensible, so it feels like a workbook page. Keep it usable on a phone.
- **All content must be freshly written** in the workbook style. **Do not build a "redo the workbook exercises" mode** (the user explicitly declined it) and do not copy the user's own solved exercises as test items.

### 3. Practice modes (keep, adapt to groups)

- Practise by area or topic (instant feedback).
- Weak spots (items previously wrong).
- Retry missed (missed items plus a few fresh ones from the same topics; misses repeat until right; score is first-try).
- Word drill (added at the user's request): English cue, type or choose the Lithuanian, words from `data/vocab.js` grouped by theme (only course vocabulary). Misses repeat until right; first-try score; missed words come first next round. Kept out of the Žodynas/Gramatika readings.
- Every wrong answer shows: the user's answer, the correct answer, a short explanation, and a link to the matching revision card (opens in a new tab during a test so state is not lost).

### 4. Group feedback on the results page

- Show overall score plus **Žodynas vs Gramatika** side by side (two bars with numbers, not colour alone).
- Say which group is weaker **only if the gap is about 10 points or more**; otherwise say "balanced". Make the threshold a constant.
- Inside the weaker group, name the lowest area, labelled "based on N questions" (a 40-item test has only a few per area, so do not over-read it).
- Next steps: links to that area's revision cards and a practice round for it.
- Keep: topics to revise, list of mistakes with explanations.

### 5. History

- Store per attempt: date, mode, total, correct, time, and correct/total per group and per area (plus per topic as now).
- Chart ("Your score day by day", redesigned at the user's request: the per-attempt chart was hard to read and did not show progress over time): one point per day with real dates on the axis, overall, Žodynas and Gramatika lines, each the share of answers right that day. Overall counts every round, word and endings drills included (the user's drill-only days were missing); Žodynas and Gramatika come from mock tests and practice, since drills have no group. Keep it legible on a 390 px wide phone.
- Add a long-term "where am I weaker" reading from **all attempts combined** on the History page (less noisy than one test).
- No table of attempts (the user found the log too long and not useful); attempts are still stored. On Progress and results pages, each Žodynas / Gramatika bar has a line listing the areas it covers (the user asked what exactly each group means).
- History, sign-in ("Account and sync") and settings/backup share one nav tab, **Progress** (`#/progress`; page heading "My progress"; the old `#/history` and `#/account` addresses still open it, and the sign-in link returns to `#/account`).
- Keep export/import backup. Old v1 history has no group data: **start fresh** (bump the storage keys to `.v2`; do not try to migrate).

### 6. Home screen

Menu (agreed with the user): **Test** (`#/`, this screen) · **Practise** (`#/practise`, a "Practise by" switcher: Lesson = textbook chapter, Topic = Žodynas / Gramatika areas, Words, Endings) · **Progress** (shown only when signed in while sign-in is switched on; signed out, the Sign in button in the header opens the same page). The user removed the separate Study tab as redundant: the revision cards (`#/revise`, page heading "Notes") open from the "Revise" links and from "Read the notes" on Practise. Home no longer lists topics or drills; they live in Practise.

Redesigned after a design review (the user disliked the dark gradient banner). Top card depends on progress: before any mock it invites one ("Find out where you stand"); after a mock it shows the score, change since the last mock, the Žodynas/Gramatika bars, and the first plan step as the main button ("New mock test" secondary). The typing setting is a small Typing/Choosing switch inside that card. Then "Up next" (remaining plan rows, whole row clickable) and "Practise by topic" (two group cards, areas with a Practise button, topics behind a small disclosure). No countdown to the exam date (the user asked to remove it).

## Content rules (important)

- Use only what the course covers (A1.1, chapters 1 to 7). The revision cards in `data/topics.js` are the source of truth. Do not introduce grammar the user has not been taught.
- You are writing Lithuanian. **Double-check every form** and diacritic. If you are unsure of a form, leave the item out and list it in a `TODO-CHECK.md` for the user's teacher rather than guessing.
- Known disagreements in the user's notes (use the safer form or avoid, and list them in `TODO-CHECK.md`):
  - genitive of *moteris* (notes say *moteries*; standard is *moters*): avoid as a test item
  - *norėti* takes the genitive (homework in lessons 20 and 21), although a lesson 19 note says accusative: use the genitive
  - notes list "17 septyniasdešimt" (that is 70; 17 is *septyniolika*), and *vasarį* for "in summer" (should be *vasarą*): v1 already uses the correct forms
- Lesson 15 (matyti vs žiūrėti) was written up by the user from memory: card `seewatch`, exercises `z-vrb-4` and `g-vrb-5`.
- Every item needs a short, specific "why" explanation (HTML `<b>`/`<i>` allowed) that teaches the rule, not just the answer.

## File for the teacher

`TEACHER-REVIEW.md` (all exercises and questions with answers, the word list, and `TODO-CHECK.md`) is generated by `node tools/build-review.mjs`. Never edit it by hand. After changing anything in `data/` or `TODO-CHECK.md`, rebuild it. The pre-commit hook in `.githooks/` does this on commit (needs `git config core.hooksPath .githooks`), and `tools/validate.mjs` fails while it is stale.

## Design and accessibility (keep v1's choices)

Bold, Duolingo-like but not childish (the user replaced the original Baltic theme): "Pop sticker" look (chosen by the user from `tools/themes.html` after Lemon lagoon "lacked personality"): cream page, thick black outlines and hard offset shadows (`--edge`, `--pop`) on cards, buttons and answer options, a light mint mock test card on the Test page (`--test` = `--vocab-bg`, the user's choice; yellow `--sun` for the Practise cards), black primary buttons with white text and a black offset shadow, pale yellow for selected answers and the exercise box, black underlined links, mint and pink only for Žodynas and Gramatika, green/red only for right/wrong. The user found extra accent colours "all over the place": keep the palette to these. Colours are role-named variables in `:root` of `style.css` (`--edge`, `--pop`, `--sun`, `--primary`, `--accent`, `--vocab`, `--gram`, `--right-*`, `--wrong-*`, `--good`, `--low`, `--progress`); change the palette there. Score bars are coloured by score (teal / amber / red), and the group is shown by a small coloured dot on the label. One sans-serif font only: Inter, with system fallbacks. No streaks, XP or levels. No decoration for its own sake. Right/wrong must never be colour-only. Visible focus, keyboard operable, respects reduced motion, works at 390 px wide.

## Suggested order of work

1. Add `group` and `area` to the existing 289 items (extend `data/qlib.js` helpers so the tag is passed once per block rather than per line). Write a validation script that fails on missing tags, duplicate ids, or mcq answers not in options.
2. Add the exercise model and the new item types; write fresh exercise-style content so every area has at least 2 exercises.
3. Rebuild the test screen for exercises, then the group feedback on the results page.
4. Update home, history (group lines, long-term reading) and storage keys to `.v2`.
5. Extend the Playwright check (see v1's flow: mock test, results, retry loop, history, revise cards, typing ą/ė, no console errors) and run it several times, since mock tests are randomised. Playwright confirm dialogs must be accepted in the test.
6. Update `README.md` (GitHub Pages steps, how to add an exercise, how groups and tags work).

## Definition of done

- Works by opening `index.html` directly and on GitHub Pages.
- Mock test returns a score with a Žodynas vs Gramatika comparison and a correct "weaker group" message, including the "balanced" case.
- Every wrong answer has an explanation and a revision link.
- No console errors except blocked external fonts when offline.
- `TODO-CHECK.md` lists every Lithuanian form or rule you were not fully sure of.
