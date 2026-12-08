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

// Keep the tests offline: sync is switched off unless a test brings its own stand-in.
function noSync() { Object.defineProperty(window, 'LT_SYNC_CONFIG', { get: () => ({}), set: () => {} }); }

async function newPage(browser, width = 1000, init = noSync) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  await page.addInitScript(() => { window.LT_AUTO_NEXT_MS = 0; });   // the flows click Continue themselves
  if (init) await page.addInitScript(init);
  page.errors = [];
  page.on('dialog', d => d.accept());
  page.on('pageerror', e => page.errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.(googleapis|gstatic)/.test(m.text() + (m.location().url || ''))) page.errors.push('console: ' + m.text()); });
  page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)/.test(r.url())) page.errors.push('request failed: ' + r.url()); });
  await page.goto(URL);
  return page;
}

const qData = (page, id) => page.evaluate(i => {
  const q = window.LT_QUESTIONS.find(x => x.id === i) || window.LT_APP.item(i);
  return q && JSON.parse(JSON.stringify(q));
}, id);

// how: 'right' | 'wrong' | 'skip'
async function answerItem(page, li, q, how) {
  if (how === 'skip') return;
  const right = how === 'right';
  const t = q.type;
  if (['mcq', 'choose'].includes(t) && await li.locator('input.fill').count()) {
    await li.locator('input.fill').fill(right ? q.answer : 'xyz');
  } else if (['mcq', 'choose', 'odd', 'tf', 'pair'].includes(t)) {
    await li.evaluate((el, [ans, right]) => {
      const radios = [...el.querySelectorAll('input[type=radio]')];
      (right ? radios.find(i => i.value === ans) : radios.find(i => i.value !== ans)).click();
    }, [q.answer, right]);
  } else if (t === 'fill' || t === 'clue') {
    await li.locator('input.fill').fill(right ? q.answers[0] : 'xyz');
  } else if (t === 'order' && await li.locator('input.fill').count()) {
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

// Answers the item on screen; returns { q, how }.
async function answerCurrent(page, decide) {
  const li = page.locator('.step .item');
  const q = await qData(page, await li.getAttribute('data-qid'));
  const how = decide(q);
  await answerItem(page, li, q, how);
  return { q, how };
}
const hasAnswer = page => page.locator('.step .item').evaluate(el =>
  !!el.querySelector('input[type=radio]:checked') || [...el.querySelectorAll('input.fill')].some(i => i.value) || !!el.querySelector('.line .tile') || [...el.querySelectorAll('select')].some(s => s.value));

const startMock = async (page, feedback = 'end') => {
  await page.goto(URL + '#/');
  await page.locator(`.mode input[name="fbmode"][value="${feedback}"]`).check();
  await page.getByRole('button', { name: /^Start (the|a new) mock test$/ }).click();
  await page.waitForSelector('.step');
};

async function runMock(page, decide, label, shots) {
  await startMock(page);
  const total = await page.locator('.ov-b').count();
  const pages = await page.locator('.ov-ex').count();
  const all = [];
  for (let i = 0; i < total; i++) {
    if (shots && i < 3) await page.screenshot({ path: path.join(OUT, `${label}-item${i + 1}.png`), fullPage: true });
    const info = await answerCurrent(page, decide);
    all.push(info);
    // Go back once and forward again: answers must survive both ways.
    if (i === 1) {
      const had = all[0].how !== 'skip';
      await page.getByRole('button', { name: 'Back' }).click();
      ok((await hasAnswer(page)) === had, `${label}: going back shows the earlier answer`);
      await page.locator('#next').click();
      ok((await hasAnswer(page)) === (info.how !== 'skip'), `${label}: answer kept after going back and forward`);
    }
    await page.locator('#next').click();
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
  const want = await page.evaluate(skip => ({ topics: [...new Set(window.LT_QUESTIONS.map(q => q.topic))].filter(t => !skip.includes(t)), areas: window.LT_AREAS.map(a => a.id) }), cfg.MOCK_SKIP_TOPICS);
  const missT = want.topics.filter(t => !all.some(x => x.q.topic === t)), missA = want.areas.filter(a => !all.some(x => x.q.area === a));
  ok(!missT.length && !missA.length, `${label}: every topic and area appears (missing: ${missT.concat(missA).join(', ') || 'none'})`);
  ok(!all.some(x => cfg.MOCK_SKIP_TOPICS.includes(x.q.topic)), `${label}: no items from topics left out of the exam (${cfg.MOCK_SKIP_TOPICS.join(', ')})`);
  ok(pages >= 6 && pages <= 18, `${label}: ${pages} exercises`);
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

  // Home: mock test first, plan empty until a mock exists
  ok((await page.locator('#hero-h').innerText()) === 'Find out where you stand', 'home: first visit invites a mock test');
  ok(await page.locator('.plan .plan-list').count() === 0, 'home: no plan before the first mock test');
  ok(await page.locator('.home-more a[href="#/practise"]').count() === 1 && await page.locator('.grp-grid').count() === 0, 'home: the topics live in Practise, with a link to it');

  // 1. Gramatika right, Žodynas wrong → Žodynas weaker
  let m = await runMock(page, q => (q.group === 'gramatika' ? 'right' : 'wrong'), 'mockA', shots);
  await checkMockShape('mock A', m.all, m.pages, page);
  let v = await page.locator('.verdict').innerText();
  ok(/Žodynas is your weaker side/.test(v), 'mock A: says Žodynas is weaker');
  ok(/based on \d+ question/.test(v), 'mock A: lowest area labelled "based on N questions"');
  ok(await page.locator('.next a[href^="#/revise/"]').count() > 0 && await page.locator('.next button', { hasText: 'Practise' }).count() === 1, 'mock A: next steps with revision links and a practice button');
  ok(/100%/.test(await page.locator('.gbar.gramatika').innerText()) && /0%/.test(await page.locator('.gbar.zodynas').innerText()), 'mock A: bars show numbers');
  const cfgA = await page.evaluate(() => window.LT_APP);
  const wantZ = cfgA.MOCK_ITEMS - Math.round(cfgA.MOCK_ITEMS * cfgA.MOCK_GRAMMAR_SHARE);
  const wantPct = Math.round(100 * (cfgA.MOCK_ITEMS - wantZ) / cfgA.MOCK_ITEMS);
  const mistakes = await page.locator('details.review').count();
  ok(mistakes === wantZ, `mock A: ${mistakes} mistakes listed (want ${wantZ})`);
  ok(await page.locator('details.review .why').count() === mistakes && await page.locator('details.review .rev a').count() === mistakes, 'mock A: every mistake has an explanation and a revision link');
  if (shots) await page.screenshot({ path: path.join(OUT, 'results-weaker.png'), fullPage: true });

  // Home now shows the last mock and a plan built from it
  await page.getByRole('button', { name: 'See your practice plan' }).click();
  await page.waitForSelector('.hero.last');
  ok(new RegExp(`^${wantPct}%`).test(await page.locator('#hero-h').innerText()) && await page.getByRole('button', { name: `Practise your ${wantZ} mistakes` }).count() === 1, `home: the result leads, and the main button is the ${wantZ} mistakes`);
  const rows = await page.locator('.plan .plan-list .prow').allInnerTexts();
  ok(rows.length >= 1 && rows.every(r => /Žodynas · 0 of \d+ right last time/.test(r) || /Weak spots/.test(r)), 'home plan: then the weakest areas (all Žodynas here)');
  ok(/Žodynas is your weaker side/.test(await page.locator('.last').innerText()), 'home: last mock card names the weaker side');
  if (shots) await page.screenshot({ path: path.join(OUT, 'home-plan.png'), fullPage: true });

  // 2. Retry loop from the plan: first try wrong, later tries right
  await page.getByRole('button', { name: `Practise your ${wantZ} mistakes` }).click();
  await page.waitForSelector('.step');
  const seenWrong = new Set();
  let steps = 0;
  while (steps < 120) {
    await answerCurrent(page, q => (seenWrong.has(q.id) ? 'right' : (seenWrong.add(q.id), 'wrong')));
    await page.locator('#check').click();
    if (steps === 0) {
      const fb = page.locator('.bar.fb.bad');
      ok(await fb.locator('.yours em').count() && await fb.locator('.ans').count() && await fb.locator('.why').count(), 'retry: wrong answer shows your answer, correct answer and why');
      ok(await fb.locator('a[target="_blank"]').count() === 1, 'retry: revision link opens in a new tab');
      ok(/comes back later/.test(await fb.innerText()), 'retry: says the item comes back');
      if (shots) await page.screenshot({ path: path.join(OUT, 'retry-feedback.png') });
    }
    steps++;
    const label = await page.locator('#next').innerText();
    await page.locator('#next').click();
    if (label === 'See results') break;
  }
  await page.waitForSelector('.result-head');
  ok(/first try/.test(await page.locator('.result-head').innerText()), `retry: finished after ${steps} screens, scored on first try`);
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

  // 4a. Mock test with feedback after each answer: Check, feedback, Continue; scored on the first answer
  await startMock(page, 'each');
  ok(await page.locator('.ov-b').count() === 0 && await page.locator('#check').count() === 1, 'mock D (feedback after each answer): Check button, no jump grid');
  const dAll = [];
  let dPages = 0, dFeedbackOk = 0;
  for (let k = 0; k < 60; k++) {
    dPages = Math.max(dPages, parseInt(await page.locator('.ex-tag').innerText(), 10));
    const info = await answerCurrent(page, q => (q.group === 'zodynas' ? 'right' : 'wrong'));
    dAll.push(info);
    await page.locator('#check').click();
    const bad = info.q.group !== 'zodynas';
    if (bad ? await page.locator('.bar.fb.bad .why').count() && await page.locator('.bar.fb.bad a[target="_blank"]').count()
      : await page.locator('.bar.fb.ok').count()) dFeedbackOk++;
    const label = await page.locator('#next').innerText();
    await page.locator('#next').click();
    if (label === 'See results') break;
  }
  ok(dFeedbackOk === dAll.length, `mock D: ${dFeedbackOk} of ${dAll.length} items showed feedback straight away (wrong ones with why and a revision link)`);
  await page.waitForSelector('.result-head');
  await checkMockShape('mock D', dAll, dPages, page);
  ok(/Gramatika is your weaker side/.test(await page.locator('.verdict').innerText()), 'mock D: says Gramatika is weaker');
  await page.goto(URL + '#/');
  await page.locator('.mode input[name="fbmode"][value="end"]').check();

  // 4b. "Type the answer" switch: gap items are typed when on, chosen when off
  const gapItem = async on => {
    await page.goto(URL + '#/practise/topics');
    await page.locator(`.mode input[value="${on ? 'type' : 'choose'}"]`).check();
    await startArea(page, 'Pronouns and questions');
    await page.waitForSelector('.step');
    for (let k = 0; k < 20; k++) {
      const q = await qData(page, await page.locator('.step .item').getAttribute('data-qid'));
      if (['choose', 'mcq'].includes(q.type) && q.q.includes('___') && !q.noType) return { typed: await page.locator('.step input.fill').count() === 1, instr: await page.locator('#ex-h').innerText() };
      await answerCurrent(page, () => 'right');
      await page.locator('#check').click();
      if ((await page.locator('#next').innerText()) === 'See results') return null;
      await page.locator('#next').click();
    }
    return null;
  };
  const typedOn = await gapItem(true);
  if (typedOn) {
    ok(typedOn.typed && /^Įrašykite/.test(typedOn.instr), 'typing on: a gap item asks you to type, with an Įrašykite instruction');
    if (shots) await page.screenshot({ path: path.join(OUT, 'typed-gap.png') });
    const typedOff = await gapItem(false);
    if (typedOff) ok(!typedOff.typed && /^Pasirinkite/.test(typedOff.instr), `typing off: the same kind of item shows choices again (${typedOff.instr})`);
    else ok(true, 'typing off: no gap item came up in this round (skipped)');
    await page.goto(URL + '#/');
    await page.locator('.mode input[value="type"]').check();
  } else ok(true, 'no typeable gap item came up in this round (skipped switch check)');

  // 5. Practice with typing: Cases area, on-screen letter keys, keyboard number keys
  const startCases = async () => {
    await page.goto(URL + '#/practise/topics');
    await startArea(page, 'Cases');
    await page.waitForSelector('.step');
  };
  await startCases();
  ok(await page.locator('#check').isDisabled(), 'practice: Check is disabled until you answer');
  for (let k = 0; k < 30 && !(await page.locator('.step input.fill').count()); k++) {
    await answerCurrent(page, () => 'right');
    await page.locator('#check').click();
    const label = await page.locator('#next').innerText();
    await page.locator('#next').click();
    if (label === 'See results') await startCases();
    await page.waitForSelector('.step');
  }
  const input = page.locator('.step input.fill');
  await input.click();
  await input.fill('Palang');
  await page.getByRole('button', { name: 'Insert ą' }).click();
  await page.getByRole('button', { name: 'Insert ė' }).click();
  ok((await input.inputValue()) === 'Palangąė', 'letter keys insert ą and ė');
  if (shots) await page.screenshot({ path: path.join(OUT, 'practice-keys.png') });
  await answerCurrent(page, () => 'right');
  await input.press('Enter');
  ok(await page.locator('.bar.fb.ok').count() === 1, 'practice: Enter checks, right answer says Correct');
  if (shots) await page.screenshot({ path: path.join(OUT, 'practice-correct.png') });
  await page.keyboard.press('Enter');
  await page.waitForSelector('.step, .result-head');
  if (await page.locator('.step .opt').count()) {
    await page.locator('#ex-h').focus();
    await page.keyboard.press('2');
    ok(await page.locator('.step .opt').nth(1).evaluate(l => l.querySelector('input').checked), 'practice: number key 2 picks the second answer');
  }

  // A right answer moves on by itself; a wrong one waits for Continue.
  await startCases();
  await page.evaluate(() => { window.LT_AUTO_NEXT_MS = 300; });
  const firstId = await page.locator('.step .item').getAttribute('data-qid');
  await answerCurrent(page, () => 'right');
  await page.locator('#check').click();
  const moved = await page.waitForFunction(id => { const el = document.querySelector('.step .item'); return el && el.dataset.qid !== id; }, firstId, { timeout: 3000 }).then(() => true, () => false);
  ok(moved, 'practice: a right answer moves on to the next item by itself');
  const secondId = await page.locator('.step .item').getAttribute('data-qid');
  await answerCurrent(page, () => 'wrong');
  await page.locator('#check').click();
  await page.waitForTimeout(800);
  ok(await page.locator('.step .item').getAttribute('data-qid') === secondId && await page.locator('.bar.fb.bad #next').count() === 1, 'practice: a wrong answer stays until you click Continue');
  await page.evaluate(() => { window.LT_AUTO_NEXT_MS = 0; });

  // Spelling leniency: a missing mark mid-word passes with a note; on the last letter (the case ending) it fails.
  const spell = await page.evaluate(() => {
    const { check } = window.LT_APP;
    const find = a => window.LT_QUESTIONS.find(x => x.type === 'fill' && x.answers[0] === a);
    const pal = find('Palangą'), nera = find('nėra');
    return [check(pal, 'Palanga').ok, check(pal, 'Palangą').ok, check(nera, 'nera').ok, !!check(nera, 'nera').note];
  });
  ok(spell.join() === 'false,true,true,true', `spelling rules (ending strict, mid-word lenient): ${spell.join(', ')}`);

  // 6. History
  await page.goto(URL + '#/progress');
  const attempts = await page.evaluate(() => JSON.parse(localStorage.getItem('ltA1.history.v2')).length);
  ok(attempts >= 4, `history: ${attempts} attempts stored`);
  ok(await page.locator('#app table').count() === 0, 'history: no attempts table');
  ok(/numbers/.test(await page.locator('.groups .gbar.zodynas .gbar-s').innerText()) && /cases/.test(await page.locator('.groups .gbar.gramatika .gbar-s').innerText()), 'history: group bars list the areas they cover');
  const chartDay = await page.evaluate(() => {
    const svg = document.querySelector('.chart svg');
    return { o: svg.querySelectorAll('.mk-o').length, z: svg.querySelectorAll('.mk-z').length, g: svg.querySelectorAll('.mk-g').length, x: [...svg.querySelectorAll('.xlab')].map(t => t.textContent) };
  });
  ok(chartDay.o === 1 && chartDay.z === 1 && chartDay.g === 1 && chartDay.x.length === 1 && /\d/.test(chartDay.x[0]), `history: one point per line for today, dated on the axis (${chartDay.x})`);
  const multiDay = await page.evaluate(() => {
    const e = (t, z, g) => ({ t, mode: 'practice', correct: z[0] + g[0], total: z[1] + g[1], byGroup: { zodynas: z, gramatika: g } });
    const days = window.LT_APP.dailyScores([e('2026-12-01T09:00:00', [1, 2], [3, 4]), e('2026-12-01T18:00:00', [1, 2], [0, 0]), e('2026-12-03T10:00:00', [4, 4], [2, 4]), { t: '2026-12-04T10:00:00', mode: 'words', correct: 7, total: 10, byGroup: {} }]);
    return days.map(d => `${d.z.join('/')} ${d.g.join('/')} ${d.o.join('/')}`).join(' | ');
  });
  ok(multiDay === '2/4 3/4 5/8 | 4/4 2/4 6/8 | 0/0 0/0 7/10', `history: attempts add up per day, drill-only days count for overall (${multiDay})`);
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

  // Sign-in is off until sync-config.js is filled in
  await page.goto(URL + '#/account');
  ok((await page.locator('h1').innerText()) === 'My progress' && await page.locator('.nav a[aria-current="page"]').innerText() === 'Progress', 'old #/account and #/history links open My progress');
  ok(/not switched on yet/.test(await page.locator('#app').innerText()), 'account: explains that sign-in is not set up');
  const merge = await page.evaluate(() => {
    const m = window.LT_APP.mergeData;
    const e = id => ({ id, mode: 'mock', total: 1, correct: 1 });
    const a = { version: 2, history: [e(1), e(2)], stats: { x: { seen: 2, correct: 1, last: 5 } }, settings: { strict: false }, settingsAt: 10, resetAt: 0 };
    const b = { version: 2, history: [e(2), e(3)], stats: { x: { seen: 3, correct: 3, last: 4 }, y: { seen: 1, correct: 0, last: 1 } }, settings: { strict: true }, settingsAt: 20, resetAt: 0 };
    const r1 = m(a, b);
    const r2 = m(a, Object.assign({}, b, { resetAt: 3 }));
    return [r1.history.map(x => x.id).join(), r1.stats.x.seen, r1.settings.strict, r2.history.map(x => x.id).join(), Object.keys(r2.stats).join()];
  });
  ok(merge.join('|') === '1,2,3|3|true|3|x', `sync merge rules (${merge.join('|')})`);
  const typedSentence = await page.evaluate(() => {
    const q = window.LT_APP.item('g-sen-1-1'), c = window.LT_APP.check;
    return [c(q, q.answers[0]).ok, c(q, q.answers[0].replace(/^Mano /, 'mano ')).ok, c(q, 'xyz').ok, c(q, q.answers[0].split(' ')).ok];
  });
  ok(typedSentence.join() === 'true,true,false,true', `typed sentence is marked like tiles (${typedSentence})`);
  const formalYou = await page.evaluate(() => {
    const q = window.LT_APP.item('g-sen-1-2'), c = window.LT_APP.check;
    return [c(q, 'Ar jūs kalbate lietuviškai?').ok, c(q, 'Ar kalbate lietuviškai?').ok, c(q, 'Ar jūs kalbi lietuviškai?').ok];
  });
  ok(formalYou.join() === 'true,true,false', `typed "you" accepts the jūs form too (${formalYou})`);

  ok(page.errors.length === 0, 'no console errors' + (page.errors.length ? ': ' + page.errors.slice(0, 3).join(' | ') : ''));
  await page.context().close();

  await syncFlow(browser, shots);
  await wordFlow(browser, shots);
  await endingsFlow(browser, shots);

  // 8. Phone width
  const phone = await newPage(browser, 390);
  const overflow = async name => {
    const w = await phone.evaluate(() => document.documentElement.scrollWidth);
    ok(w <= 390, `phone 390px: ${name} fits (${w}px)`);
  };
  await overflow('home');
  await phone.locator('.mode input[name="fbmode"][value="end"]').check();
  await phone.getByRole('button', { name: /^Start (the|a new) mock test$/ }).click();
  await phone.waitForSelector('.step');
  const phoneTotal = await phone.locator('.ov-b').count();
  for (let i = 0; i < phoneTotal; i++) {
    if (i % 5 === 0) await overflow(`mock item ${i + 1}`);
    if (shots && i < 4) await phone.screenshot({ path: path.join(OUT, `phone-item${i + 1}.png`) });
    await answerCurrent(phone, q => (q.group === 'zodynas' ? 'right' : 'wrong'));
    await phone.locator('#next').click();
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

// Practise → Topic: tick one area only and start.
async function startArea(page, title) {
  await page.waitForSelector('#prac-start');
  await page.getByRole('button', { name: 'Clear' }).click();
  await page.locator('.grp-sec .cat', { has: page.locator('.cat-t', { hasText: new RegExp('^' + title + '$') }) }).locator('input').check();
  await page.locator('#prac-start').click();
}

// Word drill: English cue, Lithuanian answer, typed and chosen; misses come back and stay first for next time.
async function wordFlow(browser, shots) {
  const page = await newPage(browser);
  await page.goto(URL + '#/');
  await page.locator('.nav a', { hasText: 'Practise' }).click();
  await page.waitForSelector('.ptabs');
  ok((await page.locator('#hero-h').innerText()) === 'Practise by lesson', 'practise: the menu opens Practise by lesson');
  const chapters = await page.locator('.cats .cat').count();
  ok(chapters >= 7, `practise: every chapter is listed (${chapters})`);
  await page.getByRole('button', { name: 'Clear' }).click();
  ok(await page.locator('#prac-start').isDisabled(), 'practise: start is off with no chapter picked');
  await page.locator('.cats .cat').first().locator('input').check();
  await page.locator('#prac-start').click();
  await page.waitForSelector('.step');
  const lessonQ = await qData(page, await page.locator('.step .item').getAttribute('data-qid'));
  const ch1 = await page.evaluate(t => window.LT_TOPICS.find(x => x.id === t).chapter, lessonQ.topic);
  ok(ch1 === 'c1', `practise: a chapter round asks items from that chapter (${lessonQ.topic})`);
  await page.goto(URL + '#/practise');
  await page.locator('.ptabs a', { hasText: 'Topic' }).click();
  await page.waitForSelector('.grp-sec');
  ok((await page.locator('#hero-h').innerText()) === 'Practise by topic', 'practise: Topic tab shows the Žodynas and Gramatika areas');
  await page.locator('.ptabs a', { hasText: 'Words' }).click();
  await page.waitForSelector('#words-start');
  ok((await page.locator('#hero-h').innerText()) === 'Learn the words', 'words: the Words tab opens the word drill page');
  ok((await page.locator('.nav a[aria-current="page"]').innerText()) === 'Practise', 'words: the menu still shows Practise');
  const cats = await page.evaluate(() => window.LT_VOCAB.length);
  ok(await page.locator('.cats .cat').count() === cats, `words: ${cats} groups to pick from`);
  await page.getByRole('button', { name: 'Clear' }).click();
  ok(await page.locator('#words-start').isDisabled(), 'words: start is off with no group picked');
  await page.locator('.cat', { hasText: 'Family and relatives' }).locator('input').check();
  await page.locator('.cat', { hasText: 'Food and drink' }).locator('input').check();
  await page.locator('.mode input[name="wround"][value="10"]').check({ force: true });
  ok((await page.locator('#words-start').innerText()) === 'Start: 10 words', 'words: start button shows the round size');
  if (shots) await page.screenshot({ path: path.join(OUT, 'words-page.png'), fullPage: true });

  // Typed round: first word wrong, the rest right.
  await page.locator('#words-start').click();
  await page.waitForSelector('.step');
  ok(/10 to go/.test(await page.locator('.count').innerText()), 'words: counter shows words to go');
  const head = await page.locator('.exhead').innerText();
  ok(/Parašykite lietuviškai/.test(head) && /(Family and relatives|Food and drink)/.test(head), 'words: typed instruction and the word group in the header');
  let first = null, screens = 0, cats2 = new Set();
  while (await page.locator('.step').count() && screens < 30) {
    screens++;
    const { q } = await answerCurrent(page, q => (first == null || q.id === first.id ? (first ? 'right' : 'wrong') : 'right'));
    ok(q.word && q.type === 'fill', `words: item ${screens} is a typed word (${q.q})`) || null;
    cats2.add(q.cat);
    if (!first) first = q;
    await page.locator('#check').click();
    const fb = page.locator('.bar.fb');
    if (screens === 1) {
      ok(await fb.locator('.ans').count() && await fb.locator('.why').count() && await fb.locator('a[target="_blank"]').count() === 1, 'words: wrong answer shows the right word, a note and a revision link');
      ok(/comes back later/.test(await fb.innerText()), 'words: a missed word comes back');
      if (shots) await page.screenshot({ path: path.join(OUT, 'words-feedback.png') });
    }
    await page.locator('#next').click();
    await page.waitForFunction(() => !document.querySelector('.bar.fb'));
  }
  ok(screens === 11, `words: 10 words plus the missed one again (${screens} screens)`);
  ok([...cats2].every(c => c === 'family' || c === 'food'), 'words: only the picked groups');
  await page.waitForSelector('.result-head');
  ok(/^9 out of 10/.test(await page.locator('.result-head h1').innerText()), 'words: scored on the first try (9 of 10)');
  ok(/By group of words/.test(await page.locator('.groups').innerText()) && await page.locator('.groups .gbar').count() >= 1, 'words: results by group of words');
  ok(await page.getByRole('button', { name: 'Practise the 1 word I missed' }).count() === 1, 'words: offers the missed word');
  if (shots) await page.screenshot({ path: path.join(OUT, 'words-results.png'), fullPage: true });
  const missedFirst = await page.evaluate(id => window.LT_APP.WORDS.find(w => w.id === id) && JSON.parse(localStorage.getItem('ltA1.qstats.v2'))[id].lastWrong, first.id);
  ok(missedFirst === true, 'words: a word missed on the first try stays marked as missed');

  // Choosing round: 4 different options, the answer among them.
  await page.goto(URL + '#/words');
  ok(/Words I keep missing \(1\)/.test(await page.locator('.hero').innerText()), 'words: "Words I keep missing" lists it');
  await page.locator('.mode input[name="mode"][value="choose"]').check({ force: true });
  await page.locator('#words-start').click();
  await page.waitForSelector('.step');
  ok(/Pasirinkite lietuvišką žodį/.test(await page.locator('.exhead').innerText()), 'words: choosing instruction');
  let good = 0, n = 0;
  while (await page.locator('.step').count() && n < 20) {
    n++;
    const li = page.locator('.step .item');
    const q = await qData(page, await li.getAttribute('data-qid'));
    const opts = await li.locator('.opt input').evaluateAll(xs => xs.map(x => x.value));
    if (opts.length === 4 && new Set(opts).size === 4 && opts.includes(q.answer)) good++;
    await answerItem(page, li, q, 'right');
    await page.locator('#check').click();
    await page.locator('#next').click();
    await page.waitForFunction(() => !document.querySelector('.bar.fb'));
  }
  ok(good === n && n === 10, `words: ${good} of ${n} choice screens had 4 different options including the answer`);
  ok(/^10 out of 10/.test(await page.locator('.result-head h1').innerText()), 'words: all right in the choosing round');

  await page.goto(URL + '#/history');
  ok(await page.evaluate(() => JSON.parse(localStorage.getItem('ltA1.history.v2')).filter(e => e.mode === 'words').length) === 2, 'words: rounds saved in history');
  ok(!/Žodynas \(vocabulary\)\s+\d+%/.test(await page.locator('#lt-h').locator('..').innerText()), 'words: rounds stay out of the Žodynas / Gramatika reading');
  ok(page.errors.length === 0, 'words: no console errors' + (page.errors.length ? ': ' + page.errors.slice(0, 3).join(' | ') : ''));
  await page.context().close();

  const phone = await newPage(browser, 390);
  await phone.goto(URL + '#/words');
  await phone.waitForSelector('#words-start');
  let w = await phone.evaluate(() => document.documentElement.scrollWidth);
  ok(w <= 390, `phone 390px: words page fits (${w}px)`);
  await phone.locator('#words-start').click();
  await phone.waitForSelector('.step');
  w = await phone.evaluate(() => document.documentElement.scrollWidth);
  ok(w <= 390, `phone 390px: word item fits (${w}px)`);
  if (shots) await phone.screenshot({ path: path.join(OUT, 'phone-words.png') });
  await phone.context().close();
}

// Endings drill: noun or adjective + noun in a case; misses come back; choosing offers other endings of the same words.
async function endingsFlow(browser, shots) {
  const page = await newPage(browser);
  await page.goto(URL + '#/practise');
  await page.locator('.ptabs a', { hasText: 'Endings' }).click();
  await page.waitForSelector('#endings-start');
  ok((await page.locator('#hero-h').innerText()) === 'Practise the endings', 'endings: the Endings tab opens the endings page');
  const bad = await page.evaluate(() => window.LT_APP.ENDINGS.filter(e => !e.answer || !e.base || !e.why).length);
  ok(bad === 0, 'endings: every form has a prompt, an answer and a reason');
  await page.getByRole('button', { name: 'Clear' }).click();
  ok(await page.locator('#endings-start').isDisabled(), 'endings: start is off with no question picked');
  await page.locator('.cat', { hasText: 'Kur? one' }).locator('input').check();
  await page.locator('.cat', { hasText: 'Nouns on their own' }).locator('input').uncheck();
  ok(await page.locator('#endings-start').isDisabled(), 'endings: Kur? with adjectives only has nothing to practise');
  await page.locator('.cat', { hasText: 'Nouns on their own' }).locator('input').check();
  await page.locator('.cat', { hasText: 'Ką? one' }).locator('input').check();
  await page.locator('.mode input[name="eround"][value="10"]').check({ force: true });
  ok((await page.locator('#endings-start').innerText()) === 'Start: 10 forms', 'endings: start button shows the round size');
  if (shots) await page.screenshot({ path: path.join(OUT, 'endings-page.png'), fullPage: true });

  await page.locator('#endings-start').click();
  await page.waitForSelector('.step');
  ok(/Parašykite tinkamą formą/.test(await page.locator('.exhead').innerText()), 'endings: typed instruction');
  let first = null, screens = 0, forms = new Set();
  while (await page.locator('.step').count() && screens < 30) {
    screens++;
    const { q } = await answerCurrent(page, q => (first == null || q.id === first.id ? (first ? 'right' : 'wrong') : 'right'));
    forms.add(q.form);
    if (!first) first = q;
    await page.locator('#check').click();
    if (screens === 1) {
      const fb = page.locator('.bar.fb');
      ok(await fb.locator('.why').count() && await fb.locator('a[target="_blank"]').count() === 1, 'endings: a wrong form shows the reason and a revision link');
      if (shots) await page.screenshot({ path: path.join(OUT, 'endings-feedback.png') });
    }
    await page.locator('#next').click();
    await page.waitForFunction(() => !document.querySelector('.bar.fb'));
  }
  ok(screens === 11, `endings: 10 forms plus the missed one again (${screens} screens)`);
  ok([...forms].every(f => f === 'loc' || f === 'acc'), 'endings: only the picked questions');
  await page.waitForSelector('.result-head');
  ok(/^9 out of 10/.test(await page.locator('.result-head h1').innerText()), 'endings: scored on the first try');
  ok(/By question/.test(await page.locator('.groups').innerText()), 'endings: results by question');
  ok(await page.getByRole('button', { name: 'Practise the 1 form I missed' }).count() === 1, 'endings: offers the missed form');
  if (shots) await page.screenshot({ path: path.join(OUT, 'endings-results.png'), fullPage: true });

  await page.goto(URL + '#/endings');
  await page.locator('.mode input[name="mode"][value="choose"]').check({ force: true });
  await page.locator('#endings-start').click();
  await page.waitForSelector('.step');
  let good = 0, n = 0;
  while (await page.locator('.step').count() && n < 20) {
    n++;
    const li = page.locator('.step .item');
    const q = await qData(page, await li.getAttribute('data-qid'));
    const opts = await li.locator('.opt input').evaluateAll(xs => xs.map(x => x.value));
    if (opts.length >= 3 && new Set(opts).size === opts.length && opts.includes(q.answer)) good++;
    await answerItem(page, li, q, 'right');
    await page.locator('#check').click();
    await page.locator('#next').click();
    await page.waitForFunction(() => !document.querySelector('.bar.fb'));
  }
  ok(good === n && n === 10, `endings: ${good} of ${n} choice screens had different options including the answer`);
  ok(page.errors.length === 0, 'endings: no console errors' + (page.errors.length ? ': ' + page.errors.slice(0, 3).join(' | ') : ''));
  await page.context().close();

  const phone = await newPage(browser, 390);
  await phone.goto(URL + '#/endings');
  await phone.waitForSelector('#endings-start');
  let w = await phone.evaluate(() => document.documentElement.scrollWidth);
  ok(w <= 390, `phone 390px: endings page fits (${w}px)`);
  if (shots) await phone.screenshot({ path: path.join(OUT, 'phone-endings.png'), fullPage: true });
  await phone.locator('#endings-start').click();
  await phone.waitForSelector('.step');
  w = await phone.evaluate(() => document.documentElement.scrollWidth);
  ok(w <= 390, `phone 390px: endings item fits (${w}px)`);
  if (shots) await phone.screenshot({ path: path.join(OUT, 'phone-endings-item.png') });
  await phone.context().close();
}

// Sign-in and sync against an in-memory stand-in for Supabase (same interface as sync.js).
function fakeCloud() {
  const cloud = { user: null, sent: null, saves: 0, row: { version: 2, settingsAt: 0, resetAt: 0, stats: {}, settings: { strict: false, typeGaps: true },
    history: [{ id: 1000, t: '2026-11-20T10:00:00.000Z', mode: 'mock', label: 'Mock test', total: 40, correct: 30, pct: 75, secs: 600, missed: [],
      byGroup: { zodynas: [12, 16], gramatika: [18, 24] }, byArea: {}, byTopic: {} }] } };
  const listeners = [];
  const copy = x => JSON.parse(JSON.stringify(x));
  const fake = {
    configured: true,
    google: true,
    googleHere: false,
    linkHere: true,
    urlError: () => '',
    signInWithGoogle: async () => { cloud.google = true; },
    user: async () => cloud.user,
    onAuth: async cb => { listeners.push(cb); setTimeout(() => cb(cloud.user, 'INITIAL_SESSION'), 0); },
    sendCode: async email => { cloud.sent = email; },
    verifyCode: async (email, code) => {
      if (code !== '123456') throw new Error('Token has expired or is invalid');
      cloud.user = { id: 'u1', email };
      setTimeout(() => listeners.forEach(f => f(cloud.user, 'SIGNED_IN')), 0);
      return cloud.user;
    },
    signOut: async () => { cloud.user = null; listeners.forEach(f => f(null, 'SIGNED_OUT')); },
    load: async () => copy(cloud.row),
    save: async b => { cloud.saves++; cloud.row = copy(b); }
  };
  window.__cloud = cloud;
  Object.defineProperty(window, 'LT_SYNC', { get: () => fake, set: () => {} });
}

async function syncFlow(browser, shots) {
  const page = await newPage(browser, 1000, fakeCloud);
  const cloud = () => page.evaluate(() => window.__cloud);
  await page.goto(URL + '#/account');
  const gBtn = page.getByRole('button', { name: 'Continue with Google' });
  ok(await gBtn.isDisabled(), 'sync: Google button is off when the site is opened as a file');
  await page.evaluate(() => { window.LT_SYNC.googleHere = true; location.hash = '#/history'; });
  await page.goto(URL + '#/account');
  await page.evaluate(() => { window.LT_SYNC.googleHere = true; location.hash = '#/'; location.hash = '#/account'; });
  await page.waitForSelector('.btn.google:not([disabled])');
  await page.getByRole('button', { name: 'Continue with Google' }).click();
  await page.waitForFunction(() => window.__cloud.google === true, null, { timeout: 3000 }).catch(() => {});
  ok((await cloud()).google === true, 'sync: Google button starts Google sign-in');
  ok(await page.locator('#signin-pill', { hasText: 'Sign in' }).count() === 1, 'sync: the header shows a Sign in button while signed out');
  ok(await page.locator('.nav a[data-nav="progress"]').isHidden(), 'sync: the Progress tab is hidden while signed out');
  if (shots) await page.screenshot({ path: path.join(OUT, 'account-google.png') });
  await page.locator('#acc-email').fill('not-an-email');
  await page.getByRole('button', { name: 'Email me a sign-in link' }).click();
  ok(/Enter your email/.test(await page.locator('#app').innerText()), 'sync: rejects a bad email');
  await page.locator('#acc-email').fill('mariana@example.com');
  await page.getByRole('button', { name: 'Email me a sign-in link' }).click();
  await page.waitForSelector('.code-alt');
  ok(/Check your email/.test(await page.locator('#app').innerText()), 'sync: tells you to click the link in this browser');
  await page.locator('.code-alt summary').click();
  ok((await cloud()).sent === 'mariana@example.com', 'sync: code requested for the email');
  if (shots) await page.screenshot({ path: path.join(OUT, 'account-code.png') });
  await page.locator('#acc-code').fill('111111');
  await page.getByRole('button', { name: 'Sign in with the code' }).click();
  await page.waitForSelector('[role="alert"]');
  ok(/invalid/i.test(await page.locator('[role="alert"]').innerText()), 'sync: wrong code shows the error');
  await page.locator('#acc-code').fill('123456');
  await page.getByRole('button', { name: 'Sign in with the code' }).click();
  await page.waitForFunction(() => /Synced at/.test((document.getElementById('sync-status') || {}).textContent || ''));
  ok(/Signed in as mariana@example.com/.test(await page.locator('#acct-box').innerText()), 'sync: signed in');
  ok(await page.locator('#signin-pill').count() === 0, 'sync: the Sign in button goes away after signing in');
  ok(await page.locator('.nav a[data-nav="progress"]').isVisible(), 'sync: the Progress tab shows once signed in');
  const localLen = await page.evaluate(() => JSON.parse(localStorage.getItem('ltA1.history.v2')).length);
  ok(localLen === 1, `sync: attempt from the other device arrived (${localLen})`);
  if (shots) await page.screenshot({ path: path.join(OUT, 'account-signed-in.png') });

  await page.goto(URL + '#/');
  await page.locator('.mode input[value="choose"]').first().check();
  await page.waitForFunction(() => window.__cloud.row.settings.typeGaps === false, null, { timeout: 5000 }).catch(() => {});
  ok((await cloud()).row.settings.typeGaps === false, 'sync: a settings change reaches the account');

  await page.goto(URL + '#/history');
  await page.getByRole('button', { name: 'Delete all data' }).click();
  await page.waitForFunction(() => window.__cloud.row.history.length === 0, null, { timeout: 5000 }).catch(() => {});
  const c = await cloud();
  ok(c.row.history.length === 0 && c.row.resetAt > 0, 'sync: "Delete all data" clears the account too');

  await page.goto(URL + '#/account');
  await page.getByRole('button', { name: 'Sign out' }).click();
  await page.waitForSelector('#acc-email');
  ok(await page.locator('#acct-box #acc-email').count() === 1, 'sync: signed out');
  ok(await page.locator('#signin-pill').count() === 1, 'sync: the Sign in button is back after signing out');
  ok(page.errors.length === 0, 'sync: no console errors' + (page.errors.length ? ': ' + page.errors.slice(0, 3).join(' | ') : ''));
  await page.context().close();
}

const browser = await chromium.launch();
try {
  for (let r = 0; r < RUNS; r++) await run(browser, r);
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed.` : '\nAll checks passed.');
process.exit(failures ? 1 : 0);
