// End-to-end check of the site. Run from this folder: npm install, then `npm test` (RUNS=5 npm test for more rounds).
// Mock tests are random, so every run draws a different set of exercises.
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const URL = pathToFileURL(path.join(root, 'index.html')).href;
const OUT = path.join(root, 'tests', 'output');
const RUNS = Number(process.env.RUNS || 3);
fs.mkdirSync(OUT, { recursive: true });

let failures = 0;
const ok = (cond, msg) => { if (cond) console.log('  ✓ ' + msg); else { failures++; console.log('  ✗ ' + msg); } };

async function newPage(browser, width = 1000) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('dialog', d => d.accept());
  page.on('pageerror', e => page.errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text() + (m.location().url || ''))) page.errors.push('console: ' + m.text()); });
  page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)/.test(r.url())) page.errors.push('request failed: ' + r.url()); });
  await page.goto(URL);
  return page;
}

const qData = (page, id) => page.evaluate(i => {
  const q = window.LT_QUESTIONS.find(x => x.id === i);
  return q && JSON.parse(JSON.stringify(q));
}, id);

// how: 'right' | 'wrong' | 'skip'
async function answerItem(page, li, q, how) {
  if (how === 'skip') return;
  const right = how === 'right';
  const t = q.type;
  if (t === 'pair') {
    const sel = li.locator('select');
    const opts = await sel.locator('option').evaluateAll(os => os.map(o => o.value).filter(Boolean));
    const pick = right ? q.answer : opts.find(v => v !== q.answer);
    await sel.selectOption(pick);
  } else if (['mcq', 'choose', 'odd', 'tf'].includes(t)) {
    const val = right ? q.answer : q.options.find(o => o !== q.answer);
    await li.evaluate((el, v) => { [...el.querySelectorAll('input[type=radio]')].find(i => i.value === v).click(); }, val);
  } else if (t === 'fill' || t === 'clue') {
    await li.locator('input.fill').fill(right ? q.answers[0] : 'xyz');
  } else if (t === 'order') {
    let words = q.answers[0].replace(/[.!?]+$/, '').split(' ');
    if (!right) words = words.slice().reverse();
    if (!right && q.answers.some(a => a.replace(/[.!?]+$/, '').toLowerCase() === words.join(' ').toLowerCase())) words = [words[1], words[0], ...words.slice(2)];
    for (const w of words) await li.locator('.bank button.tile', { hasText: new RegExp(`^${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`) }).first().click();
  } else if (t === 'match') {
    const sels = li.locator('select');
    const n = await sels.count();
    for (let i = 0; i < n; i++) await sels.nth(i).selectOption(q.pairs[right ? i : (i + 1) % n][1]);
  }
}

async function answerPage(page, decide) {
  const items = page.locator('li.item');
  const n = await items.count();
  const info = [];
  for (let i = 0; i < n; i++) {
    const li = items.nth(i);
    const q = await qData(page, await li.getAttribute('data-qid'));
    const how = decide(q);
    await answerItem(page, li, q, how);
    info.push({ q, how });
  }
  return info;
}

async function runMock(page, decide, label, shots) {
  await page.goto(URL + '#/');
  await page.getByRole('button', { name: /Take a mock test/ }).click();
  await page.waitForSelector('.exercise');
  const pages = await page.locator('.dots button').count();
  const all = [];
  for (let p = 0; p < pages; p++) {
    if (shots && p < 3) await page.screenshot({ path: path.join(OUT, `${label}-page${p + 1}.png`), fullPage: true });
    const info = await answerPage(page, decide);
    all.push(...info);
    // Go back once and forward again on the second page: answers must survive.
    if (p === 1 && info.some(x => x.how !== 'skip')) {
      await page.getByRole('button', { name: 'Previous' }).click();
      await page.getByRole('button', { name: 'Next exercise' }).click();
      const kept = await page.locator('.dots button').nth(1).getAttribute('class');
      ok(/done|part/.test(kept), `${label}: answers kept after going back and forward`);
    }
    const finish = page.getByRole('button', { name: 'Finish and see score' });
    if (await finish.count()) await finish.click(); else await page.getByRole('button', { name: 'Next exercise' }).click();
  }
  await page.waitForSelector('.result-head');
  return { all, pages };
}

async function checkMockShape(label, all, pages, page) {
  const g = all.filter(x => x.q.group === 'gramatika').length, z = all.filter(x => x.q.group === 'zodynas').length;
  const cfg = await page.evaluate(() => window.LT_APP);
  const wantG = Math.round(cfg.MOCK_ITEMS * cfg.MOCK_GRAMMAR_SHARE);
  ok(all.length === cfg.MOCK_ITEMS, `${label}: ${all.length} items (want ${cfg.MOCK_ITEMS})`);
  ok(g === wantG && z === cfg.MOCK_ITEMS - wantG, `${label}: Gramatika ${g} / Žodynas ${z} (want ${wantG} / ${cfg.MOCK_ITEMS - wantG})`);
  ok(pages >= cfg.MOCK_EXERCISES && pages <= cfg.MOCK_EXERCISES + 2, `${label}: ${pages} exercises`);
  ok(new Set(all.map(x => x.q.id)).size === all.length, `${label}: no repeated items`);
}

async function run(browser, r) {
  console.log(`\nRun ${r + 1} of ${RUNS}`);
  const page = await newPage(browser);
  const shots = r === 0;

  // Unit check of the "weaker" threshold.
  const units = await page.evaluate(() => {
    const f = window.LT_APP.groupReading;
    return [
      f({ zodynas: [9, 10], gramatika: [8, 10] }, {}).kind,      // 90 vs 80: gap 10 → weaker
      f({ zodynas: [90, 100], gramatika: [81, 100] }, {}).kind,  // gap 9 → balanced
      f({ gramatika: [3, 4] }, {}).kind
    ];
  });
  ok(units.join() === 'weaker,balanced,single', `threshold logic: ${units.join(', ')}`);

  // Home
  ok(await page.locator('h2', { hasText: 'Žodynas' }).count() === 1 && await page.locator('h2', { hasText: 'Gramatika' }).count() === 1, 'home lists Žodynas and Gramatika');
  ok(/days until the final test|tomorrow|today/.test(await page.locator('.lede').first().innerText()), 'countdown shown');

  // 1. Gramatika right, Žodynas wrong → Žodynas weaker
  let m = await runMock(page, q => (q.group === 'gramatika' ? 'right' : 'wrong'), 'mockA', shots);
  await checkMockShape('mock A', m.all, m.pages, page);
  let v = await page.locator('.verdict').innerText();
  ok(/Žodynas is your weaker side/.test(v), 'mock A: says Žodynas is weaker');
  ok(/based on \d+ question/.test(v), 'mock A: lowest area labelled "based on N questions"');
  ok(await page.locator('.next a[href^="#/revise/"]').count() > 0 && await page.locator('.next button', { hasText: 'Practise' }).count() === 1, 'mock A: next steps with revision links and a practice button');
  ok(/100%/.test(await page.locator('.gbar.gramatika').innerText()) && /0%/.test(await page.locator('.gbar.zodynas').innerText()), 'mock A: bars show numbers');
  const mistakes = await page.locator('details.review').count();
  ok(mistakes === 16, `mock A: ${mistakes} mistakes listed`);
  ok(await page.locator('details.review .why').count() === mistakes && await page.locator('details.review .rev a').count() === mistakes, 'mock A: every mistake has an explanation and a revision link');
  if (shots) await page.screenshot({ path: path.join(OUT, 'results-weaker.png'), fullPage: true });

  // 2. Retry loop: first pass wrong, later passes right
  await page.getByRole('button', { name: 'Practise the items I missed' }).click();
  await page.waitForSelector('.exercise');
  const seenWrong = new Set();
  let pagesDone = 0;
  while (await page.locator('.exercise').count() && pagesDone < 60) {
    const info = await answerPage(page, q => (seenWrong.has(q.id) ? 'right' : (seenWrong.add(q.id), 'wrong')));
    await page.getByRole('button', { name: 'Check answers' }).click();
    if (pagesDone === 0) {
      const fb = page.locator('.fb.bad').first();
      ok(await fb.locator('em').count() && await fb.locator('.ans').count() && await fb.locator('.why').count(), 'retry: wrong answer shows your answer, correct answer and why');
      ok(await fb.locator('a[target="_blank"]').count() === 1, 'retry: revision link opens in a new tab');
      if (shots) await page.screenshot({ path: path.join(OUT, 'retry-feedback.png'), fullPage: true });
    }
    pagesDone++;
    const next = page.locator('#next');
    const label = await next.innerText();
    await next.click();
    if (label === 'See results') break;
    void info;
  }
  await page.waitForSelector('.result-head');
  ok(/first try/.test(await page.locator('.result-head').innerText()), `retry: finished after ${pagesDone} pages, scored on first try`);
  ok(/^0 out of/.test(await page.locator('.result-head h1').innerText()), 'retry: first-try score is 0 when every first try was wrong');

  // 3. All right → balanced
  m = await runMock(page, () => 'right', 'mockB', false);
  await checkMockShape('mock B', m.all, m.pages, page);
  v = await page.locator('.verdict').innerText();
  ok(/^Balanced/.test(v), 'mock B: all right → Balanced');
  const allRight = /40 out of 40/.test(await page.locator('.result-head h1').innerText());
  ok(allRight, 'mock B: 40 out of 40');
  if (!allRight) console.log('    marked wrong:', await page.locator('details.review').allInnerTexts());
  ok(/Same as|Up|Down/.test(await page.locator('.result-head').innerText()), 'mock B: compares with previous mock test');

  // 4. Gramatika wrong, Žodynas right → Gramatika weaker; leave a page empty to exercise the "unanswered" confirm
  m = await runMock(page, q => (q.group === 'gramatika' ? 'skip' : 'right'), 'mockC', false);
  v = await page.locator('.verdict').innerText();
  ok(/Gramatika is your weaker side/.test(v), 'mock C: says Gramatika is weaker');
  ok(/Lowest area inside Gramatika/.test(v), 'mock C: names the lowest Gramatika area');

  // 5. Practice with typing: Cases area, on-screen letter keys
  await page.goto(URL + '#/');
  await page.getByRole('button', { name: 'Practise Cases', exact: true }).click();
  await page.waitForSelector('.exercise');
  for (let k = 0; k < 10 && !(await page.locator('input.fill').count()); k++) {
    await answerPage(page, () => 'right');
    await page.getByRole('button', { name: 'Check answers' }).click();
    const label = await page.locator('#next').innerText();
    await page.locator('#next').click();
    if (label === 'See results') { await page.goto(URL + '#/'); await page.getByRole('button', { name: 'Practise Cases', exact: true }).click(); }
    await page.waitForSelector('.exercise');
  }
  const input = page.locator('input.fill').last();
  await input.click();
  await input.fill('Palang');
  await page.getByRole('button', { name: 'Insert ą' }).click();
  await page.getByRole('button', { name: 'Insert ė' }).click();
  ok((await input.inputValue()) === 'Palangąė', 'letter keys insert ą and ė into the box in use');
  ok(await input.evaluate(el => !!el.closest('li.item').querySelector('.dia')), 'letter keys sit under the box in use');
  if (shots) await page.screenshot({ path: path.join(OUT, 'practice-keys.png'), fullPage: true });
  await answerPage(page, () => 'right');
  await page.getByRole('button', { name: 'Check answers' }).click();
  ok(await page.locator('.fb.ok').count() === await page.locator('li.item').count(), 'practice: all right → every item says Correct');
  ok(/right on this page/.test(await page.locator('.page-score').innerText()), 'practice: page score shown');

  // Spelling leniency: a missing mark mid-word passes with a note; on the last letter (the case ending) it fails.
  const spell = await page.evaluate(() => {
    const { check } = window.LT_APP;
    const find = a => window.LT_QUESTIONS.find(x => x.type === 'fill' && x.answers[0] === a);
    const pal = find('Palangą'), nera = find('nėra'), letter = window.LT_QUESTIONS.find(x => x.strict);
    return [check(pal, 'Palanga').ok, check(pal, 'Palangą').ok, check(nera, 'nera').ok, !!check(nera, 'nera').note, check(letter, 'c').ok];
  });
  ok(spell.join() === 'false,true,true,true,false', `spelling rules (ending strict, mid-word lenient, letter items strict): ${spell.join(', ')}`);

  // 6. History
  await page.goto(URL + '#/history');
  const attempts = await page.locator('table.tbl.wide tbody tr').count();
  ok(attempts >= 4, `history: ${attempts} attempts in the table`);
  ok(await page.locator('.chart svg polyline.ln-o').count() === 1 && await page.locator('.chart svg polyline.ln-z').count() === 1 && await page.locator('.chart svg polyline.ln-g').count() === 1, 'history: overall, Žodynas and Gramatika lines');
  ok(await page.locator('.chart svg .mk-p').count() >= 1, 'history: practice rounds as hollow points');
  ok(/All attempts combined/.test(await page.locator('#lt-h').innerText()) && await page.locator('#lt-h ~ .verdict, .groups .verdict').count() >= 1, 'history: long-term reading shown');
  const stored = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('ltA1.')));
  ok(stored.every(k => k.endsWith('.v2')) && stored.includes('ltA1.history.v2'), 'storage keys are .v2');
  const dl = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export backup' }).click();
  const file = await (await dl).path();
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  ok(data.version === 2 && data.history.length === attempts && data.history.every(e => e.byGroup && e.byArea && e.byTopic), 'export: version 2 with per-group, area and topic tallies');
  if (shots) await page.screenshot({ path: path.join(OUT, 'history.png'), fullPage: true });

  // 7. Revision cards
  const topics = await page.evaluate(() => window.LT_TOPICS.map(t => [t.id, t.title]));
  let cardsOk = 0;
  for (const [id, title] of topics) {
    await page.goto(URL + '#/revise/' + id);
    if ((await page.locator('h1').innerText()) === title && await page.locator('.card.prose').count()) cardsOk++;
  }
  ok(cardsOk === topics.length, `revise: ${cardsOk} of ${topics.length} cards open`);

  ok(page.errors.length === 0, 'no console errors' + (page.errors.length ? ': ' + page.errors.slice(0, 3).join(' | ') : ''));
  await page.context().close();

  // 8. Phone width
  const phone = await newPage(browser, 390);
  const overflow = async name => {
    const w = await phone.evaluate(() => document.documentElement.scrollWidth);
    ok(w <= 390, `phone 390px: ${name} fits (${w}px)`);
  };
  await overflow('home');
  await phone.getByRole('button', { name: /Take a mock test/ }).click();
  await phone.waitForSelector('.exercise');
  const phonePages = await phone.locator('.dots button').count();
  for (let p = 0; p < phonePages; p++) {
    await overflow(`mock exercise ${p + 1}`);
    if (shots && p < 4) await phone.screenshot({ path: path.join(OUT, `phone-ex${p + 1}.png`), fullPage: true });
    await answerPage(phone, q => (q.group === 'zodynas' ? 'right' : 'wrong'));
    const finish = phone.getByRole('button', { name: 'Finish and see score' });
    if (await finish.count()) { await finish.click(); break; }
    await phone.getByRole('button', { name: 'Next exercise' }).click();
  }
  await phone.waitForSelector('.result-head');
  await overflow('results');
  if (shots) await phone.screenshot({ path: path.join(OUT, 'phone-results.png'), fullPage: true });
  await phone.goto(URL + '#/history');
  await overflow('history');
  if (shots) await phone.screenshot({ path: path.join(OUT, 'phone-history.png'), fullPage: true });
  ok(phone.errors.length === 0, 'phone: no console errors' + (phone.errors.length ? ': ' + phone.errors.slice(0, 3).join(' | ') : ''));
  await phone.context().close();
}

const browser = await chromium.launch();
try {
  for (let r = 0; r < RUNS; r++) await run(browser, r);
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
