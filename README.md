# Lithuanian A1.1 practice

A static practice site for the A1.1 written exam (9 December 2026). Plain HTML, CSS and JavaScript: no build step, no frameworks. Scores stay in your browser, and you can optionally sign in to sync them between devices (see "Sign in and sync").

## Put it on GitHub Pages

1. Create a new repository on GitHub (public is fine).
2. Upload everything in this folder, keeping `data/` and `icons/` next to `index.html`. You can leave out `tests/` and `tools/`; the site does not need them.
3. In the repository, go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, pick `main` and `/ (root)`, then click Save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

You can also double-click `index.html` to use it offline.

### Icon and link preview

`icons/favicon.svg` is the tab icon: a yellow sticker with a bold **ą**, drawn as shapes so it does not depend on a font. `icons/preview.png` (1200 × 630) is the picture shown when the link is shared in a chat or on social media. To change them, edit `favicon.svg` or the preview layout in `tests/brand.mjs`, then run `cd tests && node brand.mjs` to redraw the PNGs.

Link previews need the full web address, so the `og:url` and `og:image` tags in `index.html` point to `https://heymarianarita.github.io/lithuanian-practice/`. If the site moves, update those two tags.

## What it does

The menu has three tabs: **Test** (the start page: the mock test, your last score and a practice plan made from it: your mistakes, then your weakest areas, then weak spots), **Practise** (practise by Lesson, Topic, Words or Endings) and **Progress**. The revision cards (Notes, `#/revise`) open from the "Revise" links after a mistake and from "Read the notes" on Practise. There are no streaks, points or levels.

Every round shows one item per screen, with its exercise instruction on top. Number keys pick an answer, and Enter checks or moves on.

- **Mock test**: 40 items on about 10 workbook-style exercise pages, 60% Žodynas and 40% Gramatika (the teacher said vocabulary matters more). Every test covers every topic and every area at least once, except the future tense (chapter 8) and plural nouns, which the exam leaves out (they stay in practice), using the questions you have seen least. The "Mock test feedback" switch on the Test page (also in Progress → Settings) picks how it runs. **After each answer** (the default) works like practice: Check, see the right answer and why, then Continue. **At the end** is exam-style: no feedback until you finish, and Back, Next and the "jump to an item" grid let you change any answer first. Either way the score counts your first answer.
- **Practise by lesson or topic** (Practise → Lesson / Topic): laid out like the drills. Tick textbook chapters (Lesson) or Žodynas / Gramatika areas (Topic), pick 12, 20 or 30 questions, and start; each ticked chapter or area gets an equal share. One topic on its own is practised from its card in the notes. "Check" marks the item straight away. A right answer moves on by itself after a second (`AUTO_NEXT_MS` in `app.js`), unless you open "Why" or there is a spelling note. After a wrong answer the bottom panel shows the right answer, your answer, why, and a link to the revision card, and waits for Continue.
- **Weak spots**: items you got wrong before.
- **Retry missed** (from the results page): your missed items plus a few fresh ones from the same topics. Missed items come back until you get them right. The score counts first tries only.
- **Word drill** (Practise → Words): you see the English and type or choose the Lithuanian, following the Typing / Choosing switch. Pick any of the word groups (family, people, food, market, places, feelings, describing words, time, phrases, verbs, nationalities, numbers) and a round of 10, 20 or all words. Missed words come back until right, are scored on the first try, and come first next round. Word rounds appear in Progress but stay out of the Žodynas / Gramatika reading.
- **Endings drill** (Practise → Endings): you get a noun, or an adjective + a noun, and a question (*Kas? Ko? Ką? Kur?*, one or more than one), and type or choose the form, e.g. *gražus + sesuo → Ką? (one) → gražią seserį*. When choosing, the wrong options are other endings of the same words. Missed forms come back until right and come first next round. Like word rounds, these stay out of the Žodynas / Gramatika reading.
- **Results**: overall score, Žodynas and Gramatika side by side, which side is weaker (or "balanced"), the lowest area in the weaker side, and every mistake with your answer, the right answer, the reason, and a link to its revision card.
- **Progress**: a day-by-day chart (overall, Žodynas and Gramatika: the share of questions right each day; overall counts every round, while Žodynas and Gramatika come from mock tests and practice, since word and endings drills have no group), a long-term reading of where you are weaker across all attempts (each group bar lists the areas it covers), sign-in and sync, settings, and export/import.

## Your scores

Scores are saved in `localStorage` under keys ending in `.v2`. Without signing in they stay on the device and browser you used. Use **Progress → Export backup** to save a file, and **Import backup** to load it elsewhere. Backups from the first version of the site cannot be imported because they have no group data.

## Sign in and sync (optional)

Signing in saves your progress to an account so the phone and the laptop share it. It uses [Supabase](https://supabase.com) (free plan): you sign in with Google or with a link sent to your email, no password. Until `sync-config.js` is filled in, the site stays local-only and the **Account and sync** section of **Progress** says sign-in is not switched on.

How syncing works: the site syncs when you open it, after every finished round and after a settings change. Attempts from both devices are combined (nothing is overwritten). For per-question counts the device that has seen the question more often wins. **Delete all data** while signed in also clears the account. Signing out keeps your progress on the device.

One-time setup (about 10 minutes):

1. Create a free account at supabase.com and a **New project** (any name, any region close to you; save the database password somewhere, the site does not need it).
2. Open **SQL Editor → New query**, paste the contents of `supabase/setup.sql`, and click **Run**. It creates one `progress` table that only lets each person read and write their own row.
3. Open **Project Settings → API** (or **Connect**). Copy the **Project URL** and the **publishable** key (older projects call it the `anon` `public` key) into `sync-config.js`:
   ```js
   window.LT_SYNC_CONFIG = { url: 'https://xxxx.supabase.co', key: 'sb_publishable_...' };
   ```
   This key is safe to publish on GitHub Pages; the table rules from step 2 protect the data. Never put the `service_role` / secret key here.
4. Open **Authentication → URL Configuration**. Set **Site URL** to your GitHub Pages address, and add the same address (plus `http://localhost:8765/` for testing) under **Redirect URLs**. The email link and Google only send you back to addresses on this list.
5. Upload the changed `sync-config.js`, open the site, go to **Progress → Account and sync**, enter your email, and click **Sign in** in the email **in the same browser**. The email uses Supabase's default template; nothing needs editing.

The email link (like Google) needs the site's web address, so it does not work when `index.html` is opened as a file. If you later set up your own email sender (custom SMTP) in Supabase, you can add `{{ .Token }}` to the Magic Link and Confirm signup templates; the site then also accepts the 6-digit code ("Got a 6-digit code instead?").

### Sign in with Google (optional, on top of the email code)

Google sign-in sends you to Google and back to the site's web address, so it works on GitHub Pages (and on a local server such as `http://localhost:8765/`), not when `index.html` is opened as a file. The email code keeps working everywhere.

1. In Supabase, open **Authentication → Sign In / Providers → Google** and copy the **Callback URL** shown there (it looks like `https://xxxx.supabase.co/auth/v1/callback`).
2. Go to [console.cloud.google.com](https://console.cloud.google.com), create a project (any name), then open **Google Auth Platform** (older menus: **APIs & Services → OAuth consent screen**):
   - **Branding**: app name (for example "Lithuanian practice") and your email as the support email.
   - **Audience**: choose **External**. While the app is in "Testing", add your own Google address under **Test users** (or click **Publish app**; for name and email only, Google does not need to review it).
3. Open **Clients → Create client → Web application**:
   - **Authorised JavaScript origins**: `https://<your-username>.github.io` and, for testing, `http://localhost:8765`.
   - **Authorised redirect URIs**: the Supabase callback URL from step 1.
   - Click Create and copy the **Client ID** and **Client secret**.
4. Back in Supabase (**Authentication → Sign In / Providers → Google**): switch it on, paste the Client ID and Client secret, and save.
5. In **Authentication → URL Configuration**, add your site under **Redirect URLs**: `https://<your-username>.github.io/<repository-name>/` (and `http://localhost:8765/` for testing).
6. In `sync-config.js`, set `google: true` and upload it. The **Account and sync** section now shows **Continue with Google** above the email form.

Google's screen says "continue to xxxx.supabase.co"; showing your own name there needs a paid custom domain, and it does not affect anything else. If you sign in with Google and with the email code using the same address, Supabase treats them as the same account.

Optional: after you have signed in once, turn off **Authentication → Sign In / Providers → Allow new users to sign up**, so nobody else can create an account in your project.

Notes: Supabase's built-in email sender only sends a few emails per hour, which is plenty for one person. Free projects pause after a week without use; open the Supabase dashboard to wake it up. The site loads the Supabase library from jsDelivr only when sync is configured.

## Groups, areas and topics

Every item carries three tags:

- **group**: `zodynas` (vocabulary) or `gramatika` (grammar). This drives the Žodynas vs Gramatika comparison.
- **area**: a smaller part of a group, e.g. `numbers` or `cases`. Groups and areas are defined in `data/areas.js`:
  - Žodynas: phrases, numbers, time, people, adjectives, food, verbmeaning
  - Gramatika: verbs, cases, agreement, pronouns, sentence
  - Pronunciation is not tested: its revision card is for reading only.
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
- On an `order` item, `typeAlts` lists typed sentences that use other words, e.g. the *jūs* form when the English says "you". The tiles always come from the first answer.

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

## Adding words to the word drill

Words live in `data/vocab.js`, one group per block and one line per word:

```js
['sister', 'sesuo', 'Irregular: <i>sesers</i> (ko?), <i>seserį</i> (ką?).'],   // English, Lithuanian, note
['grandmother', ['senelė', 'močiutė']],                                       // several accepted answers (the first is shown)
['to go (on foot)', 'eiti', 'aš einu, tu eini, jis eina.', 'motion'],         // last value: revision card, if not the group's
```

The English cue must be unique within its group, because it makes the word's id (and its stats). Wrong options in choosing mode come from the same group, so keep at least 4 words per group.

## Adding nouns and adjectives to the endings drill

The tables live in `data/endings.js`. Every form is written out, so nothing is generated by rule:

```js
{ en: 'park', g: 'm', kind: 'place', f: ['parkas', 'parko', 'parką', 'parke', 'parkai', 'parkus', 'parkuose'] },
// Kas? · Ko? · Ką? · Kur? · Kas? (more) · Ką? (more) · Kur? (more); null = not asked
{ en: 'quiet', kinds: ['person', 'pet', 'place'], m: ['tylus', 'tylų', 'tylūs'], f: ['tyli', 'tylią', 'tylios'] },
// masculine and feminine Kas? · Ką? · Kas? (more); kinds = which nouns it can describe
```

An adjective is only paired with nouns of the kinds it lists, so every phrase makes sense. The tables appear in the teacher file (Part 4).

## Settings in `app.js`

These constants sit at the top of `app.js`: `MOCK_ITEMS` (40), `MOCK_GRAMMAR_SHARE` (0.6), `MOCK_PAGE_MAX` (8 loose questions per mock page), `WEAKER_GAP` (10 points: a smaller gap between the groups counts as "balanced"), the sizes of practice rounds, and the word drill settings (`WORD_ROUNDS`, `WORD_OPTIONS`, `WORD_PAGE_MAX`).

## Checking your changes

```sh
node tools/validate.mjs          # every item tagged, no duplicate ids, answers among the options, ≥2 exercises per area
cd tests && npm install && npm test                  # Playwright browser check (RUNS=5 npm test to repeat it)
```

The browser check opens `index.html` directly from disk, as you would by double-clicking it. It runs three mock tests (one per possible "weaker" outcome), plus the retry loop, practice with the ą/ė keys, history, every revision card and a 390 px phone layout. It fails on any console error. Screenshots go to `tests/output/`.

Forms and rules to confirm with the teacher are listed in `TODO-CHECK.md`.

## The file for the teacher

`TEACHER-REVIEW.md` lists every exercise and question with its correct answer, the wrong options and the explanation, then the whole word list, and finally the open questions from `TODO-CHECK.md`. It is generated from `data/`, so never edit it by hand:

```sh
node tools/build-review.mjs           # rebuild it
node tools/build-review.mjs --check   # only report whether it is out of date
```

It ends with *Created by Mariana Rita; Last updated on …*. That date is the day the content last changed: rebuilding without changes keeps the old date.

It stays current by itself: a git pre-commit hook in `.githooks/` rebuilds it and adds it to every commit, and `tools/validate.mjs` fails if it is out of date. The same hook also moves the date at the end of this README whenever the README itself is part of a commit, and the date in the site footer whenever the site (`index.html`, `app.js`, `sync.js`, `style.css` or `data/`) changes. Git does not turn hooks on when you clone, so on a new computer run this once in the repo:

```sh
git config core.hooksPath .githooks
```

When the teacher sends corrections, change the item in `data/` (search for the Lithuanian word), commit, and the file follows.

---

*Created by Mariana Rita; Last updated on 8 December 2026*
