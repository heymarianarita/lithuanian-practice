# Lithuanian A1.1 practice

A static practice site for the A1.1 written exam (9 December 2026). Plain HTML, CSS and JavaScript: no build step, no backend, no frameworks. Scores stay in your browser.

## Put it on GitHub Pages

1. Create a new repository on GitHub (public is fine).
2. Upload everything in this folder, keeping `data/` next to `index.html`. You can leave out `tests/` and `tools/`; the site does not need them.
3. In the repository, go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick `main` and `/ (root)`, then click Save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

You can also double-click `index.html` to use it offline.

## What it does

The site is built around the mock test. Home shows the mock test first, then a practice plan made from your last mock: your mistakes, then your weakest areas (lowest first), then weak spots. You can still practise any area or topic under "Practise any area or topic". There are no streaks, points or levels.

Every round shows one item per screen, with its exercise instruction on top. Number keys pick an answer, and Enter checks or moves on.

- **Mock test**: about 8 workbook-style exercises (40 items), about 60% Gramatika and 40% Žodynas. There is no feedback until the end. Back, Next and the "jump to an item" grid let you change any answer before you finish.
- **Practise an area or topic**: "Check" marks the item straight away. The bottom panel shows the right answer, your answer, why, and a link to the revision card.
- **Weak spots**: items you got wrong before.
- **Retry missed** (from the results page): your missed items plus a few fresh ones from the same topics. Missed items come back until you get them right. The score counts first tries only.
- **Results**: overall score, Žodynas and Gramatika side by side, which side is weaker (or "balanced"), the lowest area in the weaker side, and every mistake with your answer, the right answer, the reason, and a link to its revision card.
- **History**: a chart (overall, Žodynas and Gramatika lines for mock tests; hollow points for practice rounds), a table of attempts, a long-term reading of where you are weaker across all attempts, and export/import.

## Your scores

Scores are saved in `localStorage` under keys ending in `.v2`. They stay on the device and browser you used and do not sync between phone and laptop. Use **History → Export backup** to save a file, and **Import backup** to load it elsewhere. Backups from the first version of the site cannot be imported because they have no group data.

## Groups, areas and topics

Every item carries three tags:

- **group**: `zodynas` (vocabulary) or `gramatika` (grammar). This drives the Žodynas vs Gramatika comparison.
- **area**: a smaller part of a group, e.g. `numbers` or `cases`. Groups and areas are defined in `data/areas.js`:
  - Žodynas: phrases, numbers, time, people, adjectives, food, verbmeaning
  - Gramatika: verbs, cases, agreement, pronouns, sentence, sounds ("sounds and spelling")
- **topic**: one of the 23 revision cards in `data/topics.js`. Wrong answers link to this card.

The tag belongs to the item, not to the topic, so one card can feed both groups. For example, *pirmadienis = Monday* is Žodynas/time, but *antradienį* ("on Tuesday") is Gramatika/cases.

## Adding an exercise

Exercises live in `data/exercises-zodynas.js` and `data/exercises-gramatika.js`:

```js
ex({
  id: 'g-cas-7', group: 'gramatika', area: 'cases', topic: 'locative', type: 'fill',
  instr: 'Parašykite tinkamą formą.', gloss: 'Write the right form.',
  items: [
    { q: 'Aš gyvenu ___. (Kaunas)', a: 'Kaune', why: `Static location → locative: -as → <b>-e</b>.` },
    { q: 'Mes esame ___. (mokykla)', a: 'mokykloje', why: `-a → <b>-oje</b>.` }
  ]
});
```

- `id` must be unique and never change. Item ids are `id-1`, `id-2`, …, and scores are stored by them.
- Each exercise needs 3–8 items, and each item needs a `why`; `<b>` and `<i>` are allowed in it.
- An item can override `topic` or `area` (`{ ..., topic: 'likes' }`). The group always comes from the exercise.
- **Typing.** With "Type the answer instead of choosing" on (the default), `mcq` and `choose` items with a `___` gap are typed rather than picked. For those items:
  - `noType: true` (on the item or the whole exercise) keeps it as a choice, for when the options are the only clue;
  - `typeAlts: ['…']` lists other answers that are right once there are no options;
  - `typeHint: '(2)'` is added to the prompt only when the item is typed.

Item fields by `type`:

| type | fields | shown as |
|---|---|---|
| `mcq` | `q`, `a`, `opts: [wrong…]` | multiple choice |
| `choose` | `q` containing `___`, `a`, `opts` | pick the word that fills the gap |
| `odd` | `a` (the odd one), `opts` (the others) | odd one out |
| `tf` | `q`, `a: true/false`; exercise has `text` | short reading, Teisingas / Neteisingas |
| `pair` | `l`, `r` | match each left side to a right side from the exercise's list |
| `fill` | `q` (with `___`), `a` (string or array), optional `strict: true` | type the answer |
| `clue` | `q` (the clue), `a` | type the word (replaces crosswords) |
| `order` | `q`, `a: ['sentence', 'accepted alternative']` | build the sentence from word tiles |

## Adding loose questions

The older single questions in `data/questions-1.js` and `data/questions-2.js` are grouped in tagged blocks:

```js
tag('zodynas', 'numbers');
m('numbers', 'Prompt', 'correct', ['wrong 1', 'wrong 2'], `Why`);   // multiple choice
f('numbers', 'Aš turiu ___ brolius. (2)', 'du', `Why`);             // type the answer (string or array)
tag('gramatika', 'sentence');
o('motion', 'Build the sentence: …', ['Aš einu į banką', 'Į banką aš einu'], `Why`);   // word order
x('days', 'Match …', [['pirmadienis', 'Monday'], ['antradienis', 'Tuesday']], `Why`);  // matching
```

The first argument is the topic id. Changing a loose question's wording gives it a new id, so its old stats are forgotten.

## Settings in `app.js`

These constants sit at the top of `app.js`: `EXAM_DATE`, `MOCK_ITEMS` (40), `MOCK_EXERCISES` (8), `MOCK_GRAMMAR_SHARE` (0.6), `MOCK_FRESH_POOL` (2: a mock only uses items you have not seen while enough are left), `WEAKER_GAP` (10 points: a smaller gap between the groups counts as "balanced"), and the sizes of practice rounds.

## Checking your changes

```sh
node tools/validate.mjs          # every item tagged, no duplicate ids, answers among the options, ≥2 exercises per area
cd tests && npm install && npm test                  # Playwright browser check (RUNS=5 npm test to repeat it)
```

The browser check opens `index.html` directly from disk, as you would by double-clicking it. It runs three mock tests (one per possible "weaker" outcome), plus the retry loop, practice with the ą/ė keys, history, every revision card and a 390 px phone layout. It fails on any console error. Screenshots go to `tests/output/`.

Forms and rules to confirm with the teacher are listed in `TODO-CHECK.md`.
