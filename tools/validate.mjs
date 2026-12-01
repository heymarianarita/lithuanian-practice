// Checks the question data. Run: node tools/validate.mjs
// Fails (exit code 1) on missing tags, unknown topics/areas, duplicate ids, answers not in the options,
// missing explanations, or an area with fewer than MIN_EXERCISES exercises.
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
  if ((q.typeAlts || q.typeHint) && !gap) err(q, 'typeAlts / typeHint only apply to mcq or choose items with a ___ gap');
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

const loose = Q.filter(q => !q.ex).length;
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
