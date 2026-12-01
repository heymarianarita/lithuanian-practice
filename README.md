# Lithuanian A1.1 practice

A static website: plain HTML, CSS and JavaScript. No build step, no backend.
Final test date and question counts are set at the top of `app.js`.

## Put it on GitHub Pages

1. Create a new repository on GitHub (public is fine).
2. Upload everything in this folder, keeping the `data` folder next to `index.html`.
3. In the repository go to **Settings → Pages**. Under "Build and deployment" choose
   **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

You can also double-click `index.html` to run it locally.

## How it works

- **Mock test**: 30 questions mixed from every topic, no feedback until the end. You can go back and change answers.
- **Practice by topic / Weak spots**: you find out straight away whether you were right, and why.
- **After a test**: the results page lists every mistake with an explanation, links to the revision card for each weak topic, and a button to practise exactly the questions you missed (plus a few fresh ones). Missed questions come back until you get them right.
- **History**: every attempt is saved with date, score, time and the topics you missed, shown as a chart and a table.

## Your scores

Scores are saved in your browser (`localStorage`), so they stay on the device and browser you used.
They do not sync between your phone and laptop. Use **History → Export backup** to save a file,
and **Import backup** to load it somewhere else.

## Adding or fixing questions

Questions live in `data/questions-1.js` and `data/questions-2.js`. Each line is one question:

```js
m('buti', 'Prompt', 'correct answer', ['wrong 1', 'wrong 2', 'wrong 3'], `Why it is right`);   // multiple choice
f('verbs', 'Aš ___ Vilniuje. (gyventi)', 'gyvenu', `Why`);                                      // type the answer
f('verbs', 'Prompt', ['accepted 1', 'accepted 2'], `Why`);                                       // several accepted answers
o('motion', 'Build the sentence: …', ['Aš einu į banką', 'Į banką aš einu'], `Why`);             // word order
x('days', 'Match …', [['pirmadienis', 'Monday'], ['antradienis', 'Tuesday']], `Why`);            // matching
```

The first word is the topic id. Topic ids, revision cards and chapter groups are in `data/topics.js`.
The "why" text may use `<b>` and `<i>`.

To add Lesson 15 or anything new: add questions to the end of `questions-2.js`, and edit or add a card in `topics.js`.
Changing a question's wording gives it a new identity, so its old stats are forgotten.
