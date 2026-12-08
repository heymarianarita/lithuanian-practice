/* Lithuanian A1.1 practice (v2). Plain JavaScript, no build step, no backend.
   Scores live in this browser's localStorage. Use Export on the Progress page to back them up. */
(function () {
  'use strict';

  /* ---------- configuration ---------- */
  const MOCK_ITEMS = 40;                     // items in a mock test (every topic and area appears at least once)
  const MOCK_GRAMMAR_SHARE = 0.4;            // share of mock items from Gramatika; the rest is Žodynas
  const MOCK_SKIP_TOPICS = ['future', 'plural']; // not in the exam (teacher, lesson 23): practice only
  const WEAKER_GAP = 10;                     // points between the groups before one is called "weaker"
  const PRACTICE_SIZE = 12;                  // items in a practice round (area or topic)
  const WEAK_SIZE = 15;                      // items in a weak-spots round
  const RETRY_EXTRA = 6;                     // fresh items added to a retry round
  const PAGE_MAX = { match: 2, order: 4 };   // items per page for loose questions (others: DEFAULT_PAGE_MAX)
  const DEFAULT_PAGE_MAX = 6;
  const MOCK_PAGE_MAX = 8;                   // loose questions per page in a mock test (mixed topics, one instruction)
  const WORD_ROUNDS = [10, 20, 0];           // word drill round lengths (0 = every selected word)
  const WORD_ROUND_DEFAULT = 20;
  const WORD_OPTIONS = 4;                    // answers to choose from in a word drill (choosing mode)
  const WORD_PAGE_MAX = 8;                   // words per exercise screen in a word drill (and the endings drill)
  const END_ROUNDS = [10, 20, 30];           // endings drill round lengths
  const END_ROUND_DEFAULT = 20;
  const AUTO_NEXT_MS = 1100;                 // after a right answer, move on by itself after this pause (0 = wait for Continue)
  const autoNextMs = () => (typeof window.LT_AUTO_NEXT_MS === 'number' ? window.LT_AUTO_NEXT_MS : AUTO_NEXT_MS);
  const KEYS = { hist: 'ltA1.history.v2', stats: 'ltA1.qstats.v2', set: 'ltA1.settings.v2', sync: 'ltA1.sync.v2' };

  /* ---------- data ---------- */
  const QUESTIONS = window.LT_QUESTIONS || [];
  const EXERCISES = window.LT_EXERCISES || [];
  const TOPICS = window.LT_TOPICS || [];
  const CHAPTERS = window.LT_CHAPTERS || [];
  const GROUPS = window.LT_GROUP_DEFS || [];
  const AREAS = window.LT_AREAS || [];
  const chapterNo = t => { const c = CHAPTERS.find(x => x.id === t.chapter); return c ? c.no : 99; };
  TOPICS.sort((a, b) => chapterNo(a) - chapterNo(b));   // Revise order and Previous / Next follow the book
  const topicById = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const chapterTitle = c => `${c.no} skyrius${c.lt ? ': ' + c.lt : ''}`;
  const qById = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
  const exById = Object.fromEntries(EXERCISES.map(e => [e.id, e]));
  const areaById = Object.fromEntries(AREAS.map(a => [a.id, a]));
  const groupById = Object.fromEntries(GROUPS.map(g => [g.id, g]));
  const topicTitle = id => (topicById[id] ? topicById[id].title : id);
  const areaTitle = id => (areaById[id] ? areaById[id].title : id);
  const groupName = id => (groupById[id] ? `${groupById[id].title} (${groupById[id].en})` : id);
  const areasOf = g => AREAS.filter(a => a.group === g);

  const WORD_CATS = window.LT_VOCAB || [];
  const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const WORDS = WORD_CATS.flatMap(c => c.words.map(([en, lt, note, topic]) =>
    ({ id: `w-${c.id}-${slug(en)}`, cat: c.id, en, lt: [].concat(lt), note: note || '', topic: topic || c.topic })));
  const catById = Object.fromEntries(WORD_CATS.map(c => [c.id, c]));
  const wordById = Object.fromEntries(WORDS.map(w => [w.id, w]));
  const END = window.LT_ENDINGS || { forms: [], nouns: [], adjectives: [] };
  const END_FORMS = END.forms;
  const END_FORM = Object.fromEntries(END_FORMS.map(f => [f.id, f]));
  const END_ADJ_FORMS = ['nom', 'acc', 'nomPl'];         // the only adjective forms in the course
  const END_TOPIC = { gen: 'genitive', acc: 'accusative', loc: 'locative', nomPl: 'plural', accPl: 'caseforms', locPl: 'caseforms' };
  const ENDINGS = (() => {
    const out = [];
    const fi = id => END_FORMS.findIndex(f => f.id === id);
    const gender = n => (n.g === 'm' ? 'masculine' : 'feminine');
    const what = f => `<b>${f.q}</b> ${f.more ? 'more than one' : 'one'}`;
    END.nouns.forEach(n => {
      const others = n.f.filter(Boolean);
      END_FORMS.forEach((f, i) => {
        if (f.id === 'nom' || !n.f[i]) return;
        out.push({
          id: `e-${slug(n.f[0])}-${f.id}`, form: f.id, adj: false, base: n.f[0], answer: n.f[i], near: () => shuffle(others), topic: END_TOPIC[f.id],
          why: `${what(f)}: <i>${n.f[0]}</i> (${n.en}, ${gender(n)}) → <b>${n.f[i]}</b>.`
        });
      });
    });
    END.adjectives.forEach(a => END.nouns.filter(n => a.kinds.includes(n.kind)).forEach(n => {
      const nounAt = k => n.f[fi(END_ADJ_FORMS[k])];
      const near = [];
      [0, 1, 2].forEach(j => { if (nounAt(j)) [0, 1, 2].forEach(k => ['m', 'f'].forEach(g => near.push(`${a[g][k]} ${nounAt(j)}`))); });
      END_ADJ_FORMS.forEach((fid, k) => {
        const f = END_FORM[fid];
        if (!nounAt(k) || (fid === 'nom' && n.g === 'm')) return;   // masculine Kas? one is the prompt itself
        const answer = `${a[n.g][k]} ${nounAt(k)}`;
        const sameNoun = near.filter(x => x.endsWith(' ' + nounAt(k)) && x !== answer);
        out.push({
          id: `e-${slug(a.m[0])}-${slug(n.f[0])}-${fid}`, form: fid, adj: true, base: `${a.m[0]} + ${n.f[0]}`, answer, topic: 'adjectives',
          near: () => shuffle(sameNoun).slice(0, 2).concat(shuffle(near.filter(x => !x.endsWith(' ' + nounAt(k))))),
          why: `${what(f)}: <i>${n.f[0]}</i> (${n.en}) is ${gender(n)}, so the adjective is ${gender(n)} too, in the same case and number → <b>${answer}</b>. ` +
            `<i>${a.m[0]}</i> (${a.en}) for Kas?, Ką?, Kas? more than one: ${a.m.join(', ')} (masculine) · ${a.f.join(', ')} (feminine).`
        });
      });
    }));
    return out;
  })();
  const endById = Object.fromEntries(ENDINGS.map(e => [e.id, e]));
  const END_KINDS = [
    { id: 'noun', title: 'Nouns on their own', sub: 'brolis → Ką? (more than one) → brolius' },
    { id: 'adj', title: 'Adjective + noun', sub: 'gražus + sesuo → Ką? (one) → gražią seserį' }
  ];
  const endLabel = (kinds, forms) => (kinds.length === 1 ? (kinds[0] === 'adj' ? 'adjective + noun' : 'nouns') : 'nouns and adjectives') +
    (forms.length === END_FORMS.length ? '' : ', ' + (forms.length <= 2 ? forms.map(f => END_FORM[f] ? END_FORM[f].label : f).join(', ') : plural(forms.length, 'form')));
  const catsLabel = ids => (ids.length === WORD_CATS.length ? 'all groups' : ids.length <= 2 ? ids.map(c => catById[c] ? catById[c].title : c).join(', ') : plural(ids.length, 'group'));

  const TYPE_INSTR = {
    mcq: ['Pasirinkite tinkamą atsakymą.', 'Choose the right answer.'],
    choose: ['Pasirinkite tinkamą žodį.', 'Choose the right word.'],
    odd: ['Raskite žodį, kuris netinka.', 'Find the word that does not belong.'],
    tf: ['Teisingas ar neteisingas?', 'True or false?'],
    fill: ['Parašykite tinkamą formą.', 'Write the right word or form.'],
    clue: ['Atspėkite žodį.', 'Guess the word from the clue.'],
    pair: ['Sujunkite.', 'Match the pairs.'],
    match: ['Sujunkite.', 'Match the pairs.'],
    order: ['Sudėkite žodžius į sakinį.', 'Put the words in order.']
  };
  const CHOICE_TYPES = new Set(['mcq', 'choose', 'odd', 'tf', 'pair']);
  const TEXT_TYPES = new Set(['fill', 'clue']);

  /* ---------- storage (falls back to memory if the browser blocks it) ---------- */
  const mem = {};
  let storageOK = true;
  try { localStorage.setItem('ltA1.test', '1'); localStorage.removeItem('ltA1.test'); } catch (e) { storageOK = false; }
  const store = {
    get(k, d) {
      try { const v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) { /* ignore */ }
      return k in mem ? mem[k] : d;
    },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };

  let history = store.get(KEYS.hist, []);
  let stats = store.get(KEYS.stats, {});
  let settings = Object.assign({ strict: false, typeGaps: true, mockAtEnd: false }, store.get(KEYS.set, {}));
  // settingsAt: when settings last changed (newer wins on sync); resetAt: "Delete all data" time,
  // so attempts and item stats from before it are dropped on every device.
  let syncMeta = Object.assign({ settingsAt: 0, resetAt: 0 }, store.get(KEYS.sync, {}));
  let session = null;

  const saveAll = () => {
    store.set(KEYS.hist, history); store.set(KEYS.stats, stats); store.set(KEYS.set, settings); store.set(KEYS.sync, syncMeta);
  };
  const saveSettings = () => { syncMeta.settingsAt = Date.now(); saveAll(); queueSync(); };

  /* ---------- sign-in and sync (optional, see sync.js) ---------- */
  const SYNC = window.LT_SYNC || { configured: false };
  const acct = { user: null, status: 'idle', at: null, error: '' };   // status: idle | syncing | ok | error

  const blob = () => ({ version: 2, history, stats, settings, settingsAt: syncMeta.settingsAt, resetAt: syncMeta.resetAt });

  // Attempts are merged by id. For an item's stats the device that has seen it more often wins,
  // so practice on two devices between syncs can undercount, but never double-counts.
  function mergeData(a, b) {
    if (!b || b.version !== 2) return a;
    const resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
    const byId = new Map();
    [].concat(a.history || [], b.history || []).forEach(e => { if (e.id >= resetAt && !byId.has(e.id)) byId.set(e.id, e); });
    const mergedStats = {};
    [a.stats || {}, b.stats || {}].forEach(src => Object.entries(src).forEach(([id, st]) => {
      if ((st.last || 0) < resetAt) return;
      const cur = mergedStats[id];
      if (!cur || st.seen > cur.seen || (st.seen === cur.seen && (st.last || 0) > (cur.last || 0))) mergedStats[id] = st;
    }));
    const newer = (b.settingsAt || 0) > (a.settingsAt || 0) ? b : a;
    return {
      version: 2, resetAt,
      history: [...byId.values()].sort((x, y) => x.id - y.id),
      stats: mergedStats,
      settings: Object.assign({}, a.settings, newer.settings),
      settingsAt: Math.max(a.settingsAt || 0, b.settingsAt || 0)
    };
  }

  let syncTimer = null, syncing = null;
  function queueSync() {
    if (!acct.user) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, 1500);
  }
  async function syncNow() {
    if (!acct.user) return;
    if (syncing) return syncing;
    acct.status = 'syncing'; acct.error = ''; refreshAccountBits();
    syncing = (async () => {
      try {
        const before = JSON.stringify([history, stats, settings]);
        const merged = mergeData(blob(), await SYNC.load());
        history = merged.history; stats = merged.stats; settings = Object.assign(settings, merged.settings);
        syncMeta = { settingsAt: merged.settingsAt, resetAt: merged.resetAt };
        saveAll();
        await SYNC.save(blob());
        acct.status = 'ok'; acct.at = new Date();
        if (JSON.stringify([history, stats, settings]) !== before) rerenderIfIdle();
      } catch (e) {
        acct.status = 'error';
        acct.error = e && e.message === 'offline' ? 'Could not reach the sync service. Check your connection.' : 'Sync failed' + (e && e.message ? `: ${e.message}` : '.');
      } finally {
        syncing = null;
        refreshAccountBits();
      }
    })();
    return syncing;
  }
  function rerenderIfIdle() {
    const name = location.hash.replace(/^#\/?/, '').split('/')[0];
    if (session && !session.done) return;
    if (name === '') route();
    else if (['progress', 'history', 'account'].includes(name)) { const y = window.scrollY; viewProgress(); window.scrollTo(0, y); }
  }
  function refreshAccountBits() {
    const st = document.getElementById('sync-status');
    if (st) st.replaceWith(syncStatus());
    markSignedOut();
  }
  // Until the sign-in check has answered, nothing is shown, so a signed-in visit does not flash the marker.
  let authKnown = false, authDown = false;
  function markSignedOut() {
    const top = document.querySelector('header.top');
    if (!top) return;
    const out = SYNC.configured && authKnown && !acct.user;
    const pill = document.getElementById('signin-pill');
    if (out && !pill) top.append(h('a', { id: 'signin-pill', class: 'signin-pill', href: '#/account', title: 'You are signed out, so your progress is only saved on this device' },
      h('span', { class: 'sr-only' }, 'You are signed out. '), 'Sign in'));
    if (!out && pill) pill.remove();
    // With sign-in switched on, the Progress tab shows only once signed in; signed out, the Sign in button opens the same page.
    const tab = document.querySelector('.nav a[data-nav="progress"]');
    if (tab) tab.hidden = SYNC.configured && !authDown && !(authKnown && acct.user);
  }
  function syncStatus() {
    const txt = acct.status === 'syncing' ? 'Syncing…'
      : acct.status === 'error' ? acct.error
      : acct.at ? `Synced at ${acct.at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.` : 'Not synced yet.';
    return h('p', { id: 'sync-status', class: 'sync-status' + (acct.status === 'error' ? ' bad' : ''), role: 'status' }, txt);
  }
  function startSync() {
    if (!SYNC.configured) return;
    SYNC.onAuth((u, event) => {
      const was = acct.user && acct.user.id;
      acct.user = u; authKnown = true;
      refreshAccountBits();
      if (u && u.id !== was) syncNow();
      if (!u && was) { acct.status = 'idle'; acct.at = null; rerenderIfIdle(); }
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') rerenderIfIdle();
    }).catch(() => { authDown = true; acct.status = 'error'; acct.error = 'Could not reach the sync service. Check your connection.'; refreshAccountBits(); });
  }

  /* ---------- small helpers ---------- */
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k === 'html') e.innerHTML = v;
        else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return e;
  }
  const $app = () => document.getElementById('app');
  const announce = msg => { const l = document.getElementById('live'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); } };

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }
  const pct = (c, n) => (n ? Math.round((100 * c) / n) : 0);
  const itemLetter = k => String.fromCharCode(97 + k);
  const sum = arr => arr.reduce((a, b) => a + b, 0);
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const fmtDate = iso => new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const band = p => (p >= 85 ? 'high' : p >= 60 ? 'mid' : 'low');
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
  const itemIndex = q => Number(String(q.id).split('-').pop()) || 0;

  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const norm = s => s.normalize('NFC').toLowerCase().replace(/[.,!?;:"“”„…]/g, '').replace(/\s+/g, ' ').trim();
  const sameEndings = (a, b) => {
    const wa = a.split(' '), wb = b.split(' ');
    return wa.length === wb.length && wa.every((w, i) => w.slice(-1) === wb[i].slice(-1));
  };

  /* ---------- checking answers ---------- */
  function check(q, resp) {
    if (resp == null || resp === '') return { ok: false };
    if (CHOICE_TYPES.has(q.type)) return { ok: resp === q.answer };
    if (TEXT_TYPES.has(q.type)) {
      const r = norm(resp);
      if (q.answers.some(a => norm(a) === r)) return { ok: true };
      const near = q.answers.find(a => strip(norm(a)) === strip(r));
      if (near) {
        // A missing mark in the middle of a word is a spelling slip; on the last letter it usually changes the case.
        if (!settings.strict && !q.strict && sameEndings(norm(near), r)) return { ok: true, note: `Spelling: write it as “${near}”. Letters with marks count in the real test.` };
        return { ok: false, note: `Only the marks on the letters are off. They matter here: write “${near}”.` };
      }
      return { ok: false };
    }
    if (q.type === 'order') {
      if (typeof resp === 'string') return check(Object.assign({}, q, { type: 'fill', answers: sentenceAnswers(q) }), resp);
      return { ok: q.answers.some(a => norm(a) === norm(resp.join(' '))) };
    }
    if (q.type === 'match') return { ok: resp.length === q.pairs.length && q.pairs.every((p, i) => resp[i] === p[1]) };
    return { ok: false };
  }

  function showResponse(q, resp) {
    if (resp == null || resp === '') return '(no answer)';
    if (q.type === 'order') return Array.isArray(resp) ? resp.join(' ') : String(resp);
    if (q.type === 'match') return q.pairs.map((p, i) => `${p[0]} = ${resp[i] || '?'}`).join('; ');
    return String(resp);
  }
  function correctNode(q) {
    if (TEXT_TYPES.has(q.type)) return h('strong', { lang: 'lt' }, q.typedFrom === 'order' ? q.answers[0] : q.answers.join(' / '));
    if (q.type === 'order') return h('strong', { lang: 'lt' }, q.answers[0]);
    if (q.type === 'match') return h('ul', { class: 'pairs' }, q.pairs.map(p => h('li', null, h('strong', null, p[0]), ' = ', p[1])));
    if (q.type === 'pair') return h('strong', null, `${q.q} ${q.answer}`);
    return h('strong', null, q.answer);
  }
  function promptText(q) {
    if (q.type === 'odd') return 'Odd one out: ' + q.options.join(', ');
    if (q.type === 'pair') return /…$/.test(q.q) ? q.q : `${q.q} …`;
    if (q.type === 'tf') return `True or false: ${q.q}`;
    if (q.type === 'match') return q.q;
    return q.q.replace(/___/g, '____');
  }

  /* ---------- question stats ---------- */
  function mastery(filter) {
    let seen = 0, correct = 0, n = 0;
    for (const q of QUESTIONS) {
      if (!filter(q)) continue;
      n++;
      const st = stats[q.id];
      if (st) { seen += st.seen; correct += st.correct; }
    }
    return { n, seen, correct, pct: pct(correct, seen) };
  }
  function recordFirst(q, ok) {
    const st = stats[q.id] || (stats[q.id] = { seen: 0, correct: 0, lastWrong: false });
    st.seen++; if (ok) st.correct++;
    st.lastWrong = !ok;
    st.last = Date.now();
  }
  function recordLater(q, ok) { if (ok && stats[q.id]) stats[q.id].lastWrong = false; }
  const seenCount = q => (stats[q.id] ? stats[q.id].seen : 0);

  /* ---------- pages (one exercise = one screen) ---------- */
  function sortedBySeen(list) {
    return list.map(q => ({ q, k: seenCount(q) + Math.random() })).sort((a, b) => a.k - b.k).map(x => x.q);
  }
  function makePage(src, items) {
    const [instr, gloss] = src ? [src.instr, src.gloss] : TYPE_INSTR[items[0].type];
    const ordered = items.some(q => q.fixedOrder) ? items.slice().sort((a, b) => itemIndex(a) - itemIndex(b)) : shuffle(items);
    return { src: src ? src.id : null, instr, gloss, text: src ? src.text : null, bank: src ? src.bank : null, items: ordered };
  }
  function chunk(list, max) {
    const n = Math.ceil(list.length / max), size = Math.ceil(list.length / n), out = [];
    for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
    return out;
  }
  // Groups loose items by type and exercise items by their exercise, so each page has one instruction.
  function pagesFromItems(items, looseMax = DEFAULT_PAGE_MAX) {
    const buckets = new Map();
    items.forEach(q => { const k = q.ex || '~' + q.type; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(q); });
    const pages = [];
    for (const [k, qs] of buckets) {
      const max = exById[k] ? 8 : (PAGE_MAX[qs[0].type] || looseMax);
      chunk(qs, max).forEach(c => pages.push(makePage(exById[k] || null, c)));
    }
    return shuffle(pages);
  }

  // A unit is a candidate page: an authored exercise, or a handful of loose questions of one area and type.
  function units(filter) {
    const out = [];
    for (const e of EXERCISES) {
      const its = e.items.filter(filter);
      if (its.length) out.push({ src: e, area: e.area, items: its, whole: its.some(q => q.fixedOrder), gen: false });
    }
    const byKey = {};
    QUESTIONS.filter(q => !q.ex && filter(q)).forEach(q => {
      const k = q.area + '|' + q.type; (byKey[k] = byKey[k] || []).push(q);
    });
    for (const k of Object.keys(byKey)) {
      const qs = sortedBySeen(byKey[k]);
      const max = PAGE_MAX[qs[0].type] || DEFAULT_PAGE_MAX;
      chunk(qs, max).forEach(c => out.push({ src: null, area: c[0].area, items: c, whole: false, gen: true }));
    }
    return out;
  }
  const unitFreshness = u => sum(u.items.map(seenCount)) / u.items.length + Math.random() * 1.5 + (u.gen ? 1 : 0);
  function subset(items, n) {
    if (n >= items.length) return items;
    const keep = new Set(sortedBySeen(items).slice(0, n));
    return items.filter(q => keep.has(q));
  }

  function pickUnits(list, size) {
    const sorted = list.map(u => ({ u, k: unitFreshness(u) })).sort((a, b) => a.k - b.k).map(x => x.u);
    const pages = [];
    let n = 0;
    for (const u of sorted) {
      if (n >= size) break;
      const take = subset(u.items, u.whole ? u.items.length : Math.min(DEFAULT_PAGE_MAX, Math.max(3, size - n)));
      pages.push(makePage(u.src, take));
      n += take.length;
    }
    return shuffle(pages);
  }

  // Every mock covers every topic and every area at least once, keeps the Gramatika / Žodynas split exact,
  // and prefers the least-seen items. Items are picked one by one, then grouped into exercise pages.
  function pickMock() {
    const tG = Math.round(MOCK_ITEMS * MOCK_GRAMMAR_SHARE);
    const room = { gramatika: tG, zodynas: MOCK_ITEMS - tG };
    const pool = QUESTIONS.filter(q => q.topic && !MOCK_SKIP_TOPICS.includes(q.topic) && room[q.group] != null && (q.ex || q.type !== 'match'));
    const fresh = new Map(pool.map(q => [q, seenCount(q) + Math.random()]));    const pageKey = q => q.ex || '~' + q.type;
    const pageMax = q => (q.ex ? 8 : PAGE_MAX[q.type] || MOCK_PAGE_MAX);
    // A reading text (fixed order) comes whole or not at all.
    const bundle = q => (q.ex && exById[q.ex].items.some(x => x.fixedOrder) ? pool.filter(x => x.ex === q.ex) : [q]);
    const chosen = new Set(), onPage = new Map(), nTopic = new Map(), nArea = new Map();
    const fits = b => b.every(x => !chosen.has(x)) && Object.keys(room).every(g => b.filter(x => x.group === g).length <= room[g]);
    const take = b => b.forEach(x => {
      chosen.add(x); room[x.group]--;
      [[onPage, pageKey(x)], [nTopic, x.topic], [nArea, x.area]].forEach(([m, k]) => m.set(k, (m.get(k) || 0) + 1));
    });
    const untake = b => b.forEach(x => {
      chosen.delete(x); room[x.group]++;
      [[onPage, pageKey(x)], [nTopic, x.topic], [nArea, x.area]].forEach(([m, k]) => m.set(k, m.get(k) - 1));
    });
    const best = score => {
      let top = null, topS = -Infinity;
      for (const q of pool) {
        if (chosen.has(q)) continue;
        const b = bundle(q);
        if (!fits(b)) continue;
        const s = score(q, b);
        if (s > topS) { top = b; topS = s; }
      }
      return top && topS > -Infinity ? top : null;
    };
    const isOpen = q => onPage.get(pageKey(q)) < pageMax(q);
    const pageBonus = q => (isOpen(q) ? (onPage.get(pageKey(q)) < 3 ? 8 - onPage.get(pageKey(q)) : 3) : -10);
    const topicSet = new Set(pool.map(q => q.topic)), areaSet = new Set(pool.map(q => q.area));
    const missing = () => [...topicSet].filter(t => !nTopic.get(t)).length + [...areaSet].filter(a => !nArea.get(a)).length;

    // 1. Cover every topic and area; among items that add as much, prefer open pages and the roomier group.
    const cover = openOnly => {
      const added = [];
      for (;;) {
        const b = best((q, b) => {
          if (openOnly && !isOpen(q)) return -Infinity;
          const gain = new Set(b.filter(x => !nTopic.get(x.topic)).map(x => 't' + x.topic).concat(b.filter(x => !nArea.get(x.area)).map(x => 'a' + x.area))).size;
          return gain ? gain * 20 / b.length + 4 * pageBonus(q) + 4 * room[q.group] / MOCK_ITEMS - fresh.get(q) : -Infinity;
        });
        if (!b) return added;
        take(b); added.push(...b);
      }
    };
    // 2. Fill up, first giving short pages company, then spreading over the least-asked topics and areas.
    const fill = openOnly => {
      const added = [];
      while (chosen.size < MOCK_ITEMS) {
        const b = best(q => (openOnly && !isOpen(q) ? -Infinity
          : pageBonus(q) - 1.5 * (nTopic.get(q.topic) || 0) - (nArea.get(q.area) || 0) - fresh.get(q)));
        if (!b) break;
        take(b); added.push(...b);
      }
      return added;
    };
    cover(false);
    fill(false);
    // 3. Swap out pages of one or two items: cover what they held from open pages instead, if that works out.
    for (const k of [...onPage.keys()]) {
      const its = [...chosen].filter(x => pageKey(x) === k);
      if (!its.length || its.length >= 3) continue;
      untake(its);
      const added = cover(true).concat(fill(true));
      if (chosen.size < MOCK_ITEMS || missing()) { untake(added); take(its); }
    }
    // 4. Still short pages: move items over from pages of four or more, keeping every topic and area.
    for (const k of [...onPage.keys()]) {
      while (onPage.get(k) > 0 && onPage.get(k) < 3) {
        const add = pool.filter(y => pageKey(y) === k && !chosen.has(y) && bundle(y).length === 1).sort((a, b) => fresh.get(a) - fresh.get(b));
        const give = [...chosen].filter(x => onPage.get(pageKey(x)) >= 4 && bundle(x).length === 1 && nTopic.get(x.topic) > 1 && nArea.get(x.area) > 1)
          .sort((a, b) => fresh.get(b) - fresh.get(a));
        const x = give.find(x => add.some(y => y.group === x.group));
        if (!x) break;
        untake([x]); take([add.find(y => y.group === x.group)]);
      }
    }
    return pagesFromItems([...chosen], MOCK_PAGE_MAX);
  }
  const pickArea = id => pickUnits(units(q => q.area === id), PRACTICE_SIZE);
  const pickTopic = (id, area) => pickUnits(units(q => q.topic === id && (!area || q.area === area)), PRACTICE_SIZE);
  function pickWeak() {
    const scored = QUESTIONS.map(q => {
      const st = stats[q.id];
      if (!st) return { q, p: -1 };
      const acc = st.seen ? st.correct / st.seen : 1;
      return { q, p: (st.lastWrong ? 2 : 0) + (1 - acc) + Math.random() * 0.1 };
    }).filter(x => x.p > 0.3).sort((a, b) => b.p - a.p);
    return scored.slice(0, WEAK_SIZE).map(x => x.q);
  }
  function pickRetry(prev) {
    const missed = prev.missed.map(id => qById[id]).filter(Boolean);
    const have = new Set(missed.map(q => q.id));
    const extra = [];
    for (const t of [...new Set(missed.map(q => q.topic))]) {
      if (extra.length >= RETRY_EXTRA) break;
      const cand = sortedBySeen(QUESTIONS.filter(q => q.topic === t && !have.has(q.id)))[0];
      if (cand) { extra.push(cand); have.add(cand.id); }
    }
    return pagesFromItems(missed.concat(extra));
  }

  /* ---------- word drill: English cue, Lithuanian answer ---------- */
  // Items are built when a round starts, so they follow the Typing / Choosing switch; the id stays the same either way.
  function wordItem(w) {
    const alt = w.lt.slice(1);
    const why = `<b>${w.lt[0]}</b> = ${w.en}.` + (alt.length ? ` Also right: <i>${alt.join('</i>, <i>')}</i>.` : '') + (w.note ? ' ' + w.note : '');
    const base = { id: w.id, word: true, cat: w.cat, q: w.en, topic: w.topic, group: 'zodynas', area: null, why };
    let item;
    if (settings.typeGaps) item = Object.assign(base, { type: 'fill', answers: w.lt });
    else {
      const taken = new Set(w.lt);
      const others = [];
      for (const x of shuffle(WORDS.filter(x => x.cat === w.cat && x.en !== w.en))) {
        if (others.length >= WORD_OPTIONS - 1) break;
        if (!x.lt.some(a => taken.has(a))) { others.push(x.lt[0]); x.lt.forEach(a => taken.add(a)); }
      }
      item = Object.assign(base, { type: 'mcq', answer: w.lt[0], options: [w.lt[0]].concat(others), ltOptions: true });
    }
    qById[item.id] = item;
    return item;
  }
  const wordStat = w => stats[w.id];
  const wordKnown = w => { const st = wordStat(w); return !!(st && st.correct && !st.lastWrong); };
  const wordsMissed = () => WORDS.filter(w => { const st = wordStat(w); return st && st.lastWrong; });
  // Words you got wrong last time come first, then new ones, then the ones you know least well.
  function pickWords(cats, size) {
    const k = w => {
      const st = wordStat(w);
      const base = !st ? 1 : st.lastWrong ? 0 : 2 + st.correct / st.seen + st.seen * 0.1;
      return base + Math.random() * 0.9;
    };
    const pool = WORDS.filter(w => cats.includes(w.cat)).map(w => ({ w, k: k(w) })).sort((a, b) => a.k - b.k).map(x => x.w);
    return size ? pool.slice(0, size) : pool;
  }
  function wordPages(words) {
    const [instr, gloss] = settings.typeGaps
      ? ['Parašykite lietuviškai.', 'Write the word in Lithuanian.']
      : ['Pasirinkite lietuvišką žodį.', 'Choose the Lithuanian word.'];
    const byCat = new Map();
    words.forEach(w => { if (!byCat.has(w.cat)) byCat.set(w.cat, []); byCat.get(w.cat).push(wordItem(w)); });
    const pages = [];
    for (const [cat, items] of byCat) chunk(shuffle(items), WORD_PAGE_MAX).forEach(c => pages.push({ src: null, cat, instr, gloss, text: null, bank: null, items: c }));
    return shuffle(pages);
  }
  function startWords(words, title, cats) {
    if (!words.length) { announce('Pick at least one group of words.'); return; }
    startSession('words', wordPages(words), title, { cats: cats || [...new Set(words.map(w => w.cat))] });
  }

  /* ---------- endings drill: a noun, or adjective + noun, in a given case ---------- */
  function startEndings(specs, title, meta) {
    if (!specs.length) { announce('Pick at least one form.'); return; }
    const [instr, gloss] = settings.typeGaps
      ? ['Parašykite tinkamą formą.', 'Write the form that answers the question.']
      : ['Pasirinkite tinkamą formą.', 'Choose the right form.'];
    const pages = chunk(specs.map(endItem), WORD_PAGE_MAX).map(items => ({ src: null, instr, gloss, text: null, bank: null, items }));
    startSession('endings', pages, title, meta || {});
  }
  function endItem(e) {
    const f = END_FORM[e.form];
    const base = { id: e.id, ending: true, form: e.form, q: `${e.base} → ${f.q} (${f.more ? 'more than one' : 'one'})`, topic: e.topic, group: 'gramatika', area: e.adj ? 'agreement' : 'cases', why: e.why };
    let item;
    if (settings.typeGaps) item = Object.assign(base, { type: 'fill', answers: [e.answer] });
    else {
      const near = [...new Set(e.near(e))].filter(x => x !== e.answer);
      item = Object.assign(base, { type: 'mcq', answer: e.answer, options: [e.answer].concat(near.slice(0, WORD_OPTIONS - 1)), ltOptions: true });
    }
    qById[item.id] = item;
    return item;
  }
  const endKnown = e => { const st = stats[e.id]; return !!(st && st.correct && !st.lastWrong); };
  const endingsMissed = () => ENDINGS.filter(e => { const st = stats[e.id]; return st && st.lastWrong; });
  const endPool = (kinds, forms) => ENDINGS.filter(e => kinds.includes(e.adj ? 'adj' : 'noun') && forms.includes(e.form));
  // Takes turns between the chosen questions (and nouns / adjective + noun), since some have far more phrases than others.
  // Within each, missed forms first, then new ones, then the least known; the random part keeps the nouns varied.
  function pickEndings(kinds, forms, size) {
    const k = e => {
      const st = stats[e.id];
      return (!st ? 1 : st.lastWrong ? 0 : 2 + st.correct / st.seen) + Math.random() * 1.5;
    };
    const buckets = new Map();
    endPool(kinds, forms).forEach(e => {
      const key = e.form + (e.adj ? '+adj' : '');
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push({ e, k: k(e) });
    });
    const lists = shuffle([...buckets.values()].map(l => l.sort((a, b) => a.k - b.k)));
    const out = [];
    for (let i = 0; out.length < size && lists.some(l => l.length > i); i++) lists.forEach(l => { if (l[i] && out.length < size) out.push(l[i].e); });
    return shuffle(out);
  }

  /* ---------- session ---------- */
  // With "type the answer" on, a choice item with a gap becomes a typed item (same id, so stats carry over).
  const typeable = q => (q.type === 'choose' || q.type === 'mcq') && !q.noType && q.q && q.q.includes('___');
  // Word-order items are written out in full; aš, tu, mes and jūs can be left out, as in normal Lithuanian.
  const DROPPABLE = /^(aš|tu|mes|jūs)$/i;
  const withoutPronoun = a => a.split(' ').filter(w => !DROPPABLE.test(w)).join(' ').replace(/^\p{Ll}/u, c => c.toUpperCase());
  function sentenceAnswers(q) { const all = q.answers.concat(q.typeAlts || []); return [...new Set(all.concat(all.map(withoutPronoun)))]; }
  const asTyped = q => {
    if (!settings.typeGaps) return q;
    if (q.type === 'order') return Object.assign({}, q, { type: 'fill', answers: sentenceAnswers(q), typedFrom: 'order', q: q.q.replace(/^Build the sentence: /, '') });
    return typeable(q)
      ? Object.assign({}, q, { type: 'fill', answers: [q.answer].concat(q.typeAlts || []), typedFrom: q.type, q: q.typeHint ? `${q.q} ${q.typeHint}` : q.q })
      : q;
  };

  // A page keeps one instruction: typed items get the typing instruction, and a page that mixes
  // typed and chosen items is split into two exercises.
  const typedPage = p => Object.assign({}, p, p.items.every(q => q.typedFrom === 'order')
    ? { instr: 'Parašykite sakinius lietuviškai.', gloss: 'Write each sentence in Lithuanian.' }
    : { instr: 'Įrašykite tinkamą žodį.', gloss: /^Choose /.test(p.gloss) ? p.gloss.replace(/^Choose /, 'Write ') : 'Type the missing word.' });
  function splitTyped(p) {
    const items = p.items.map(asTyped);
    const sentences = items.filter(q => q.typedFrom === 'order');
    const words = items.filter(q => q.typedFrom && q.typedFrom !== 'order');
    const kept = items.filter(q => !q.typedFrom);
    if (!sentences.length && !words.length) return [Object.assign({}, p, { items })];
    return [sentences, words].filter(g => g.length).map(g => typedPage(Object.assign({}, p, { items: g })))
      .concat(kept.length ? [Object.assign({}, p, { items: kept })] : []);
  }

  function startSession(mode, pages, title, meta) {
    pages = pages.filter(p => p.items.length).flatMap(splitTyped);
    if (!pages.length) { announce('No questions available for that.'); return; }
    const uniq = [], ids = new Set();
    pages.forEach(p => p.items.forEach(q => { if (!ids.has(q.id)) { ids.add(q.id); uniq.push(q); } }));
    const steps = [];
    pages.forEach((p, ex) => p.items.forEach((q, k) => steps.push({ q, page: p, ex, k, n: p.items.length })));
    session = {
      mode, title, meta: meta || {}, instant: mode !== 'mock' || !settings.mockAtEnd, pages, steps, uniq, idx: 0, ovOpen: false,
      answers: {}, first: {}, firstResp: {}, right: {}, orders: {}, started: Date.now(), done: false, result: null
    };
    go('#/test');
  }
  // Changing the hash fires hashchange, which renders; only render directly when the hash is already there.
  // Retry and word rounds bring a missed item back until it is right; the score is the first try.
  const repeatsMisses = s => s.mode === 'retry' || s.mode === 'words' || s.mode === 'endings';
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  function tally(items, okFn) {
    const by = key => {
      const out = {};
      items.forEach(q => { const t = out[q[key]] || (out[q[key]] = [0, 0]); t[1]++; if (okFn(q)) t[0]++; });
      return out;
    };
    return { byGroup: by('group'), byArea: by('area'), byTopic: by('topic') };
  }

  function finish() {
    const s = session;
    if (!s.instant) {
      for (const q of s.uniq) {
        const a = s.answers[q.id];
        const ok = a ? check(q, a.response).ok : false;
        s.first[q.id] = ok;
        s.firstResp[q.id] = a ? a.response : null;
        recordFirst(q, ok);
      }
    }
    const total = s.uniq.length;
    const correct = s.uniq.filter(q => s.first[q.id]).length;
    const t = tally(s.uniq, q => s.first[q.id]);
    const prevMock = history.filter(e => e.mode === 'mock').slice(-1)[0] || null;
    const entry = Object.assign({
      id: Date.now(), t: new Date().toISOString(), mode: s.mode, label: s.title,
      total, correct, pct: pct(correct, total), secs: Math.round((Date.now() - s.started) / 1000),
      missed: s.uniq.filter(q => !s.first[q.id]).map(q => q.id)
    }, t);
    if (s.mode === 'words') {
      // A word round is recall only, so it stays out of the Žodynas / Gramatika and area readings.
      entry.byGroup = {}; entry.byArea = {};
      entry.byCat = {};
      s.uniq.forEach(q => { const c = entry.byCat[q.cat] || (entry.byCat[q.cat] = [0, 0]); c[1]++; if (s.first[q.id]) c[0]++; });
      entry.cats = s.meta.cats;
    }
    if (s.mode === 'endings') {
      // A drill on forms only, so like the word drill it stays out of the Žodynas / Gramatika and area readings.
      entry.byGroup = {}; entry.byArea = {};
      entry.byForm = {};
      s.uniq.forEach(q => { const c = entry.byForm[q.form] || (entry.byForm[q.form] = [0, 0]); c[1]++; if (s.first[q.id]) c[0]++; });
      entry.kinds = s.meta.kinds; entry.forms = s.meta.forms;
    }
    history.push(entry);
    saveAll();
    queueSync();
    s.result = Object.assign({ prevMock }, entry);
    s.done = true;
    go('#/results');
  }

  /* ---------- Žodynas vs Gramatika reading ---------- */
  // Returns { kind: 'none' | 'single' | 'balanced' | 'weaker', ... } for a byGroup / byArea tally.
  function groupReading(byGroup, byArea) {
    const present = GROUPS.filter(g => byGroup[g.id] && byGroup[g.id][1] > 0);
    if (!present.length) return { kind: 'none' };
    const p = Object.fromEntries(present.map(g => [g.id, pct(byGroup[g.id][0], byGroup[g.id][1])]));
    const lowestIn = gid => Object.entries(byArea || {})
      .filter(([a, v]) => areaById[a] && areaById[a].group === gid && v[1] > 0)
      .map(([a, v]) => ({ area: a, c: v[0], n: v[1], pct: pct(v[0], v[1]) }))
      .sort((x, y) => x.pct - y.pct || y.n - x.n)[0] || null;
    if (present.length === 1) return { kind: 'single', group: present[0].id, p, lowest: lowestIn(present[0].id) };
    const [a, b] = present.map(g => g.id);
    const gap = Math.abs(p[a] - p[b]);
    if (gap < WEAKER_GAP) return { kind: 'balanced', p, gap };
    const weak = p[a] < p[b] ? a : b, strong = weak === a ? b : a;
    return { kind: 'weaker', weak, strong, p, gap, lowest: lowestIn(weak) };
  }

  const GROUP_COVERS = { zodynas: 'Knowing the words', gramatika: 'Changing and combining words' };
  const groupCovers = gid => `${GROUP_COVERS[gid]}: ${areasOf(gid).map(a => a.title.toLowerCase()).join(', ')}.`;

  function groupBars(byGroup, { covers = false } = {}) {
    return h('div', { class: 'gbars' }, GROUPS.map(g => {
      const v = byGroup[g.id];
      const note = covers && h('span', { class: 'gbar-s' }, groupCovers(g.id));
      if (!v || !v[1]) return h('div', { class: 'gbar empty' }, h('span', { class: 'gbar-l' }, groupName(g.id)), h('span', { class: 'gbar-n' }, 'no questions this time'), note);
      const p = pct(v[0], v[1]);
      return h('div', { class: `gbar ${g.id} ${band(p)}` },
        h('span', { class: 'gbar-l' }, h('span', { class: 'gdot', 'aria-hidden': 'true' }), groupName(g.id)),
        h('div', { class: 'gbar-track', role: 'img', 'aria-label': `${groupById[g.id].title}: ${v[0]} of ${v[1]}, ${p} percent` }, h('span', { style: `width:${p}%` })),
        h('span', { class: 'gbar-n' }, h('strong', null, p + '%'), ` ${v[0]} of ${v[1]}`),
        note);
    }));
  }

  function catBars(byCat, titleOf = c => catById[c] && catById[c].title) {
    return h('div', { class: 'gbars' }, Object.entries(byCat).filter(([c]) => titleOf(c)).map(([c, v]) => {
      const p = pct(v[0], v[1]), t = titleOf(c);
      return h('div', { class: 'gbar ' + band(p) },
        h('span', { class: 'gbar-l' }, t),
        h('span', { class: 'gbar-n' }, h('strong', null, p + '%'), ` ${v[0]} of ${v[1]}`),
        h('div', { class: 'gbar-track', role: 'img', 'aria-label': `${t}: ${v[0]} of ${v[1]}, ${p} percent` }, h('span', { style: `width:${p}%` })));
    }));
  }

  function areaTopics(areaId, preferIds) {
    const counts = {};
    QUESTIONS.forEach(q => { if (q.area === areaId) counts[q.topic] = (counts[q.topic] || 0) + 1; });
    const prefer = new Set(preferIds || []);
    return Object.keys(counts).sort((a, b) => (prefer.has(b) - prefer.has(a)) || counts[b] - counts[a]);
  }

  function nextSteps(lowest, missedIds, newTab) {
    if (!lowest) return null;
    const missedTopics = (missedIds || []).map(id => qById[id]).filter(q => q && q.area === lowest.area).map(q => q.topic);
    const topics = areaTopics(lowest.area, missedTopics).slice(0, 4);
    return h('div', { class: 'next' },
      h('h3', null, 'Next steps'),
      h('p', null, 'Revise: ', topics.map((t, i) => [i ? ', ' : '', h('a', { href: '#/revise/' + t, target: newTab ? '_blank' : null }, topicTitle(t))])),
      h('div', { class: 'cta-row' },
        h('button', { class: 'btn', type: 'button', onclick: () => startSession('area', pickArea(lowest.area), 'Area: ' + areaTitle(lowest.area)) }, `Practise ${areaTitle(lowest.area)}`)));
  }

  function verdict(reading, { longTerm = false, missed = [] } = {}) {
    const G = id => groupById[id].title;
    const scope = longTerm ? 'across all your attempts' : 'in this round';
    if (reading.kind === 'none') return null;
    if (reading.kind === 'single') {
      return h('div', { class: 'verdict' },
        h('p', null, `This round only had ${groupName(reading.group)} questions, so there is nothing to compare.`),
        reading.lowest && h('p', null, `Lowest area: `, h('strong', null, areaTitle(reading.lowest.area)), `, ${reading.lowest.c} of ${reading.lowest.n} right (based on ${plural(reading.lowest.n, 'question')}).`),
        reading.lowest && reading.lowest.c < reading.lowest.n && nextSteps(reading.lowest, missed, false));
    }
    if (reading.kind === 'balanced') {
      const [a, b] = GROUPS.map(g => g.id);
      return h('div', { class: 'verdict balanced' },
        h('p', { class: 'verdict-h' }, 'Balanced.'),
        h('p', null, `${G(a)} ${reading.p[a]}% and ${G(b)} ${reading.p[b]}% ${scope}: a ${plural(reading.gap, 'point')} gap, under the ${WEAKER_GAP} points it takes to call one side weaker.`));
    }
    const lw = reading.lowest;
    return h('div', { class: 'verdict weaker' },
      h('p', { class: 'verdict-h' }, `${G(reading.weak)} is your weaker side ${scope}.`),
      h('p', null, `${groupName(reading.weak)} ${reading.p[reading.weak]}% against ${reading.p[reading.strong]}% for ${G(reading.strong)}: a ${reading.gap}-point gap.`),
      lw && h('p', null, `Lowest area inside ${G(reading.weak)}: `, h('strong', null, areaTitle(lw.area)), `, ${lw.c} of ${lw.n} right `,
        h('span', { class: 'based' }, `(based on ${plural(lw.n, 'question')}${!longTerm && lw.n < 8 ? ', so treat it as a hint, not a verdict' : ''})`), '.'),
      nextSteps(lw, missed, false));
  }

  /* ---------- layout / routing ---------- */
  function mount(...nodes) {
    const a = $app();
    a.replaceChildren(...nodes.flat(Infinity).filter(Boolean));
    window.scrollTo(0, 0);
    a.focus({ preventScroll: true });
  }

  let keyHandler = null;
  document.addEventListener('keydown', e => { if (keyHandler) keyHandler(e); });

  function route() {
    document.body.classList.remove('focus');
    keyHandler = null;
    const hash = location.hash.replace(/^#\/?/, '');
    const [name, arg] = hash.split('/');
    document.querySelectorAll('.nav a').forEach(a => a.removeAttribute('aria-current'));
    const mark = n => { const el = document.querySelector(`.nav a[data-nav="${n}"]`); if (el) el.setAttribute('aria-current', 'page'); };
    if (name === 'test' && session && !session.done) return viewTest();
    if (name === 'results' && session && session.done) return viewResults();
    if (name === 'revise') { mark('practise'); return arg ? viewCard(decodeURIComponent(arg)) : viewReviseIndex(); }
    if (['progress', 'history', 'account'].includes(name)) { mark('progress'); return viewProgress(name === 'account'); }
    if (name === 'practise' || name === 'practice') { mark('practise'); return viewPractise(arg === 'topics' ? 'topics' : 'lessons'); }
    if (name === 'words') { mark('practise'); return viewWords(); }
    if (name === 'endings') { mark('practise'); return viewEndings(); }
    mark('home');
    return viewHome();
  }

  function leaveGuard(e) {
    if (session && !session.done && session.started) {
      if (!confirm('Leave this test? Your answers so far will not be saved as an attempt.')) { e.preventDefault(); return false; }
      session = null;
    }
    return true;
  }

  const meter = (m, label) => (m.seen
    ? [h('div', { class: 'meter ' + band(m.pct), role: 'img', 'aria-label': `${label || ''}${m.pct}% correct` }, h('span', { style: `width:${m.pct}%` })),
       h('span', { class: 'meter-txt' }, `${m.pct}% of ${m.seen}`)]
    : h('span', { class: 'meter-txt dim' }, 'Not practised yet'));

  /* ---------- Home ---------- */
  // Top of Home depends on where you are: before any mock it invites one; after a mock the result
  // is the headline and the first step of the plan is the main button.
  function viewHome() {
    const mocks = history.filter(e => e.mode === 'mock');
    const lastMock = mocks[mocks.length - 1] || null;
    const startMock = () => startSession('mock', pickMock(), 'Mock test');
    const plan = lastMock ? planRows(lastMock) : [];

    const top = lastMock ? statusCard(lastMock, mocks[mocks.length - 2], plan, startMock) : welcomeCard(startMock);
    const later = plan.slice(1);

    mount(
      !storageOK && h('p', { class: 'banner' }, 'This browser is blocking saved data, so your scores will be lost when you close the page. Try a normal (non-private) window.'),
      top,
      later.length > 0 && h('section', { class: 'plan home-sec', 'aria-labelledby': 'plan-h' },
        h('h2', { id: 'plan-h' }, 'Up next'),
        h('ul', { class: 'plan-list' }, later.map(planRow))),
      h('p', { class: 'fine home-more' }, 'To work on one lesson, topic, the words or the endings, go to ', h('a', { href: '#/practise' }, 'Practise'), '.')
    );
  }

  /* ---------- Practise: by lesson, topic, words or endings ---------- */
  const PRACTISE_TABS = [
    { id: 'lessons', title: 'Lesson', href: '#/practise' },
    { id: 'topics', title: 'Topic', href: '#/practise/topics' },
    { id: 'words', title: 'Words', href: '#/words' },
    { id: 'endings', title: 'Endings', href: '#/endings' }
  ];
  function practiseTabs(current) {
    return h('nav', { class: 'ptabs', 'aria-label': 'Practise by' },
      h('span', { class: 'ptabs-l' }, 'Practise by'),
      h('div', { class: 'ptabs-row' }, PRACTISE_TABS.map(t => h('a', { href: t.href, 'aria-current': t.id === current ? 'page' : null }, t.title))));
  }
  const chapterOf = q => (topicById[q.topic] ? topicById[q.topic].chapter : null);

  // Lesson and Topic work like the drills: tick what to include, then start one round.
  const PRAC_ROUNDS = [12, 20, 30];
  const PRAC_ROUND_DEFAULT = PRACTICE_SIZE;
  const pracRound = () => (PRAC_ROUNDS.includes(settings.pracRound) ? settings.pracRound : PRAC_ROUND_DEFAULT);
  // Each ticked chapter or area gets an equal share of the round.
  function pickSpread(filters, size) {
    const share = Math.max(3, Math.ceil(size / filters.length));
    return shuffle(filters.flatMap(f => pickUnits(units(f), share)));
  }

  function viewPractise(tab) {
    const lessons = tab !== 'topics';
    const opts = lessons
      ? CHAPTERS.filter(c => QUESTIONS.some(q => chapterOf(q) === c.id)).map(c => ({
        id: c.id, title: chapterTitle(c), sub: `${c.en} · ${c.lessons}`, has: q => chapterOf(q) === c.id, lt: true }))
      : AREAS.map(a => ({ id: a.id, group: a.group, title: a.title, sub: a.desc, has: q => q.area === a.id }));
    const key = lessons ? 'pracChapters' : 'pracAreas';
    const saved = Array.isArray(settings[key]) ? settings[key].filter(id => opts.some(o => o.id === id)) : opts.map(o => o.id);
    const picked = new Set(saved);
    const boxes = [];
    const chosen = () => opts.filter(o => picked.has(o.id));
    const label = list => (list.length === opts.length ? (lessons ? 'all chapters' : 'all areas')
      : list.length <= 2 ? list.map(o => o.title).join(', ') : plural(list.length, lessons ? 'chapter' : 'area'));
    const startBtn = h('button', { class: 'btn primary big', type: 'button', id: 'prac-start', onclick: () => {
      const list = chosen();
      if (!list.length) return;
      startSession(lessons ? 'lesson' : 'area', pickSpread(list.map(o => o.has), pracRound()), (lessons ? 'Lessons: ' : 'Topics: ') + label(list));
    } });
    const refresh = () => {
      const n = chosen().length;
      startBtn.disabled = n === 0;
      startBtn.textContent = n === 0 ? (lessons ? 'Pick at least one chapter' : 'Pick at least one area') : `Start: ${pracRound()} questions`;
    };
    const save = () => { settings[key] = chosen().map(o => o.id); saveSettings(); refresh(); };
    const setAll = on => { opts.forEach(o => (on ? picked.add(o.id) : picked.delete(o.id))); boxes.forEach(b => { b.checked = on; }); save(); };
    const optRow = o => {
      const m = mastery(o.has);
      const box = h('input', { type: 'checkbox', checked: picked.has(o.id) ? true : null, onchange: e => { if (e.target.checked) picked.add(o.id); else picked.delete(o.id); save(); } });
      boxes.push(box);
      return h('li', null, h('label', { class: 'cat' }, box,
        h('span', { class: 'cat-main' },
          h('span', { class: 'cat-t', lang: o.lt ? 'lt' : null }, o.title),
          h('span', { class: 'topic-sub' }, o.sub + (m.seen > 0 ? ` · ${m.pct}% right so far` : '')),
          m.seen > 0 && h('span', { class: 'meter thin ' + band(m.pct), 'aria-hidden': 'true' }, h('span', { style: `width:${m.pct}%` })))));
    };
    const round = h('fieldset', { class: 'mode' },
      h('legend', null, 'Questions per round'),
      h('div', { class: 'seg' }, PRAC_ROUNDS.map(n => h('label', null,
        h('input', { type: 'radio', name: 'pround', value: String(n), checked: pracRound() === n ? true : null, onchange: () => { settings.pracRound = n; saveSettings(); refresh(); } }),
        h('span', null, String(n))))));
    const listHead = (id, title) => h('div', { class: 'sec-head' },
      h('h2', { id }, title),
      h('p', { class: 'fine' },
        h('button', { class: 'linkish', type: 'button', onclick: () => setAll(true) }, 'Select all'), ' · ',
        h('button', { class: 'linkish', type: 'button', onclick: () => setAll(false) }, 'Clear')));

    refresh();
    mount(
      practiseTabs(tab),
      h('section', { class: 'hero words-hero', 'aria-labelledby': 'hero-h' },
        h('p', { class: 'eyebrow' }, lessons ? 'Žodynas and Gramatika · by lesson' : 'Žodynas and Gramatika · by topic'),
        h('h1', { id: 'hero-h', tabindex: '-1' }, lessons ? 'Practise by lesson' : 'Practise by topic'),
        h('p', { class: 'hero-text' }, lessons
          ? 'Pick the textbook chapters to practise. You get feedback after every answer, with a link to the revision card when you miss one.'
          : 'Pick the Žodynas and Gramatika areas to practise. You get feedback after every answer, with a link to the revision card when you miss one. To practise one topic only, open its card in the notes.'),
        h('div', { class: 'cta-row' }, startBtn),
        answerMode('Answer by'),
        round,
        h('p', { class: 'fine hero-notes' }, h('a', { href: '#/revise' }, 'Read the notes'), lessons ? ': the tables and rules from every lesson.' : ': the tables and rules for every topic.')),
      lessons
        ? h('section', { class: 'home-sec', 'aria-labelledby': 'popt-h' }, listHead('popt-h', 'Which chapters?'), h('ul', { class: 'cats' }, opts.map(optRow)))
        : [h('section', { class: 'home-sec', 'aria-labelledby': 'popt-h' }, listHead('popt-h', 'Which areas?')),
          GROUPS.map(g => h('section', { class: 'home-sec grp-sec ' + g.id, 'aria-labelledby': 'pg-' + g.id },
            h('h3', { id: 'pg-' + g.id }, h('span', { class: 'gdot', 'aria-hidden': 'true' }), g.title, ' ', h('span', { class: 'en' }, g.en)),
            h('ul', { class: 'cats' }, opts.filter(o => o.group === g.id).map(optRow))))]
    );
  }

  function welcomeCard(startMock) {
    const share = g => Math.round(100 * (g === 'gramatika' ? MOCK_GRAMMAR_SHARE : 1 - MOCK_GRAMMAR_SHARE));
    return h('section', { class: 'hero test-hero', 'aria-labelledby': 'hero-h' },
      h('p', { class: 'eyebrow' }, 'Lithuanian A1.1 practice'),
      h('h1', { id: 'hero-h', tabindex: '-1' }, 'Find out where you stand'),
      h('p', { class: 'hero-text' }, 'Take a mock test built like the exam. Afterwards you get a practice plan made from your own mistakes.'),
      h('ul', { class: 'facts' },
        h('li', null, `${MOCK_ITEMS} questions`),
        h('li', null, `${share('zodynas')}% vocabulary, ${share('gramatika')}% grammar`),
        h('li', { id: 'fact-fb' }, feedbackFact())),
      h('div', { class: 'cta-row' },
        h('button', { class: 'btn primary big', type: 'button', onclick: startMock }, 'Start the mock test')),
      answerMode(), feedbackMode());
  }

  function statusCard(e, prev, plan, startMock) {
    const reading = groupReading(e.byGroup, e.byArea);
    const G = id => groupById[id].title;
    const line = reading.kind === 'weaker' ? `${G(reading.weak)} is your weaker side.`
      : reading.kind === 'balanced' ? `${G('zodynas')} and ${G('gramatika')} are balanced.` : '';
    const d = prev ? e.pct - prev.pct : null;
    const first = plan[0];
    return h('section', { class: 'hero test-hero last', 'aria-labelledby': 'hero-h' },
      h('p', { class: 'eyebrow' }, `Your last mock test · ${fmtDate(e.t)}`),
      h('div', { class: 'score-row' },
        h('h1', { id: 'hero-h', tabindex: '-1', class: 'score-big' }, e.pct + '%', h('span', { class: 'sr-only' }, ` in your last mock test, ${e.correct} of ${e.total} right`)),
        h('span', { class: 'score-sub', 'aria-hidden': 'true' }, `${e.correct} of ${e.total} right`),
        d != null && h('span', { class: 'delta ' + (d > 0 ? 'up' : d < 0 ? 'down' : 'same') },
          d === 0 ? 'Same as the test before' : `${d > 0 ? '▲ up' : '▼ down'} ${Math.abs(d)} since the test before`)),
      groupBars(e.byGroup),
      line && h('p', { class: 'verdict-line' }, line),
      h('div', { class: 'cta-row' },
        first
          ? h('button', { class: 'btn primary big', type: 'button', onclick: first.start }, first.cta)
          : h('button', { class: 'btn primary big', type: 'button', onclick: startMock }, 'Start a new mock test'),
        first && h('button', { class: 'btn', type: 'button', onclick: startMock }, 'Start a new mock test')),
      answerMode(), feedbackMode());
  }

  const feedbackFact = () => (settings.mockAtEnd ? 'Answers at the end' : 'Feedback after each answer');
  function feedbackMode() {
    const set = atEnd => () => {
      if (settings.mockAtEnd === atEnd) return;
      settings.mockAtEnd = atEnd; saveSettings();
      const fact = document.getElementById('fact-fb');
      if (fact) fact.textContent = feedbackFact();
      announce(atEnd ? 'The mock test shows the answers at the end.' : 'The mock test shows feedback after each answer.');
    };
    return h('fieldset', { class: 'mode' },
      h('legend', null, 'Mock test feedback'),
      h('div', { class: 'seg' },
        h('label', null, h('input', { type: 'radio', name: 'fbmode', value: 'each', checked: settings.mockAtEnd ? null : true, onchange: set(false) }), h('span', null, 'After each answer')),
        h('label', null, h('input', { type: 'radio', name: 'fbmode', value: 'end', checked: settings.mockAtEnd ? true : null, onchange: set(true) }), h('span', null, 'At the end'))));
  }

  function answerMode(legend) {
    const set = on => () => {
      if (settings.typeGaps === on) return;
      settings.typeGaps = on; saveSettings();
      document.querySelectorAll('.mode input[name="mode"]').forEach(i => { i.checked = (i.value === 'type') === on; });
      announce(on ? 'You will type the answers.' : 'You will choose the answers.');
    };
    return h('fieldset', { class: 'mode' },
      h('legend', null, legend || 'Answer by'),
      h('div', { class: 'seg' },
        h('label', null, h('input', { type: 'radio', name: 'mode', value: 'type', checked: settings.typeGaps ? true : null, onchange: set(true) }), h('span', null, 'Typing')),
        h('label', null, h('input', { type: 'radio', name: 'mode', value: 'choose', checked: settings.typeGaps ? null : true, onchange: set(false) }), h('span', null, 'Choosing'))));
  }

  function planRows(e) {
    const rows = [];
    const missed = e.missed.filter(id => qById[id]);
    if (missed.length) rows.push({
      title: `Your ${plural(missed.length, 'mistake')}`,
      cta: `Practise your ${plural(missed.length, 'mistake')}`,
      sub: 'They come back until you get them right.',
      start: () => startSession('retry', pickRetry(e), 'Retry: missed items')
    });
    Object.entries(e.byArea || {})
      .filter(([a, v]) => areaById[a] && v[0] < v[1])
      .map(([a, v]) => ({ a, c: v[0], n: v[1], p: pct(v[0], v[1]) }))
      .sort((x, y) => x.p - y.p || y.n - x.n)
      .slice(0, 3)
      .forEach(x => rows.push({
        title: areaTitle(x.a),
        cta: `Practise ${areaTitle(x.a)}`,
        group: areaById[x.a].group,
        sub: `${x.c} of ${x.n} right last time`,
        start: () => startSession('area', pickArea(x.a), 'Area: ' + areaTitle(x.a))
      }));
    const weak = pickWeak();
    if (history.length > 1 && weak.length >= 5) rows.push({
      title: 'Weak spots',
      cta: 'Practise your weak spots',
      sub: `${plural(weak.length, 'item')} you have missed before`,
      start: () => startSession('weak', pagesFromItems(pickWeak()), 'Weak spots')
    });
    return rows;
  }

  function planRow(r) {
    return h('li', null, h('button', { class: 'prow', type: 'button', onclick: r.start },
      h('span', { class: 'pmain' },
        h('strong', null, r.title),
        h('span', { class: 'topic-sub' }, r.group && h('span', { class: 'gtag ' + r.group }, groupById[r.group].title), r.group && ' · ', r.sub)),
      h('span', { class: 'chev', 'aria-hidden': 'true' }, '›')));
  }

  /* ---------- Words: pick the groups for a word drill ---------- */
  const wordRound = () => (WORD_ROUNDS.includes(settings.wordRound) ? settings.wordRound : WORD_ROUND_DEFAULT);
  const wordCats = () => (Array.isArray(settings.wordCats) ? settings.wordCats.filter(c => catById[c]) : WORD_CATS.map(c => c.id));

  function viewWords() {
    const picked = new Set(wordCats());
    const missed = wordsMissed();
    const boxes = [];
    const count = () => sum(WORD_CATS.filter(c => picked.has(c.id)).map(c => c.words.length));
    const startBtn = h('button', { class: 'btn primary big', type: 'button', id: 'words-start', onclick: () => {
      const cats = WORD_CATS.map(c => c.id).filter(c => picked.has(c));
      startWords(pickWords(cats, wordRound()), 'Words: ' + catsLabel(cats), cats);
    } });
    const refresh = () => {
      const n = count(), size = wordRound();
      startBtn.disabled = n === 0;
      startBtn.textContent = n === 0 ? 'Pick at least one group' : `Start: ${size && size < n ? size : n} words`;
    };
    const save = () => { settings.wordCats = WORD_CATS.map(c => c.id).filter(c => picked.has(c)); saveSettings(); refresh(); };
    const setAll = on => { WORD_CATS.forEach(c => (on ? picked.add(c.id) : picked.delete(c.id))); boxes.forEach(b => { b.checked = on; }); save(); };

    const cats = h('ul', { class: 'cats' }, WORD_CATS.map(c => {
      const known = WORDS.filter(w => w.cat === c.id && wordKnown(w)).length;
      const box = h('input', { type: 'checkbox', checked: picked.has(c.id) ? true : null, onchange: e => { if (e.target.checked) picked.add(c.id); else picked.delete(c.id); save(); } });
      boxes.push(box);
      const p = pct(known, c.words.length);
      return h('li', null, h('label', { class: 'cat' }, box,
        h('span', { class: 'cat-main' },
          h('span', { class: 'cat-t' }, c.title),
          h('span', { class: 'topic-sub' }, known ? `${known} of ${c.words.length} words known` : `${c.words.length} words`),
          known > 0 && h('span', { class: 'meter thin ' + band(p), 'aria-hidden': 'true' }, h('span', { style: `width:${p}%` })))));
    }));

    const round = h('fieldset', { class: 'mode' },
      h('legend', null, 'Words per round'),
      h('div', { class: 'seg' }, WORD_ROUNDS.map(n => h('label', null,
        h('input', { type: 'radio', name: 'wround', value: String(n), checked: wordRound() === n ? true : null, onchange: () => { settings.wordRound = n; saveSettings(); refresh(); } }),
        h('span', null, n ? String(n) : 'All')))));

    refresh();
    mount(
      practiseTabs('words'),
      h('section', { class: 'hero words-hero', 'aria-labelledby': 'hero-h' },
        h('p', { class: 'eyebrow' }, 'Žodynas · word drill'),
        h('h1', { id: 'hero-h', tabindex: '-1' }, 'Learn the words'),
        h('p', { class: 'hero-text' }, `You see the English and give the Lithuanian. Words you miss come back until you get them right, and next time the ones you missed come first. ${WORDS.length} words from your course.`),
        h('div', { class: 'cta-row' }, startBtn,
          missed.length > 0 && h('button', { class: 'btn', type: 'button', onclick: () => startWords(wordRound() ? missed.slice(0, wordRound()) : missed, 'Words: the ones I missed') }, `Words I keep missing (${missed.length})`)),
        answerMode('Answer by'),
        round),
      h('section', { class: 'home-sec', 'aria-labelledby': 'cats-h' },
        h('div', { class: 'sec-head' },
          h('h2', { id: 'cats-h' }, 'Which words?'),
          h('p', { class: 'fine' },
            h('button', { class: 'linkish', type: 'button', onclick: () => setAll(true) }, 'Select all'), ' · ',
            h('button', { class: 'linkish', type: 'button', onclick: () => setAll(false) }, 'Clear'))),
        cats)
    );
  }

  /* ---------- Endings: pick what to drill ---------- */
  const endRound = () => (END_ROUNDS.includes(settings.endRound) ? settings.endRound : END_ROUND_DEFAULT);
  const endKinds = () => (Array.isArray(settings.endKinds) ? settings.endKinds.filter(k => END_KINDS.some(x => x.id === k)) : END_KINDS.map(k => k.id));
  const endForms = () => (Array.isArray(settings.endForms) ? settings.endForms.filter(f => END_FORM[f]) : END_FORMS.map(f => f.id));

  function viewEndings() {
    const kinds = new Set(endKinds()), forms = new Set(endForms());
    const missed = endingsMissed();
    const formBoxes = [];
    const chosen = () => [END_KINDS.map(k => k.id).filter(k => kinds.has(k)), END_FORMS.map(f => f.id).filter(f => forms.has(f))];
    const startBtn = h('button', { class: 'btn primary big', type: 'button', id: 'endings-start', onclick: () => {
      const [k, f] = chosen();
      startEndings(pickEndings(k, f, endRound()), 'Endings: ' + endLabel(k, f), { kinds: k, forms: f });
    } });
    const formRows = [];
    const refresh = () => {
      const [k, f] = chosen();
      const n = endPool(k, f).length, size = endRound();
      startBtn.disabled = n === 0;
      startBtn.textContent = n === 0 ? 'Pick a kind and a form that go together' : `Start: ${Math.min(size, n)} forms`;
      formRows.forEach(({ f: fm, sub }) => {
        const c = endPool(k, [fm.id]).length;
        sub.textContent = c ? `${c} to practise` : fm.id === 'nom' ? 'only with adjective + noun' : k.length ? 'not with adjectives yet' : 'pick what to practise';
      });
    };
    const save = () => { const [k, f] = chosen(); settings.endKinds = k; settings.endForms = f; saveSettings(); refresh(); };
    const setAll = on => { END_FORMS.forEach(f => (on ? forms.add(f.id) : forms.delete(f.id))); formBoxes.forEach(b => { b.checked = on; }); save(); };
    const toggle = (set, id) => e => { if (e.target.checked) set.add(id); else set.delete(id); save(); };

    const kindList = h('ul', { class: 'cats' }, END_KINDS.map(k => h('li', null, h('label', { class: 'cat' },
      h('input', { type: 'checkbox', checked: kinds.has(k.id) ? true : null, onchange: toggle(kinds, k.id) }),
      h('span', { class: 'cat-main' }, h('span', { class: 'cat-t' }, k.title), h('span', { class: 'topic-sub', lang: 'lt' }, k.sub))))));
    const formList = h('ul', { class: 'cats' }, END_FORMS.map(f => {
      const box = h('input', { type: 'checkbox', checked: forms.has(f.id) ? true : null, onchange: toggle(forms, f.id) });
      formBoxes.push(box);
      const sub = h('span', { class: 'topic-sub' });
      formRows.push({ f, sub });
      const all = ENDINGS.filter(e => e.form === f.id), known = all.filter(endKnown).length, p = pct(known, all.length);
      return h('li', null, h('label', { class: 'cat' }, box,
        h('span', { class: 'cat-main' },
          h('span', { class: 'cat-t' }, h('span', { lang: 'lt' }, f.q), f.more ? ' more than one' : ' one'),
          sub,
          known > 0 && h('span', { class: 'meter thin ' + band(p), 'aria-hidden': 'true' }, h('span', { style: `width:${p}%` })))));
    }));
    const round = h('fieldset', { class: 'mode' },
      h('legend', null, 'Forms per round'),
      h('div', { class: 'seg' }, END_ROUNDS.map(n => h('label', null,
        h('input', { type: 'radio', name: 'eround', value: String(n), checked: endRound() === n ? true : null, onchange: () => { settings.endRound = n; saveSettings(); refresh(); } }),
        h('span', null, String(n))))));

    refresh();
    mount(
      practiseTabs('endings'),
      h('section', { class: 'hero words-hero', 'aria-labelledby': 'hero-h' },
        h('p', { class: 'eyebrow' }, 'Gramatika · endings drill'),
        h('h1', { id: 'hero-h', tabindex: '-1' }, 'Practise the endings'),
        h('p', { class: 'hero-text' }, 'You get a noun, or an adjective and a noun, and a question: Kas? Ko? Ką? Kur?, one or more than one. Give the form with the right endings. Forms you miss come back until you get them right.'),
        h('p', { class: 'fine' }, 'Adjectives are asked only in the forms from the course so far: Kas? one, Ką? one and Kas? more than one.'),
        h('div', { class: 'cta-row' }, startBtn,
          missed.length > 0 && h('button', { class: 'btn', type: 'button', onclick: () => { const [k, f] = chosen(); startEndings(missed.slice(0, endRound()), 'Endings: the ones I missed', { kinds: k, forms: f }); } }, `Forms I keep missing (${missed.length})`)),
        answerMode('Answer by'),
        round),
      h('section', { class: 'home-sec', 'aria-labelledby': 'ekind-h' },
        h('h2', { id: 'ekind-h' }, 'What to practise'),
        kindList),
      h('section', { class: 'home-sec', 'aria-labelledby': 'eform-h' },
        h('div', { class: 'sec-head' },
          h('h2', { id: 'eform-h' }, 'Which questions?'),
          h('p', { class: 'fine' },
            h('button', { class: 'linkish', type: 'button', onclick: () => setAll(true) }, 'Select all'), ' · ',
            h('button', { class: 'linkish', type: 'button', onclick: () => setAll(false) }, 'Clear'))),
        formList),
      h('p', { class: 'fine' }, 'Revise: ',
        h('a', { href: '#/revise/caseforms' }, topicTitle('caseforms')), ' · ',
        h('a', { href: '#/revise/adjectives' }, topicTitle('adjectives')))
    );
  }

  /* ---------- Revise ---------- */
  function viewReviseIndex() {
    mount(
      h('h1', { tabindex: '-1' }, 'Notes'),
      h('p', { class: 'lede' }, 'One card per topic, built from your lessons and the two cheatsheets.'),
      h('div', { class: 'chapters' }, CHAPTERS.map(c => h('section', { class: 'chapter', 'aria-labelledby': 'ch-' + c.id },
        h('div', { class: 'ch-head' },
          h('span', { class: 'ex-tag', lang: 'lt' }, `${c.no} skyrius`),
          h('h2', { id: 'ch-' + c.id, lang: c.lt ? 'lt' : null }, c.lt || c.en),
          h('p', { class: 'fine' }, (c.lt ? c.en + ' · ' : '') + c.lessons)),
        h('ul', { class: 'plan-list' }, TOPICS.filter(t => t.chapter === c.id).map(t =>
          h('li', null, h('a', { class: 'prow', href: '#/revise/' + t.id },
            h('span', { class: 'pmain' }, h('strong', null, t.title), h('span', { class: 'topic-sub' }, t.lessons)),
            h('span', { class: 'chev', 'aria-hidden': 'true' }, '›'))))))))
    );
  }

  function viewCard(id) {
    const t = topicById[id];
    if (!t) return viewReviseIndex();
    const m = mastery(q => q.topic === id);
    const i = TOPICS.indexOf(t);
    const feeds = AREAS.filter(a => QUESTIONS.some(q => q.topic === id && q.area === a.id));
    mount(
      h('p', { class: 'crumb' }, h('a', { href: '#/revise' }, 'All topics')),
      h('h1', { tabindex: '-1' }, t.title),
      h('p', { class: 'topic-sub' }, `${CHAPTERS.find(c => c.id === t.chapter) ? chapterTitle(CHAPTERS.find(c => c.id === t.chapter)) + ' · ' : ''}${t.lessons}${m.seen ? ` · you are at ${m.pct}% on this topic` : ''}`),
      feeds.length
        ? h('p', { class: 'feeds' }, 'Tested in: ', feeds.map((a, k) => [k ? ' · ' : '', h('span', { class: 'chip ' + a.group }, `${groupById[a.group].title}: ${a.title}`)]))
        : h('p', { class: 'feeds' }, 'For reading only: there are no practice questions on this topic.'),
      h('div', { class: 'card prose', html: t.html }),
      feeds.length > 0 && h('div', { class: 'cta-row' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => startSession('topic', pickTopic(id), 'Topic: ' + t.title) }, 'Practise this topic')),
      h('p', { class: 'pager' },
        i > 0 && h('a', { href: '#/revise/' + TOPICS[i - 1].id }, 'Previous: ' + TOPICS[i - 1].title),
        i < TOPICS.length - 1 && h('a', { href: '#/revise/' + TOPICS[i + 1].id }, 'Next: ' + TOPICS[i + 1].title))
    );
  }

  /* ---------- Test: item widgets ---------- */
  function insertAt(inp, ch) {
    const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart;
    const e = inp.selectionEnd == null ? s : inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e);
    inp.setSelectionRange(s + ch.length, s + ch.length);
    inp.focus();
    inp.dispatchEvent(new Event('input'));
  }
  const uid = () => Math.random().toString(36).slice(2, 9);

  function blankPrompt(text, fill) {
    const parts = text.split('___');
    const kids = [];
    parts.forEach((p, i) => { kids.push(p); if (i < parts.length - 1) kids.push(i === 0 && fill ? fill : h('span', { class: 'blank', 'aria-hidden': 'true' })); });
    return kids;
  }

  function widgetChoice(q, page, s, resp) {
    let opts;
    if (q.type === 'pair') {
      const rights = page.items.filter(x => x.type === 'pair').map(x => x.answer);
      opts = page.pairOpts || (page.pairOpts = shuffle(rights.length >= 3 ? rights.concat(q.extra || []) : q.pool));
    } else {
      opts = q.fixedOpts ? q.options : (s.orders[q.id] || (s.orders[q.id] = shuffle(q.options)));
    }
    const name = 'r' + uid();
    const inputs = [];
    let blank = null, prompt = null;
    if (q.type === 'choose') {
      blank = h('span', { class: 'blank chosen', 'aria-hidden': 'true' });
      prompt = h('p', { class: 'qprompt', lang: 'lt' }, blankPrompt(q.q, blank));
    } else if (q.type === 'odd') {
      prompt = h('p', { class: 'qprompt' }, 'Which word does not belong?');
    } else if (q.type === 'pair') {
      prompt = h('p', { class: 'qprompt', lang: 'lt' }, q.q);
    } else if (q.q) {
      prompt = h('p', { class: 'qprompt', lang: q.type === 'tf' ? 'lt' : null }, q.q);
    }
    const showBlank = () => { if (blank) { const c = inputs.find(i => i.checked); blank.textContent = c ? c.value : ''; } };
    const group = h('div', { class: 'opts' + (q.type === 'tf' ? ' two' : ''), role: 'radiogroup', 'aria-label': 'Answers' }, opts.map((o, i) => {
      const inp = h('input', { type: 'radio', name, value: o });
      if (resp === o) inp.checked = true;
      inputs.push(inp);
      inp.addEventListener('change', showBlank);
      return h('label', { class: 'opt', lang: q.type === 'mcq' && !q.ltOptions ? null : 'lt' }, inp,
        i < 9 && h('span', { class: 'k', 'aria-hidden': 'true' }, String(i + 1)), h('span', { class: 'ot' }, o));
    }));
    showBlank();
    return {
      node: [prompt, group],
      get: () => { const c = inputs.find(i => i.checked); return c ? c.value : null; },
      lock: () => inputs.forEach(i => {
        i.disabled = true;
        if (i.value === q.answer) i.parentNode.classList.add('is-right');
        else if (i.checked) i.parentNode.classList.add('is-wrong');
      }),
      focus: () => (inputs.find(i => i.checked) || inputs[0]).focus(),
      pick: k => { const i = inputs[k]; if (i && !i.disabled) { i.checked = true; i.dispatchEvent(new Event('change')); i.focus(); } },
      onChange: fn => inputs.forEach(i => i.addEventListener('change', fn))
    };
  }

  function clueHint(q) {
    const a = q.answers[0];
    const words = a.split(' ');
    return words.length > 1 ? `(${words.length} words)` : `(${a.length} letters)`;
  }

  function widgetText(q, ctx) {
    const inp = h('input', {
      type: 'text', class: 'fill', autocomplete: 'off', autocapitalize: 'sentences', autocorrect: 'on', spellcheck: 'true', lang: 'lt',
      'aria-label': 'Your answer', size: q.strict ? 3 : null, placeholder: q.strict ? null : 'Type your answer'
    });
    inp.value = ctx.resp || '';
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); ctx.onEnter(); } });
    const inline = q.q.includes('___');
    const echo = inline && h('span', { class: 'blank echo', 'aria-hidden': 'true' });
    const sync = () => { if (echo) echo.textContent = inp.value; };
    inp.addEventListener('input', sync);
    sync();
    const prompt = h('p', { class: 'qprompt', lang: inline ? 'lt' : null }, inline ? blankPrompt(q.q, echo) : q.q,
      q.type === 'clue' && [' ', h('span', { class: 'hint-len' }, clueHint(q))]);
    return {
      node: h('div', { class: 'textitem' }, prompt, inp),
      input: inp,
      get: () => (inp.value.trim() ? inp.value.trim() : null),
      lock: res => { inp.readOnly = true; inp.classList.add(res && res.ok ? 'is-right' : 'is-wrong'); },
      focus: () => inp.focus(),
      onChange: fn => inp.addEventListener('input', fn)
    };
  }

  function widgetOrder(q, s, resp) {
    const words = q.answers[0].replace(/[.!?]+$/, '').split(' ');
    let tiles = s.orders[q.id];
    if (!tiles) {
      tiles = shuffle(words);
      for (let n = 0; n < 6 && tiles.join(' ') === words.join(' '); n++) tiles = shuffle(words);
      s.orders[q.id] = tiles;
    }
    let placed = [];
    if (Array.isArray(resp)) {
      const used = new Set();
      resp.forEach(w => { const i = tiles.findIndex((t, k) => t === w && !used.has(k)); if (i >= 0) { used.add(i); placed.push(i); } });
    }
    let locked = false;
    const line = h('div', { class: 'line', role: 'group', 'aria-label': 'Your sentence' });
    const bank = h('div', { class: 'bank', role: 'group', 'aria-label': 'Word bank' });
    const listeners = [];
    function draw(focus) {
      line.replaceChildren(...placed.map(i => h('button', { type: 'button', class: 'tile placed', lang: 'lt', onclick: () => { if (locked) return; placed = placed.filter(x => x !== i); draw('line'); } }, tiles[i])));
      if (!placed.length) line.append(h('span', { class: 'hint' }, 'Tap the words to build the sentence'));
      bank.replaceChildren(...tiles.map((t, i) => placed.includes(i)
        ? h('span', { class: 'tile ghost', 'aria-hidden': 'true' }, t)
        : h('button', { type: 'button', class: 'tile', lang: 'lt', onclick: () => { if (locked) return; placed.push(i); draw('bank'); } }, t)));
      if (focus === 'bank') { const b = bank.querySelector('button'); if (b) b.focus(); }
      if (focus === 'line') { const b = line.querySelector('button') || bank.querySelector('button'); if (b) b.focus(); }
      listeners.forEach(fn => fn());
    }
    draw();
    return {
      node: [h('p', { class: 'qprompt' }, q.q.replace(/^Build the sentence: /, '')), h('div', { class: 'order' }, line, bank,
        h('button', { type: 'button', class: 'btn tiny ghost', onclick: () => { if (locked) return; placed = []; draw('bank'); } }, 'Clear'))],
      get: () => (placed.length ? placed.map(i => tiles[i]) : null),
      full: () => placed.length === tiles.length,
      lock: res => { locked = true; line.classList.add('locked', res && res.ok ? 'is-right' : 'is-wrong'); },
      focus: () => { const b = bank.querySelector('button'); if (b) b.focus(); },
      onChange: fn => listeners.push(fn)
    };
  }

  function widgetMatch(q, s, resp) {
    const rights = s.orders[q.id] || (s.orders[q.id] = shuffle(q.pairs.map(p => p[1])));
    const selects = q.pairs.map(p => {
      const sel = h('select', { 'aria-label': p[0] }, h('option', { value: '' }, 'Choose…'), rights.map(r => h('option', { value: r }, r)));
      return sel;
    });
    selects.forEach((sel, i) => { if (resp && resp[i]) sel.value = resp[i]; });
    const rows = q.pairs.map((p, i) => h('div', { class: 'mrow' }, h('span', { class: 'ml', lang: 'lt' }, p[0]), selects[i]));
    return {
      node: [h('p', { class: 'qprompt' }, q.q), h('div', { class: 'match' }, rows)],
      get: () => (selects.some(x => x.value) ? selects.map(x => x.value) : null),
      full: () => selects.every(x => x.value),
      lock: () => selects.forEach((sel, i) => {
        sel.disabled = true;
        rows[i].classList.add(sel.value === q.pairs[i][1] ? 'is-right' : 'is-wrong');
      }),
      focus: () => selects[0].focus(),
      onChange: fn => selects.forEach(x => x.addEventListener('change', fn))
    };
  }

  function buildWidget(q, page, s, resp, ctx) {
    if (CHOICE_TYPES.has(q.type)) return widgetChoice(q, page, s, resp);
    if (TEXT_TYPES.has(q.type)) return widgetText(q, Object.assign({ resp }, ctx));
    if (q.type === 'order') return widgetOrder(q, s, resp);
    return widgetMatch(q, s, resp);
  }
  const isAnswered = w => (w.full ? w.full() : w.get() != null);

  /* ---------- Test: one item per screen ---------- */
  function viewTest() {
    const s = session;
    const st = s.steps[s.idx], q = st.q, page = st.page;
    const total = s.steps.length;
    const isLast = s.idx === total - 1;
    const exam = s.mode === 'mock';
    const mock = exam && !s.instant;
    let checked = false;

    const prior = mock ? s.answers[q.id] : null;
    const w = buildWidget(q, page, s, prior && prior.response, { onEnter: () => primary() });
    const answered = () => isAnswered(w);

    function save() {
      if (!mock) return;
      const r = w.get();
      if (r == null) delete s.answers[q.id]; else s.answers[q.id] = { response: r };
    }
    function jump(to) { save(); s.idx = to; viewTest(); }
    function nextMock() {
      save();
      if (!isLast) { s.idx++; viewTest(); return; }
      const unanswered = s.uniq.filter(x => !s.answers[x.id]).length;
      if (unanswered && !confirm(`You left ${plural(unanswered, 'item')} unanswered. Finish anyway?`)) return;
      finish();
    }
    let moved = false, autoNext = null;
    function cont() {
      if (moved || session !== s) return;
      moved = true; clearTimeout(autoNext);
      s.idx++; if (s.idx >= s.steps.length) finish(); else viewTest();
    }
    const holdAutoNext = () => { clearTimeout(autoNext); autoNext = null; };
    function primary() {
      if (mock) nextMock();
      else if (!checked) checkItem();
      else cont();
    }

    const bar = h('div', { class: 'bar', role: 'region', 'aria-label': mock ? 'Navigation' : 'Check your answer' });
    const barIn = h('div', { class: 'bar-in' });
    bar.append(barIn);
    const spacer = h('div', { class: 'bar-space', 'aria-hidden': 'true' });
    const fitSpacer = () => { spacer.style.height = bar.offsetHeight + 'px'; };

    let primaryBtn;
    if (mock) {
      primaryBtn = h('button', { class: 'btn primary', type: 'button', id: 'next', onclick: nextMock }, isLast ? 'Finish' : 'Next');
      barIn.append(h('button', { class: 'btn ghost', type: 'button', disabled: s.idx === 0, onclick: () => jump(s.idx - 1) }, 'Back'), primaryBtn);
    } else {
      primaryBtn = h('button', { class: 'btn primary wide', type: 'button', id: 'check', onclick: checkItem }, 'Check');
      barIn.append(primaryBtn);
    }
    function update() {
      if (mock) {
        if (!isLast) primaryBtn.textContent = answered() ? 'Next' : 'Skip';
        primaryBtn.classList.toggle('primary', isLast || answered());
      }
      else primaryBtn.disabled = !answered();
    }
    if (w.onChange) w.onChange(update);
    update();

    const keys = TEXT_TYPES.has(q.type) && h('div', { class: 'dia', role: 'group', 'aria-label': 'Lithuanian letters' },
      'ąčęėįšųūž'.split('').map(ch => h('button', {
        type: 'button', class: 'key', 'aria-label': 'Insert ' + ch,
        onmousedown: e => e.preventDefault(),
        onclick: () => { if (!w.input.readOnly) insertAt(w.input, ch); }
      }, ch)));

    function checkItem() {
      if (checked) return;
      if (!answered()) { announce(q.type === 'order' ? 'Use every word first.' : 'Answer first.'); w.focus(); return; }
      checked = true;
      const r = w.get(), res = check(q, r);
      if (!(q.id in s.first)) { s.first[q.id] = res.ok; s.firstResp[q.id] = r; recordFirst(q, res.ok); }
      else if (s.mode !== 'words' && s.mode !== 'endings') recordLater(q, res.ok);   // a missed word or form stays first in line for the next round
      s.right[q.id] = res.ok;
      s.answers[q.id] = { response: r };
      saveAll();
      w.lock(res);
      if (keys) keys.remove();
      const again = repeatsMisses(s) && !res.ok;
      if (again) s.steps.push(Object.assign({}, st));
      const last = s.idx + 1 >= s.steps.length;
      bar.className = 'bar fb ' + (res.ok ? 'ok' : 'bad');
      const fb = feedback(q, r, res, again);
      barIn.replaceChildren(fb,
        h('button', { class: 'btn primary wide', type: 'button', id: 'next', onclick: cont }, last ? 'See results' : 'Continue'));
      announce(res.ok ? 'Correct.' : 'Not quite.');
      fitSpacer();
      if (res.ok && !res.note && !last && autoNextMs() > 0) {
        autoNext = setTimeout(cont, autoNextMs());
        fb.querySelectorAll('details').forEach(d => d.addEventListener('toggle', holdAutoNext));
      }
      const next = document.getElementById('next');
      next.classList.add('autofocus');
      next.addEventListener('blur', () => next.classList.remove('autofocus'), { once: true });
      next.focus({ preventScroll: true });
    }

    keyHandler = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target, tag = t.tagName;
      const typing = (tag === 'INPUT' && t.type === 'text') || tag === 'SELECT' || tag === 'TEXTAREA';
      if (typing) return;
      if (/^[1-9]$/.test(e.key) && w.pick && !checked) { e.preventDefault(); w.pick(Number(e.key) - 1); }
      else if (e.key === 'Enter' && !['BUTTON', 'A', 'SUMMARY'].includes(tag)) { e.preventDefault(); primary(); }
    };

    const answeredCount = s.uniq.filter(x => s.answers[x.id]).length;
    const left = repeatsMisses(s) ? s.uniq.filter(x => !s.right[x.id]).length : 0;
    const progressPct = repeatsMisses(s)
      ? Math.round(100 * (1 - left / Math.max(1, s.uniq.length)))
      : Math.round(100 * s.idx / total);
    const counter = repeatsMisses(s) ? `${left} to go` : `${s.idx + 1} / ${total}`;
    const quit = () => { if (leaveGuard({ preventDefault() {} })) location.hash = '#/'; };

    const overview = mock && h('details', { class: 'overview', open: s.ovOpen ? true : null, ontoggle: e => { s.ovOpen = e.target.open; } },
      h('summary', null, `${answeredCount} of ${s.uniq.length} answered · jump to an item`),
      h('div', { class: 'ov' }, s.pages.map((p, pi) => h('div', { class: 'ov-ex' },
        h('span', { class: 'ov-l', lang: 'lt' }, `${pi + 1} pratimas`),
        h('div', { class: 'ov-items' }, p.items.map((it, k) => {
          const i = s.steps.findIndex(x => x.q === it);
          const done = !!s.answers[it.id];
          return h('button', {
            type: 'button', class: 'ov-b' + (done ? ' done' : '') + (i === s.idx ? ' current' : ''),
            'aria-label': `Item ${pi + 1}${itemLetter(k)}, ${done ? 'answered' : 'not answered'}`, 'aria-current': i === s.idx ? 'step' : null,
            onclick: () => jump(i)
          }, itemLetter(k));
        }))))));

    const exNo = st.ex + 1, itemNo = `${exNo}${itemLetter(st.k)})`;
    const exHead = h('div', { class: 'exhead' },
      h('p', { class: 'ex-no' },
        h('span', { class: 'ex-tag', lang: 'lt' }, `${exNo} pratimas`),
        h('span', { class: 'ex-of' }, ` Exercise ${exNo} of ${s.pages.length}` + (exam ? '' : ` · ${groupById[q.group].title} · ${q.word ? catById[q.cat].title : q.ending ? 'Endings' : areaTitle(q.area)}`))),
      h('h1', { class: 'ex-h', id: 'ex-h', tabindex: '-1', lang: 'lt' }, page.instr),
      h('p', { class: 'gloss' }, page.gloss),
      st.n > 1 && h('p', { class: 'ex-same' },
        h('span', { class: 'ex-dots', 'aria-hidden': 'true' }, Array.from({ length: st.n }, (_, k) =>
          h('span', { class: 'ex-dot' + (k === st.k ? ' current' : '') + (k < st.k || (mock && s.answers[page.items[k].id]) ? ' done' : '') }, `${exNo}${itemLetter(k)}`))),
        h('span', { class: 'sr-only' }, `this is item ${itemNo}`)));
    const itemDiv = h('div', { class: 'item t-' + q.type, 'data-qid': q.id }, w.node, keys);
    const promptEl = itemDiv.querySelector('.qprompt');
    const mark = h('span', { class: 'item-no', lang: 'en' }, itemNo + ' ');
    if (promptEl) promptEl.prepend(mark); else itemDiv.prepend(h('p', { class: 'qprompt' }, mark));

    mount(
      h('div', { class: 'ttop' },
        h('button', { class: 'xbtn', type: 'button', 'aria-label': exam ? 'Quit the test' : 'Quit this round', onclick: quit }, h('span', { 'aria-hidden': 'true' }, '✕')),
        h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(progressPct), 'aria-label': s.title }, h('span', { style: `width:${progressPct}%` })),
        h('span', { class: 'count' }, counter)),
      overview,
      h('section', { class: 'step', 'aria-labelledby': 'ex-h' },
        exHead,
        page.text && h('div', { class: 'reading', lang: 'lt' }, page.text),
        page.bank && h('p', { class: 'wbank', lang: 'lt' }, page.bank.map(x => h('span', null, x))),
        itemDiv),
      spacer,
      bar
    );
    document.body.classList.add('focus');
    fitSpacer();
    setTimeout(() => {
      if (w.input) w.input.focus({ preventScroll: true });
      else { const hd = document.getElementById('ex-h'); if (hd) hd.focus({ preventScroll: true }); }
    }, 0);
  }

  function revisePara(q, newTab) {
    return h('p', { class: 'rev' }, 'Revise: ', h('a', { href: '#/revise/' + q.topic, target: newTab ? '_blank' : null, rel: newTab ? 'noopener' : null },
      topicTitle(q.topic) + (newTab ? ' (opens in a new tab)' : '')));
  }

  function feedback(q, resp, res, again) {
    if (res.ok) {
      return h('div', { class: 'fbc' },
        h('p', { class: 'fb-h' }, h('span', { 'aria-hidden': 'true' }, '✓ '), 'Correct'),
        res.note && h('p', { class: 'note' }, res.note),
        h('details', null, h('summary', null, 'Why'), h('p', { class: 'why', html: q.why })));
    }
    return h('div', { class: 'fbc' },
      h('p', { class: 'fb-h' }, h('span', { 'aria-hidden': 'true' }, '✗ '), 'Not quite'),
      h('div', { class: 'ans' }, 'Correct answer: ', correctNode(q)),
      h('p', { class: 'yours' }, 'You answered: ', h('em', { lang: 'lt' }, showResponse(q, resp))),
      res.note && h('p', { class: 'note' }, res.note),
      h('p', { class: 'why', html: q.why }),
      revisePara(q, true),
      again && h('p', { class: 'fine' }, 'This one comes back later in the round.'));
  }

  /* ---------- Results ---------- */
  function ring(p) {
    const r = 54, c = 2 * Math.PI * r;
    return h('div', { class: 'ring', html: `<svg viewBox="0 0 140 140" role="img" aria-label="${p} percent"><circle class="ring-bg" cx="70" cy="70" r="${r}"/><circle class="ring-fg ${band(p)}" cx="70" cy="70" r="${r}" stroke-dasharray="${(c * p / 100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 70 70)"/><text x="70" y="78" text-anchor="middle" class="ring-t">${p}%</text></svg>` });
  }

  function viewResults() {
    const s = session, r = s.result;
    const weakTopics = Object.entries(r.byTopic).filter(([, v]) => v[0] < v[1]).sort((a, b) => pct(a[1][0], a[1][1]) - pct(b[1][0], b[1][1]));
    let compare = '';
    if (r.mode === 'mock' && r.prevMock) {
      const d = r.pct - r.prevMock.pct;
      compare = d === 0 ? `Same as your previous mock test (${r.prevMock.pct}%).` : `${d > 0 ? 'Up' : 'Down'} ${Math.abs(d)} points from your previous mock test (${r.prevMock.pct}%).`;
    }
    const headline = r.pct >= 85 ? 'Strong result.' : r.pct >= 70 ? 'Solid, with a few gaps to close.' : r.pct >= 50 ? 'Getting there. Revise the topics below, then try again.' : 'Start with the topics below, then retry the items you missed.';
    const missed = r.missed.map(id => qById[id]).filter(Boolean);
    const reading = groupReading(r.byGroup, r.byArea);
    const words = r.mode === 'words', endings = r.mode === 'endings';
    const formTitle = id => END_FORM[id] && END_FORM[id].label;
    const endTitle = 'Endings: ' + endLabel(r.kinds || [], r.forms || []);

    mount(
      h('section', { class: 'result-head' },
        ring(r.pct),
        h('div', null,
          h('h1', { tabindex: '-1' }, `${r.correct} out of ${r.total}`),
          h('p', { class: 'lede' }, headline),
          compare && h('p', { class: 'fine' }, compare),
          h('p', { class: 'fine' }, `${r.label} · ${fmtTime(r.secs)}${repeatsMisses(s) ? ' · scored on your first try at each item' : ''}`))),
      words
        ? h('section', { class: 'card groups', 'aria-labelledby': 'grp-h' },
          h('h2', { id: 'grp-h' }, 'By group of words'),
          catBars(r.byCat || {}))
        : endings
        ? h('section', { class: 'card groups', 'aria-labelledby': 'grp-h' },
          h('h2', { id: 'grp-h' }, 'By question'),
          catBars(r.byForm || {}, formTitle))
        : h('section', { class: 'card groups', 'aria-labelledby': 'grp-h' },
          h('h2', { id: 'grp-h' }, 'Žodynas and Gramatika'),
          groupBars(r.byGroup, { covers: true }),
          verdict(reading, { missed: r.missed })),
      words
        ? h('div', { class: 'cta-row' },
          missed.length > 0 && h('button', { class: 'btn primary', type: 'button', onclick: () => startWords(missed.map(q => wordById[q.id]).filter(Boolean), 'Words: the ones I missed') }, `Practise the ${plural(missed.length, 'word')} I missed`),
          h('button', { class: missed.length ? 'btn' : 'btn primary', type: 'button', onclick: () => startWords(pickWords(r.cats || [], wordRound()), 'Words: ' + catsLabel(r.cats || [])) }, 'New round, same words'),
          h('a', { class: 'btn ghost', href: '#/words', onclick: () => { session = null; } }, 'Choose other words'))
        : endings
        ? h('div', { class: 'cta-row' },
          missed.length > 0 && h('button', { class: 'btn primary', type: 'button', onclick: () => startEndings(missed.map(q => endById[q.id]).filter(Boolean), 'Endings: the ones I missed', { kinds: r.kinds, forms: r.forms }) }, `Practise the ${plural(missed.length, 'form')} I missed`),
          h('button', { class: missed.length ? 'btn' : 'btn primary', type: 'button', onclick: () => startEndings(pickEndings(r.kinds || [], r.forms || [], endRound()), endTitle, { kinds: r.kinds, forms: r.forms }) }, 'New round, same choices'),
          h('a', { class: 'btn ghost', href: '#/endings', onclick: () => { session = null; } }, 'Change what to practise'))
        : h('div', { class: 'cta-row' },
          missed.length > 0 && h('button', { class: 'btn primary', type: 'button', onclick: () => startSession('retry', pickRetry(r), 'Retry: missed items') }, 'Practise the items I missed'),
          h('button', { class: 'btn', type: 'button', onclick: () => { session = null; location.hash = r.mode === 'mock' ? '#/' : '#/practise'; } }, r.mode === 'mock' ? 'See your practice plan' : 'Back to Practise')),
      weakTopics.length > 0 && h('section', null,
        h('h2', null, 'Topics to revise'),
        h('ul', { class: 'topics' }, weakTopics.map(([t, v]) => h('li', { class: 'topic' },
          h('div', { class: 'topic-main' }, h('span', { class: 'topic-name' }, topicTitle(t)), h('span', { class: 'topic-sub' }, `${v[0]} of ${v[1]} right`)),
          h('div', { class: 'meter-wrap' }, h('div', { class: 'meter ' + band(pct(v[0], v[1])), role: 'img', 'aria-label': `${pct(v[0], v[1])}%` }, h('span', { style: `width:${pct(v[0], v[1])}%` }))),
          h('div', { class: 'topic-actions' }, h('a', { class: 'btn small', href: '#/revise/' + t }, 'Revise')))))),
      missed.length === 0 && h('p', { class: 'lede' }, words ? 'Every word right on the first try.' : endings ? 'Every form right on the first try.' : 'No mistakes this time. Try a mock test again later to keep it fresh.'),
      missed.length > 0 && h('section', null,
        h('h2', null, words ? `Words you missed (${missed.length})` : endings ? `Forms you missed (${missed.length})` : `Your mistakes (${missed.length})`),
        missed.map((q, i) => reviewItem(q, s.firstResp[q.id], missed.length <= 6 || i === 0)))
    );
  }

  function reviewItem(q, resp, open) {
    const src = q.ex && exById[q.ex];
    return h('details', { class: 'review', open: open ? true : null },
      h('summary', null, h('span', { lang: 'lt' }, promptText(q)), h('span', { class: 'chip ' + q.group }, groupById[q.group].title)),
      src && h('p', { class: 'fine' }, h('span', { lang: 'lt' }, src.instr), ` (${src.gloss})`),
      h('p', null, 'You answered: ', h('em', { lang: 'lt' }, showResponse(q, resp))),
      h('div', { class: 'ans' }, 'Correct answer: ', correctNode(q)),
      h('p', { class: 'why', html: q.why }),
      revisePara(q, false));
  }

  /* ---------- My progress (history, account, settings) ---------- */
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  function marker(kind, cx, cy, title) {
    const t = title ? `<title>${esc(title)}</title>` : '';
    if (kind === 'zodynas') return `<rect class="mk-z" x="${(cx - 4).toFixed(1)}" y="${(cy - 4).toFixed(1)}" width="8" height="8">${t}</rect>`;
    if (kind === 'gramatika') return `<path class="mk-g" d="M${cx.toFixed(1)} ${(cy - 5).toFixed(1)} l5 8.5 h-10 z">${t}</path>`;
    return `<circle class="mk-o" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5">${t}</circle>`;
  }
  // One point per day. Overall counts every round, word and endings drills included; the Žodynas and
  // Gramatika lines come from mock tests and practice only, because drills carry no group tallies.
  function dailyScores(entries) {
    const days = new Map();
    entries.forEach(e => {
      if (!e.total) return;
      const z = (e.byGroup && e.byGroup.zodynas) || [0, 0], g = (e.byGroup && e.byGroup.gramatika) || [0, 0];
      const d = new Date(e.t), key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const day = days.get(key) || { date: d, z: [0, 0], g: [0, 0], o: [0, 0] };
      day.z[0] += z[0]; day.z[1] += z[1]; day.g[0] += g[0]; day.g[1] += g[1];
      day.o[0] += e.correct || 0; day.o[1] += e.total;
      days.set(key, day);
    });
    return [...days.values()];
  }
  const fmtDay = d => d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
  function chartSvg(days) {
    const W = 360, H = 230, L = 38, R = 14, T = 12, B = 26;
    const x = i => (days.length === 1 ? L + (W - L - R) / 2 : L + ((W - L - R) * i) / (days.length - 1));
    const y = p => T + (H - T - B) * (1 - p / 100);
    let g = '';
    [0, 25, 50, 75, 100].forEach(v => { g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ylab" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`; });
    const val = (d, k) => (d[k][1] ? pct(d[k][0], d[k][1]) : null);
    const poly = (cls, k) => {
      const pts = days.map((d, i) => ({ i, v: val(d, k) })).filter(o => o.v != null);
      return pts.length > 1 ? `<polyline class="${cls}" points="${pts.map(o => `${x(o.i).toFixed(1)},${y(o.v).toFixed(1)}`).join(' ')}"/>` : '';
    };
    const lines = poly('ln-z', 'z') + poly('ln-g', 'g') + poly('ln-o', 'o');
    let dots = '';
    days.forEach((d, i) => {
      [['zodynas', 'z'], ['gramatika', 'g']].forEach(([gid, k]) => { const v = val(d, k); if (v != null) dots += marker(gid, x(i), y(v), `${fmtDay(d.date)}: ${groupById[gid].title} ${v}% (${d[k][0]} of ${d[k][1]})`); });
      dots += marker('overall', x(i), y(val(d, 'o')), `${fmtDay(d.date)}: ${val(d, 'o')}% overall (${d.o[0]} of ${d.o[1]})`);
    });
    const step = Math.ceil(days.length / 6);
    let xl = '';
    const anchor = i => (days.length > 1 && i === days.length - 1 ? 'end' : 'middle');
    days.forEach((d, i) => {
      if ((i % step === 0 && i + step / 2 < days.length - 1) || i === days.length - 1 || days.length === 1)
        xl += `<text class="xlab" x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="${anchor(i)}">${esc(fmtDay(d.date))}</text>`;
    });
    const last = days[days.length - 1];
    const desc = last ? `Latest day, ${fmtDay(last.date)}: ${val(last, 'o')}% overall, Žodynas ${val(last, 'z') ?? '–'}%, Gramatika ${val(last, 'g') ?? '–'}%.` : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Chart of your score on each of ${plural(days.length, 'day')}. ${esc(desc)}"><title>Score per day</title>${g}${lines}${dots}${xl}</svg>`;
  }
  const legendSwatch = (cls, mk) => `<svg viewBox="0 0 34 14" width="34" height="14" aria-hidden="true">${cls ? `<line class="${cls}" x1="1" x2="33" y1="7" y2="7"/>` : ''}${marker(mk, 17, 7)}</svg>`;

  function download(name, text) {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
    document.body.append(a); a.click(); a.remove();
  }

  function combined(entries) {
    const out = { byGroup: {}, byArea: {} };
    entries.forEach(e => ['byGroup', 'byArea'].forEach(k => Object.entries(e[k] || {}).forEach(([id, v]) => {
      const t = out[k][id] || (out[k][id] = [0, 0]); t[0] += v[0]; t[1] += v[1];
    })));
    return out;
  }

  function viewProgress(toAccount) {
    const days = dailyScores(history);
    const all = combined(history);
    const longReading = groupReading(all.byGroup, all.byArea);

    const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'sr-only', id: 'imp', onchange: ev => {
      const f = ev.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          if (!Array.isArray(d.history) || typeof d.stats !== 'object') throw new Error('bad');
          if (d.version !== 2) { alert('That backup is from the first version of this site. Its scores have no Žodynas / Gramatika data, so v2 starts fresh instead.'); return; }
          if (!confirm(`Replace your current data with this file (${d.history.length} attempts)?`)) return;
          history = d.history; stats = d.stats; if (d.settings) settings = Object.assign(settings, d.settings);
          saveAll(); queueSync(); viewProgress(); announce('Imported.');
        } catch (e) { alert('That file does not look like an export from this site.'); }
      };
      rd.readAsText(f);
      ev.target.value = '';
    } });

    mount(
      h('h1', { tabindex: '-1' }, 'My progress'),
      history.length === 0
        ? h('p', { class: 'lede' }, 'No attempts yet. Take a mock test and your scores will appear here.')
        : [
          days.length > 0 && [
            h('h2', null, 'Your score day by day'),
            h('p', { class: 'fine' }, 'Each point is the share of questions you got right that day. Overall counts every round; Žodynas and Gramatika come from mock tests and practice (word and endings drills have no group).'),
            h('div', { class: 'card chart', html: chartSvg(days) }),
            h('ul', { class: 'legend fine' },
              h('li', { html: legendSwatch('ln-o', 'overall') + ' Overall' }),
              h('li', { html: legendSwatch('ln-z', 'zodynas') + ' Žodynas' }),
              h('li', { html: legendSwatch('ln-g', 'gramatika') + ' Gramatika' }))],
          h('section', { class: 'card groups', 'aria-labelledby': 'lt-h' },
            h('h2', { id: 'lt-h' }, 'Where am I weaker? All attempts combined'),
            h('p', { class: 'fine' }, `Every first-try answer from ${plural(history.length, 'attempt')} (${sum(Object.values(all.byGroup).map(v => v[1]))} answers), so it is steadier than a single test.`),
            groupBars(all.byGroup, { covers: true }),
            verdict(longReading, { longTerm: true })),
          h('h2', null, 'Area accuracy, all attempts'),
          GROUPS.map(g => {
            const list = areasOf(g.id).map(a => ({ a, v: all.byArea[a.id] })).filter(o => o.v && o.v[1]);
            if (!list.length) return null;
            return h('section', null,
              h('h3', null, groupName(g.id)),
              h('ul', { class: 'topics' }, list.sort((x, y) => pct(x.v[0], x.v[1]) - pct(y.v[0], y.v[1])).map(({ a, v }) => h('li', { class: 'topic' },
                h('div', { class: 'topic-main' }, h('span', { class: 'topic-name' }, a.title), h('span', { class: 'topic-sub' }, `${v[0]} of ${v[1]} answers right`)),
                h('div', { class: 'meter-wrap' }, h('div', { class: 'meter ' + band(pct(v[0], v[1])), role: 'img', 'aria-label': `${pct(v[0], v[1])}%` }, h('span', { style: `width:${pct(v[0], v[1])}%` })), h('span', { class: 'meter-txt' }, pct(v[0], v[1]) + '%')),
                h('div', { class: 'topic-actions' }, h('button', { class: 'btn small ghost', type: 'button', onclick: () => startSession('area', pickArea(a.id), 'Area: ' + a.title) }, 'Practise'))))));
          })
        ],
      h('section', { class: 'acct', 'aria-labelledby': 'acct-h' },
        h('h2', { id: 'acct-h' }, 'Account and sync'),
        h('div', { id: 'acct-box' })),
      h('h2', null, 'Settings and backup'),
      h('div', { class: 'card' },
        answerMode(),
        feedbackMode(),
        h('label', { class: 'check' },
          h('input', { type: 'checkbox', checked: settings.strict ? true : null, onchange: ev => { settings.strict = ev.target.checked; saveSettings(); } }),
          h('span', null, 'Strict spelling: typed answers must include letters like ą, č, ė exactly. When off, a missing mark inside a word still counts (you are shown the right spelling), but a missing mark on the last letter does not, because it usually changes the case (Palanga vs Palangą).')),
        h('p', { class: 'fine' }, storageOK
          ? (acct.user ? 'You are signed in, so your scores sync to your account. A backup file is still a good extra copy.'
            : 'Your scores are saved in this browser only. Sign in above to sync them between phone and laptop, or export a backup file now and then.')
          : 'Saving is blocked in this browser, so nothing is stored between visits.'),
        h('div', { class: 'cta-row' },
          h('button', { class: 'btn', type: 'button', onclick: () => download(`lithuanian-a1-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ version: 2, history, stats, settings }, null, 2)) }, 'Export backup'),
          h('label', { class: 'btn ghost', for: 'imp', tabindex: '0', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); } } }, 'Import backup'),
          file,
          h('button', { class: 'btn danger', type: 'button', onclick: () => {
            const msg = acct.user ? 'Delete all your scores and progress, on this device and in your account? This cannot be undone.' : 'Delete all your scores and progress on this device? This cannot be undone.';
            if (confirm(msg)) { history = []; stats = {}; syncMeta.resetAt = Date.now(); saveAll(); syncNow(); viewProgress(); }
          } }, 'Delete all data')))
    );
    viewAccount();
    if (toAccount) document.getElementById('acct-h').scrollIntoView();
  }

  /* ---------- Account (sign in to sync) ---------- */
  let signin = { step: 'email', email: '', busy: false, error: '', info: '' };

  function viewAccount() {
    const box = document.getElementById('acct-box');
    if (!box) return;
    const fill = (...nodes) => box.replaceChildren(...nodes.flat(Infinity).filter(Boolean));
    const intro = h('p', null, 'Signing in only saves your progress to your account, so you can carry on from your phone or another computer. Without signing in, everything still works and stays in this browser.');
    if (!SYNC.configured) {
      return fill(intro,
        h('div', { class: 'card' },
          h('p', null, h('strong', null, 'Sign-in is not switched on yet.')),
          h('p', { class: 'fine' }, 'It needs a free Supabase project. The steps are in README.md under “Sign in and sync”; once sync-config.js has the project address and key, this page shows a sign-in form.')));
    }
    if (acct.user) {
      signin = { step: 'email', email: '', busy: false, error: '', info: '' };
      return fill(
        h('div', { class: 'card account' },
          h('p', null, 'Signed in as ', h('strong', null, acct.user.email || 'you'), '.'),
          syncStatus(),
          h('p', { class: 'fine' }, `This device has ${plural(history.length, 'attempt')}. Progress syncs after every round and when you open the site.`),
          h('div', { class: 'cta-row' },
            h('button', { class: 'btn primary', type: 'button', onclick: () => syncNow() }, 'Sync now'),
            h('button', { class: 'btn', type: 'button', onclick: async ev => {
              ev.target.disabled = true;
              try { await syncNow(); await SYNC.signOut(); } catch (e) { /* signed out locally anyway */ }
              acct.user = null; acct.status = 'idle'; acct.at = null; signin = { step: 'email', email: '', busy: false, error: '', info: '' };
              refreshAccountBits(); viewAccount(); announce('Signed out. Your progress stays on this device.');
            } }, 'Sign out')),
          h('p', { class: 'fine' }, 'Signing out keeps your progress on this device.')));
    }

    const err = signin.error && h('p', { class: 'sync-status bad', role: 'alert' }, signin.error);
    const run = async (fn) => {
      signin.busy = true; signin.error = ''; viewAccount();
      try { await fn(); } catch (e) {
        signin.error = e && e.message === 'offline' ? 'Could not reach the sign-in service. Check your connection.' : (e && e.message) || 'Something went wrong. Try again.';
      }
      signin.busy = false;
      if (!acct.user) viewAccount();
    };

    const urlErr = SYNC.urlError && SYNC.urlError();
    const urlAlert = urlErr && h('p', { class: 'sync-status bad', role: 'alert' }, `Sign-in did not finish: ${urlErr}`);
    const fileNote = !SYNC.linkHere && h('p', { class: 'fine' }, 'Signing in sends you back to the site’s web address, so it works on the online site (or a local server), not when index.html is opened as a file.');
    const google = SYNC.google && h('div', { class: 'card account' },
      h('button', { class: 'btn google', type: 'button', disabled: !SYNC.googleHere || signin.busy || null,
        onclick: () => run(() => SYNC.signInWithGoogle()) },
        h('span', { class: 'g-mark', 'aria-hidden': 'true' }, 'G'), 'Continue with Google'));
    const page = (...cards) => fill(intro, urlAlert, fileNote, cards);

    if (signin.step === 'email') {
      const email = h('input', { class: 'field', id: 'acc-email', type: 'email', autocomplete: 'email', inputmode: 'email', required: true, value: signin.email || null, placeholder: 'you@example.com' });
      const form = h('form', { class: 'card account', novalidate: true, onsubmit: ev => {
        ev.preventDefault();
        const v = email.value.trim();
        signin.email = v;
        if (!/^\S+@\S+\.\S+$/.test(v)) { signin.error = 'Enter your email address.'; viewAccount(); return; }
        run(async () => { await SYNC.sendCode(v); signin.step = 'sent'; });
      } },
        h('label', { for: 'acc-email' }, h('strong', null, 'Your email')),
        email,
        h('p', { class: 'fine' }, 'We email you a sign-in link. No password needed.'),
        err,
        h('button', { class: 'btn primary', type: 'submit', disabled: !SYNC.linkHere || signin.busy || null }, signin.busy ? 'Sending…' : 'Email me a sign-in link'));
      page(google, google && h('p', { class: 'or' }, 'or use your email'), form);
      if (signin.error && SYNC.linkHere) email.focus();
      return;
    }

    // A 6-digit code only arrives if the Supabase email template includes {{ .Token }} (needs custom SMTP).
    const code = h('input', { class: 'field code', id: 'acc-code', type: 'text', inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9]*', maxlength: '10', required: true, placeholder: '123456' });
    const codeForm = h('form', { class: 'account', novalidate: true, onsubmit: ev => {
      ev.preventDefault();
      const v = code.value.replace(/\D/g, '');
      if (v.length < 6) { signin.error = 'Enter the code from the email.'; viewAccount(); return; }
      run(async () => {
        const u = await SYNC.verifyCode(signin.email, v);
        acct.user = u; signin = { step: 'email', email: '', busy: false, error: '', info: '' };
        refreshAccountBits(); viewAccount(); announce('Signed in.');
        syncNow();
      });
    } },
      h('label', { for: 'acc-code' }, h('strong', null, 'Code from the email')),
      code,
      h('button', { class: 'btn', type: 'submit', disabled: signin.busy || null }, signin.busy ? 'Checking…' : 'Sign in with the code'));
    page(h('div', { class: 'card account', role: 'status' },
      h('p', null, h('strong', null, 'Check your email.')),
      h('p', null, `We sent a sign-in link to ${signin.email}. Click `, h('strong', null, 'Sign in'), ' in that email, ', h('strong', null, 'in this same browser'), '. This page signs you in by itself.'),
      h('p', { class: 'fine' }, 'It can take a minute; check your spam folder too. On a phone, if the link opens inside the mail app, choose “Open in browser”.'),
      err,
      h('div', { class: 'cta-row' },
        h('button', { class: 'btn ghost', type: 'button', onclick: () => { signin = { step: 'email', email: signin.email, busy: false, error: '', info: '' }; viewAccount(); } }, 'Use a different email'),
        h('button', { class: 'btn ghost', type: 'button', disabled: signin.busy || null, onclick: () => run(async () => { await SYNC.sendCode(signin.email); announce('Sent a new link.'); }) }, 'Send a new link')),
      h('details', { class: 'code-alt', open: signin.error ? true : null }, h('summary', null, 'Got a 6-digit code instead?'), codeForm)));
  }

  /* ---------- boot ---------- */
  function boot() {
    if (!QUESTIONS.length) { document.getElementById('app').textContent = 'The question files did not load. Check that the data folder is next to index.html.'; return; }
    document.querySelectorAll('.nav a, .brand').forEach(a => a.addEventListener('click', ev => {
      if (session && !session.done) { if (!leaveGuard(ev)) return; }
    }));
    window.addEventListener('hashchange', () => {
      const name = location.hash.replace(/^#\/?/, '').split('/')[0];
      if (session && !session.done && name !== 'test' && name !== 'revise') session = null;
      route();
    });
    window.addEventListener('beforeunload', ev => { if (session && !session.done) { ev.preventDefault(); ev.returnValue = ''; } });
    route();
  }
  window.LT_APP = { groupReading, check, mergeData, dailyScores, item: id => qById[id], WORDS, ENDINGS, WEAKER_GAP, MOCK_ITEMS, MOCK_GRAMMAR_SHARE, MOCK_SKIP_TOPICS, pickMock };
  boot();
  markSignedOut();
  startSync();
})();
