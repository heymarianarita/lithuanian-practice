// Checks the question data. Run: node tools/validate.mjs
// Fails (exit code 1) on missing tags, unknown topics/areas, duplicate ids, answers not in the options,
// missing explanations, an area with fewer than MIN_EXERCISES exercises, or a stale TEACHER-REVIEW.md.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const MIN_EXERCISES = 2;
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const dataFiles = [...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m => m[1]);

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of dataFiles) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const W = ctx.window;

const Q = W.LT_QUESTIONS || [], EX = W.LT_EXERCISES || [], TOPICS = W.LT_TOPICS || [], AREAS = W.LT_AREAS || [], GROUPS = W.LT_GROUP_DEFS || [];
const topicIds = new Set(TOPICS.map(t => t.id));
const areaById = Object.fromEntries(AREAS.map(a => [a.id, a]));
const groupIds = new Set(GROUPS.map(g => g.id));
const errors = [];
const err = (q, msg) => errors.push(`${q.id || '(no id)'}: ${msg}${q.q ? `  [${String(q.q).slice(0, 60)}]` : ''}`);

const seen = new Set();
const MC = new Set(['mcq', 'choose', 'odd', 'tf']);
for (const q of Q) {
  if (seen.has(q.id)) err(q, 'duplicate id'); seen.add(q.id);
  if (!topicIds.has(q.topic)) err(q, `unknown topic "${q.topic}"`);
  if (!groupIds.has(q.group)) err(q, `missing or unknown group "${q.group}"`);
  const a = areaById[q.area];
  if (!a) err(q, `missing or unknown area "${q.area}"`);
  else if (a.group !== q.group) err(q, `area "${q.area}" belongs to ${a.group}, item says ${q.group}`);
  if (!q.why || !String(q.why).trim()) err(q, 'missing "why" explanation');
  if (q.badType) err(q, `unknown type "${q.badType}"`);
  if (MC.has(q.type)) {
    if (!q.options || !q.options.includes(q.answer)) err(q, 'answer not in options');
    if (new Set(q.options).size !== q.options.length) err(q, 'duplicate options');
    if (q.options.length < 2) err(q, 'fewer than 2 options');
  }
  if (q.type === 'choose' && !q.q.includes('___')) err(q, 'choose item has no ___ blank');
  if (q.type === 'pair' && (!q.pool || !q.pool.includes(q.answer))) err(q, 'pair answer not in pool');
  if (q.type === 'pair' && new Set(q.pool).size !== q.pool.length) err(q, 'pair pool has duplicate right sides');
  if ((q.type === 'fill' || q.type === 'clue' || q.type === 'order') && !(q.answers && q.answers.length && q.answers.every(s => s && s.trim()))) err(q, 'no accepted answers');
  if (q.type === 'order') {
    const words = s => s.replace(/[.!?,]/g, '').trim().split(/\s+/).map(w => w.toLowerCase()).sort().join(' ');
    const base = words(q.answers[0]);
    q.answers.forEach(alt => { if (words(alt) !== base) err(q, `order alternative uses different words: "${alt}"`); });
  }
  if (q.type === 'match' && !(Array.isArray(q.pairs) && q.pairs.length >= 2)) err(q, 'match needs pairs');
  const gap = (q.type === 'mcq' || q.type === 'choose') && q.q && q.q.includes('___');
  if (q.typeHint && !gap) err(q, 'typeHint only applies to mcq or choose items with a ___ gap');
  if (q.typeAlts && !gap && q.type !== 'order') err(q, 'typeAlts only apply to order items, or mcq or choose items with a ___ gap');
  if (q.typeAlts && (q.typeAlts.includes(q.answer) || new Set(q.typeAlts).size !== q.typeAlts.length)) err(q, 'typeAlts repeat the answer or each other');
  if (gap && (q.q.match(/___/g) || []).length > 1 && !q.noType) err(q, 'typed gap items need exactly one ___');
  if (q.type === 'match' && new Set(q.pairs.map(p => p[1])).size !== q.pairs.length) err(q, 'match has duplicate right sides');
}

const exIds = new Set();
for (const e of EX) {
  if (exIds.has(e.id)) errors.push(`${e.id}: duplicate exercise id`); exIds.add(e.id);
  if (!e.instr || !e.gloss) errors.push(`${e.id}: exercise needs instr (Lithuanian) and gloss (English)`);
  if (!areaById[e.area] || areaById[e.area].group !== e.group) errors.push(`${e.id}: exercise area/group mismatch`);
  if (e.items.length < 3 || e.items.length > 8) errors.push(`${e.id}: has ${e.items.length} items (want 3 to 8)`);
  if (e.items.some(i => i.type === 'tf') && !e.text) errors.push(`${e.id}: true/false items need a text`);
}

const perArea = {};
for (const a of AREAS) perArea[a.id] = { ex: 0, items: 0 };
EX.forEach(e => { if (perArea[e.area]) perArea[e.area].ex++; });
Q.forEach(q => { if (perArea[q.area]) perArea[q.area].items++; });
for (const a of AREAS) if (perArea[a.id].ex < MIN_EXERCISES) errors.push(`area ${a.id}: only ${perArea[a.id].ex} exercises (need ${MIN_EXERCISES})`);

// Word drill (data/vocab.js)
const VOCAB = W.LT_VOCAB || [];
const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const wordIds = new Set(), catIds = new Set();
let wordCount = 0;
for (const c of VOCAB) {
  if (catIds.has(c.id)) errors.push(`vocab ${c.id}: duplicate group id`); catIds.add(c.id);
  if (!c.title || !topicIds.has(c.topic)) errors.push(`vocab ${c.id}: needs a title and a known topic`);
  if (!Array.isArray(c.words) || c.words.length < 4) errors.push(`vocab ${c.id}: needs at least 4 words (so there are wrong options to choose from)`);
  for (const w of c.words || []) {
    wordCount++;
    const [en, lt, note, topic] = w;
    const id = `w-${c.id}-${slug(String(en))}`;
    const where = `vocab ${c.id} "${en}"`;
    if (!en || !String(en).trim()) errors.push(`${where}: missing English cue`);
    if (wordIds.has(id)) errors.push(`${where}: duplicate English cue in this group`); wordIds.add(id);
    const lts = [].concat(lt);
    if (!lts.length || lts.some(x => typeof x !== 'string' || !x.trim() || x !== x.trim() || /\s{2}/.test(x))) errors.push(`${where}: bad Lithuanian answer(s)`);
    if (new Set(lts).size !== lts.length) errors.push(`${where}: repeated answer`);
    if (topic && !topicIds.has(topic)) errors.push(`${where}: unknown topic "${topic}"`);
    if (w.length > 4 || (note != null && typeof note !== 'string')) errors.push(`${where}: expected [en, lt, note?, topic?]`);
  }
}

// Endings drill (data/endings.js): every table has the right number of forms, written cleanly.
const END = W.LT_ENDINGS || { forms: [], nouns: [], adjectives: [] };
const kinds = new Set(END.nouns.map(n => n.kind));
const clean = x => typeof x === 'string' && x.trim() === x && /^[a-ząčęėįšųūž]+$/.test(x);
const endIds = new Set();
for (const n of END.nouns) {
  const where = `endings noun "${n.f && n.f[0]}"`;
  if (!['m', 'f'].includes(n.g) || !n.en || !n.kind) errors.push(`${where}: needs g ('m' or 'f'), en and kind`);
  if (!Array.isArray(n.f) || n.f.length !== END.forms.length || !n.f[0]) errors.push(`${where}: needs ${END.forms.length} forms, the first one filled`);
  else if (n.f.some(x => x !== null && !clean(x))) errors.push(`${where}: a form has odd characters or spaces`);
  if (endIds.has(n.f[0])) errors.push(`${where}: listed twice`); endIds.add(n.f[0]);
}
for (const a of END.adjectives) {
  const where = `endings adjective "${a.m && a.m[0]}"`;
  if (![a.m, a.f].every(x => Array.isArray(x) && x.length === 3 && x.every(clean))) errors.push(`${where}: needs 3 masculine and 3 feminine forms`);
  if (!a.en || !Array.isArray(a.kinds) || !a.kinds.length || a.kinds.some(k => !kinds.has(k))) errors.push(`${where}: needs en and kinds from: ${[...kinds].join(', ')}`);
}

const { isCurrent } = await import('./build-review.mjs');
if (!isCurrent()) errors.push('TEACHER-REVIEW.md is out of date: run node tools/build-review.mjs');

const loose = Q.filter(q => !q.ex).length;
console.log(`Word drill: ${wordCount} words in ${VOCAB.length} groups.`);
console.log(`Endings drill: ${END.nouns.length} nouns, ${END.adjectives.length} adjectives.`);
console.log(`Loaded ${dataFiles.length} data files: ${Q.length} items (${loose} loose, ${Q.length - loose} in ${EX.length} exercises), ${TOPICS.length} topics.`);
for (const g of GROUPS) {
  const n = Q.filter(q => q.group === g.id).length;
  console.log(`\n${g.title} (${n} items)`);
  for (const a of AREAS.filter(x => x.group === g.id)) console.log(`  ${a.id.padEnd(12)} ${String(perArea[a.id].items).padStart(4)} items  ${perArea[a.id].ex} exercises`);
}
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('\nAll checks passed.');
