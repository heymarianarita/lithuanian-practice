// Builds TEACHER-REVIEW.md: every exercise and question with its correct answer, plus the word list,
// for the teacher to correct. Run: node tools/build-review.mjs   (--check: exit 1 if the file is out of date)
// The pre-commit hook in .githooks runs this, so the file follows every content change.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const OUT = path.join(root, 'TEACHER-REVIEW.md');

function load() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const ctx = { window: {} };
  vm.createContext(ctx);
  for (const [, f] of html.matchAll(/<script src="(data\/[^"]+)"/g)) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  return ctx.window;
}

const esc = s => String(s).replace(/[\\*_`|]/g, '\\$&').replace(/</g, '&lt;');
const md = s => String(s)
  .replace(/[\\*_`|]/g, '\\$&')
  .replace(/<\/?b>|<\/?strong>/g, '**')
  .replace(/<\/?i>|<\/?em>/g, '*')
  .replace(/<br\s*\/?>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const list = xs => xs.map(esc).join(', ');

function item(q, n) {
  const ans = q.answer != null ? q.answer : q.answers ? q.answers[0] : '';
  const gap = q.q && q.q.split('___').length === 2;
  // Choice items show every option, with the wrong ones crossed out.
  const shown = ['mcq', 'choose', 'tf'].includes(q.type)
    ? [`**${esc(ans)}**`].concat(q.options.filter(o => o !== ans).map(o => `~~${esc(o)}~~`)).join(' / ')
    : `**${esc(ans)}**`;
  let line;
  switch (q.type) {
    case 'pair': line = `${md(q.q)} ↔ **${esc(ans)}**`; break;
    case 'odd': line = `Odd one out: **${esc(ans)}** (the others: ${list(q.options.filter(o => o !== ans))})`; break;
    case 'tf': line = `${md(q.q)} → ${shown}`; break;
    case 'clue': line = `${md(q.q)} → **${esc(ans)}**`; break;
    case 'order': line = `“${md(q.q)}” → **${esc(ans)}**`; break;
    case 'match': line = `${md(q.q)} ` + q.pairs.map(([l, r]) => `${esc(l)} = **${esc(r)}**`).join('; '); break;
    default: line = gap ? md(q.q.replace('___', '\u0000')).replace('\u0000', shown) : `${md(q.q)} → ${shown}`;
  }
  const also = (q.answers && q.answers.length > 1 ? q.answers.slice(1) : []).concat(q.typeAlts || []);
  return `${n}. ${line}${also.length ? ` (also accepted: ${list(also)})` : ''}`;
}

export function render() {
  const W = load();
  const Q = W.LT_QUESTIONS, EX = W.LT_EXERCISES, AREAS = W.LT_AREAS, GROUPS = W.LT_GROUP_DEFS, VOCAB = W.LT_VOCAB || [];
  const CH = W.LT_CHAPTERS, TOPICS = W.LT_TOPICS;
  const chNo = t => (CH.find(c => c.id === t.chapter) || { no: 99 }).no;
  const loose = Q.filter(q => !q.ex);
  const words = VOCAB.reduce((s, c) => s + c.words.length, 0);
  const END = W.LT_ENDINGS || { forms: [], nouns: [], adjectives: [] };
  const out = [];
  const p = (...xs) => out.push(...xs);

  p('# Lithuanian A1.1 practice site: content for review',
    '',
    'Everything the practice site asks, shown with the answer it accepts as correct. Please mark anything that is wrong, unnatural, or outside the A1.1 course (chapters 1 to 7).',
    '',
    `- **Part 1: Exercises** (${EX.length} exercises, ${Q.length - loose.length} items), in the style of the workbook. These make up the mock test.`,
    `- **Part 2: Question bank** (${loose.length} questions), used in practice by topic.`,
    `- **Part 3: Word list** (${words} words), English → Lithuanian, for the vocabulary drill.`,
    `- **Part 4: Endings tables** (${END.nouns.length} nouns, ${END.adjectives.length} adjectives), for the endings drill.`,
    '- **Part 5: Open questions**: forms and rules I was not sure about.',
    '',
    'Each item shows the correct answer in **bold**. Where the learner chooses, the wrong options are ~~crossed out~~: they should all be wrong.',
    '');

  // Exercises are numbered in the order they appear here; Part 4 refers to them by that number.
  const ordered = GROUPS.flatMap(g => AREAS.filter(x => x.group === g.id).flatMap(a => EX.filter(e => e.area === a.id)));
  const exNo = new Map(ordered.map((e, i) => [e.id, i + 1]));
  const num = id => { if (!exNo.has(id)) throw new Error(`TODO-CHECK.md mentions an unknown exercise: ${id}`); return exNo.get(id); };

  p('## Part 1: Exercises', '');
  for (const g of GROUPS) {
    for (const a of AREAS.filter(x => x.group === g.id)) {
      const exs = EX.filter(e => e.area === a.id);
      if (!exs.length) continue;
      p(`### ${g.title} (${g.en}): ${a.title}`, '');
      for (const e of exs) {
        const theme = (TOPICS.find(t => t.id === e.topic) || { title: '' }).title;
        p(`#### ${theme ? md(theme) + ': ' : ''}Exercise ${num(e.id)}. ${md(e.instr)}`, '', `*${md(e.gloss)}*`, '');
        if (e.bank) p(`Word bank: ${list(e.bank)}`, '');
        if (e.text) p(`> ${md(e.text)}`, '');
        e.items.forEach((q, i) => p(item(q, i + 1)));
        p('');
      }
    }
  }

  p('## Part 2: Question bank', '');
  const topics = TOPICS.slice().sort((x, y) => chNo(x) - chNo(y));
  for (const c of CH) {
    const ts = topics.filter(t => t.chapter === c.id && loose.some(q => q.topic === t.id));
    if (!ts.length) continue;
    p(`### ${c.no} skyrius${c.lt ? ': ' + c.lt : ''} (${c.en})`, '');
    for (const t of ts) {
      p(`#### ${md(t.title)}`, '');
      loose.filter(q => q.topic === t.id).forEach((q, i) => p(item(q, i + 1)));
      p('');
    }
  }

  p('## Part 3: Word list', '',
    'The drill shows the English and the learner types or picks the Lithuanian. Where several answers are listed, the first is shown as the answer and the others are also accepted.', '');
  for (const c of VOCAB) {
    p(`### ${md(c.title)}`, '', '| English | Lietuviškai |', '| --- | --- |');
    for (const [en, lt] of c.words) p(`| ${esc(en)} | ${[].concat(lt).map(esc).join(' / ')} |`);
    p('');
  }

  const todo = fs.readFileSync(path.join(root, 'TODO-CHECK.md'), 'utf8')
    .replace(/^# .*\n+/, '')
    .replace(/^(#+) /gm, '##$1 ')
    .replace(/___/g, '\\_\\_\\_')
    .replace(/`([gz]-[a-z]+-\d+)` to `([gz]-[a-z]+-\d+)`/g, (_, a, b) => `Exercises ${num(a)} to ${num(b)}`)
    .replace(/`([gz]-[a-z]+-\d+)`/g, (_, a) => `Exercise ${num(a)}`);
  p('## Part 4: Endings tables', '',
    'The endings drill gives a noun (or an adjective and a noun) and a question, and asks for the form. Every form it asks for is in these tables. A dash means the form is not asked (for example Kur? for people). Adjectives are asked only in three forms, and always with a noun of the right kind (adults, family, children, pets, places, food), so the phrases make sense.', '');
  const kindName = { person: 'Adults', family: 'Family', child: 'Children', pet: 'Pets', place: 'Places', food: 'Food', dish: 'Dishes' };
  for (const k of Object.keys(kindName)) {
    const ns = END.nouns.filter(n => n.kind === k);
    if (!ns.length) continue;
    p(`### Nouns: ${kindName[k]}`, '', `| | ${END.forms.map(f => f.label).join(' | ')} |`, `| --- | ${END.forms.map(() => '---').join(' | ')} |`);
    for (const n of ns) p(`| ${esc(n.en)} (${n.g === 'm' ? 'm.' : 'f.'}) | ${n.f.map(x => (x ? esc(x) : '–')).join(' | ')} |`);
    p('');
  }
  p('### Adjectives', '', '| | Kas? one (m.) | Ką? one (m.) | Kas? more (m.) | Kas? one (f.) | Ką? one (f.) | Kas? more (f.) | Used with |', '| --- | --- | --- | --- | --- | --- | --- | --- |');
  for (const a of END.adjectives) p(`| ${esc(a.en)} | ${a.m.concat(a.f).map(esc).join(' | ')} | ${a.kinds.map(k => kindName[k].toLowerCase()).join(', ')} |`);
  p('');
  p('## Part 5: Open questions', '', todo.trim(), '');
  return out.join('\n');
}

// The footer date only moves when the content above it changes, so the file does not go stale overnight.
const FOOTER = /\n---\n\n\*Created by Mariana Rita; Last updated on [^*]+\*\n$/;
const footer = date => `\n---\n\n*Created by Mariana Rita; Last updated on ${date}*\n`;
const today = () => new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const readOld = () => (fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '');
export const isCurrent = () => { const old = readOld(); return FOOTER.test(old) && old.replace(FOOTER, '') === render(); };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const body = render();
  const old = readOld();
  if (process.argv.includes('--check')) {
    if (!isCurrent()) { console.error('TEACHER-REVIEW.md is out of date. Run: node tools/build-review.mjs'); process.exit(1); }
    console.log('TEACHER-REVIEW.md is up to date.');
  } else {
    const text = isCurrent() ? old : body + footer(today());
    fs.writeFileSync(OUT, text);
    console.log(old === text ? 'TEACHER-REVIEW.md unchanged.' : 'TEACHER-REVIEW.md updated.');
  }
}
