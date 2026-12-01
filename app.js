/* Lithuanian A1.1 practice. Plain JavaScript, no build step, no backend.
   Scores live in this browser's localStorage. Use Export on the History page to back them up. */
(function () {
  'use strict';

  /* ---------- configuration ---------- */
  const EXAM_DATE = new Date(2026, 11, 9);   // final test: 9 December 2026
  const EXAM_LABEL = '9 December';
  const MOCK_SIZE = 30;
  const TOPIC_SIZE = 12;
  const WEAK_SIZE = 15;
  const KEYS = { hist: 'ltA1.history.v1', stats: 'ltA1.qstats.v1', set: 'ltA1.settings.v1' };

  /* ---------- data ---------- */
  const QUESTIONS = window.LT_QUESTIONS || [];
  const TOPICS = window.LT_TOPICS || [];
  const GROUPS = window.LT_GROUPS || [];
  const topicById = Object.fromEntries(TOPICS.map(t => [t.id, t]));
  const qById = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
  const topicTitle = id => (topicById[id] ? topicById[id].title : id);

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
  let settings = Object.assign({ strict: false }, store.get(KEYS.set, {}));
  let session = null;

  const saveAll = () => { store.set(KEYS.hist, history); store.set(KEYS.stats, stats); store.set(KEYS.set, settings); };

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
  const fmtTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const fmtDate = iso => new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const band = p => (p >= 85 ? 'high' : p >= 60 ? 'mid' : 'low');

  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const norm = s => s.normalize('NFC').toLowerCase().replace(/[.,!?;:"“”„]/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- checking answers ---------- */
  function check(q, resp) {
    if (resp == null) return { ok: false };
    if (q.type === 'mcq') return { ok: resp === q.answer };
    if (q.type === 'fill') {
      const r = norm(resp);
      if (q.answers.some(a => norm(a) === r)) return { ok: true };
      if (!settings.strict) {
        const hit = q.answers.find(a => strip(norm(a)) === strip(r));
        if (hit) return { ok: true, note: `Spelling: write it as “${hit}”. Letters with marks count in the real test.` };
      }
      return { ok: false };
    }
    if (q.type === 'order') {
      const r = norm(resp.join(' '));
      return { ok: q.answers.some(a => norm(a) === r) };
    }
    if (q.type === 'match') {
      return { ok: resp.length === q.pairs.length && q.pairs.every((p, i) => resp[i] === p[1]) };
    }
    return { ok: false };
  }

  function showResponse(q, resp) {
    if (resp == null || resp === '') return '(no answer)';
    if (q.type === 'order') return resp.join(' ');
    if (q.type === 'match') return q.pairs.map((p, i) => `${p[0]} = ${resp[i] || '?'}`).join('; ');
    return String(resp);
  }
  function correctNode(q) {
    if (q.type === 'mcq') return h('strong', null, q.answer);
    if (q.type === 'fill') return h('strong', null, q.answers.join(' / '));
    if (q.type === 'order') return h('strong', null, q.answers[0]);
    return h('ul', { class: 'pairs' }, q.pairs.map(p => h('li', null, h('strong', null, p[0]), ' = ', p[1])));
  }

  /* ---------- question stats ---------- */
  function topicMastery(id) {
    let seen = 0, correct = 0;
    for (const q of QUESTIONS) {
      if (q.topic !== id) continue;
      const st = stats[q.id];
      if (st) { seen += st.seen; correct += st.correct; }
    }
    return { seen, correct, pct: pct(correct, seen) };
  }
  function recordFirst(q, ok) {
    const st = stats[q.id] || (stats[q.id] = { seen: 0, correct: 0, lastWrong: false });
    st.seen++; if (ok) st.correct++;
    st.lastWrong = !ok;
    st.last = Date.now();
  }
  function recordLater(q, ok) { if (ok && stats[q.id]) stats[q.id].lastWrong = false; }

  /* ---------- building question sets ---------- */
  function sortedBySeen(list) {
    return list.map(q => ({ q, k: (stats[q.id] ? stats[q.id].seen : 0) + Math.random() }))
      .sort((a, b) => a.k - b.k).map(x => x.q);
  }
  function pickMock() {
    const byTopic = {};
    QUESTIONS.forEach(q => (byTopic[q.topic] = byTopic[q.topic] || []).push(q));
    const pools = shuffle(Object.keys(byTopic)).map(t => sortedBySeen(byTopic[t]));
    const out = [];
    for (let round = 0; out.length < MOCK_SIZE; round++) {
      let added = false;
      for (const pool of pools) {
        if (out.length >= MOCK_SIZE) break;
        if (pool[round]) { out.push(pool[round]); added = true; }
      }
      if (!added) break;
    }
    return shuffle(out);
  }
  const pickTopic = id => sortedBySeen(QUESTIONS.filter(q => q.topic === id)).slice(0, TOPIC_SIZE);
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
    const weakTopics = [...new Set(missed.map(q => q.topic))];
    const extra = [];
    for (const t of weakTopics) {
      const cand = sortedBySeen(QUESTIONS.filter(q => q.topic === t && !have.has(q.id)))[0];
      if (cand && extra.length < 6) extra.push(cand);
    }
    return shuffle(missed.concat(extra));
  }

  /* ---------- session ---------- */
  function startSession(mode, qs, title, meta) {
    if (!qs.length) { announce('No questions available for that.'); return; }
    session = {
      mode, title, meta: meta || {}, instant: mode !== 'mock', queue: qs.slice(), uniq: qs.slice(), idx: 0,
      answers: {}, first: {}, firstResp: {}, tries: {}, orders: {}, started: Date.now(), done: false, result: null, saved: false
    };
    location.hash = '#/test';
    if (location.hash === '#/test') route();
  }

  function finish() {
    const s = session;
    if (s.mode === 'mock') {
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
    const byTopic = {};
    s.uniq.forEach(q => {
      const t = byTopic[q.topic] || (byTopic[q.topic] = [0, 0]);
      t[1]++; if (s.first[q.id]) t[0]++;
    });
    const missed = s.uniq.filter(q => !s.first[q.id]).map(q => q.id);
    const prevMock = history.filter(e => e.mode === 'mock').slice(-1)[0] || null;
    const entry = {
      id: Date.now(), t: new Date().toISOString(), mode: s.mode, label: s.title,
      total, correct, pct: pct(correct, total), secs: Math.round((Date.now() - s.started) / 1000), byTopic, missed
    };
    history.push(entry);
    saveAll();
    s.result = Object.assign({ prevMock }, entry);
    s.done = true;
    location.hash = '#/results';
    if (location.hash === '#/results') route();
  }

  /* ---------- layout / routing ---------- */
  function mount(...nodes) {
    const a = $app();
    a.replaceChildren(...nodes.flat(Infinity).filter(Boolean));
    window.scrollTo(0, 0);
    a.focus({ preventScroll: true });
  }

  function route() {
    const hash = location.hash.replace(/^#\/?/, '');
    const [name, arg] = hash.split('/');
    document.querySelectorAll('.nav a').forEach(a => a.removeAttribute('aria-current'));
    const mark = n => { const el = document.querySelector(`.nav a[data-nav="${n}"]`); if (el) el.setAttribute('aria-current', 'page'); };
    if (name === 'test' && session && !session.done) return viewTest();
    if (name === 'results' && session && session.done) return viewResults();
    if (name === 'revise') { mark('revise'); return arg ? viewCard(arg) : viewReviseIndex(); }
    if (name === 'history') { mark('history'); return viewHistory(); }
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

  /* ---------- Home ---------- */
  function daysToExam() {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return Math.round((EXAM_DATE - today) / 864e5);
  }

  function viewHome() {
    const d = daysToExam();
    const countdown = d > 1 ? `${d} days until the final test (${EXAM_LABEL}).`
      : d === 1 ? 'The final test is tomorrow.'
      : d === 0 ? 'The final test is today. Good luck.' : '';
    const mocks = history.filter(e => e.mode === 'mock');
    const best = mocks.length ? Math.max(...mocks.map(e => e.pct)) : null;
    const last = history[history.length - 1];
    const last5 = history.slice(-5);
    const avg5 = last5.length ? Math.round(last5.reduce((a, e) => a + e.pct, 0) / last5.length) : null;
    const weak = pickWeak();

    const stat = (label, value) => h('div', null, h('dt', null, label), h('dd', null, value));

    const topicRows = GROUPS.map(g => {
      const ts = TOPICS.filter(t => t.group === g.id);
      return h('section', { class: 'group' },
        h('h3', null, g.title),
        h('ul', { class: 'topics' }, ts.map(t => {
          const m = topicMastery(t.id);
          const n = QUESTIONS.filter(q => q.topic === t.id).length;
          return h('li', { class: 'topic' },
            h('div', { class: 'topic-main' },
              h('span', { class: 'topic-name' }, t.title),
              h('span', { class: 'topic-sub' }, `${t.lessons} · ${n} questions`)),
            h('div', { class: 'meter-wrap' },
              m.seen
                ? [h('div', { class: 'meter ' + band(m.pct), role: 'img', 'aria-label': `${m.pct}% correct` }, h('span', { style: `width:${m.pct}%` })),
                   h('span', { class: 'meter-txt' }, `${m.pct}% of ${m.seen}`)]
                : h('span', { class: 'meter-txt dim' }, 'Not practised yet')),
            h('div', { class: 'topic-actions' },
              h('button', { class: 'btn small', type: 'button', onclick: () => startSession('topic', pickTopic(t.id), 'Topic: ' + t.title) }, 'Practise'),
              h('a', { class: 'btn small ghost', href: '#/revise/' + t.id }, 'Revise')));
        })));
    });

    mount(
      !storageOK && h('p', { class: 'banner' }, 'This browser is blocking saved data, so your scores will be lost when you close the page. Try a normal (non-private) window.'),
      h('section', { class: 'hero' },
        h('h1', { tabindex: '-1' }, 'Lithuanian A1.1 practice'),
        countdown && h('p', { class: 'lede' }, countdown),
        h('div', { class: 'cta-row' },
          h('button', { class: 'btn primary', type: 'button', onclick: () => startSession('mock', pickMock(), 'Mock test') }, `Take a mock test (${Math.min(MOCK_SIZE, QUESTIONS.length)} questions)`),
          h('button', { class: 'btn', type: 'button', disabled: !weak.length, onclick: () => startSession('weak', weak, 'Weak spots') }, 'Review weak spots')),
        h('p', { class: 'fine' }, weak.length
          ? `The mock test mixes every topic and shows no answers until the end. Weak spots picks ${Math.min(WEAK_SIZE, weak.length)} questions you got wrong before.`
          : 'The mock test mixes every topic and shows no answers until the end. Weak spots unlocks after your first attempt.')),
      history.length > 0 && h('dl', { class: 'stats' },
        stat('Attempts', history.length),
        stat('Last score', last.pct + '%'),
        stat('Best mock test', best == null ? '–' : best + '%'),
        stat('Average of last 5', avg5 + '%')),
      h('h2', null, 'Practise by topic'),
      h('p', { class: 'fine' }, 'Practice mode tells you straight away whether you were right and why.'),
      topicRows
    );
  }

  /* ---------- Revise ---------- */
  function viewReviseIndex() {
    mount(
      h('h1', { tabindex: '-1' }, 'Revise'),
      h('p', { class: 'lede' }, 'One card per topic, built from your lessons and the two cheatsheets.'),
      GROUPS.map(g => h('section', { class: 'group' },
        h('h3', null, g.title),
        h('ul', { class: 'plain' }, TOPICS.filter(t => t.group === g.id).map(t =>
          h('li', null, h('a', { href: '#/revise/' + t.id }, t.title), h('span', { class: 'topic-sub' }, ' ' + t.lessons))))))
    );
  }

  function viewCard(id) {
    const t = topicById[id];
    if (!t) return viewReviseIndex();
    const m = topicMastery(id);
    const i = TOPICS.indexOf(t);
    mount(
      h('p', { class: 'crumb' }, h('a', { href: '#/revise' }, 'All topics')),
      h('h1', { tabindex: '-1' }, t.title),
      h('p', { class: 'topic-sub' }, `${t.lessons}${m.seen ? ` · you are at ${m.pct}% on this topic` : ''}`),
      h('div', { class: 'card prose', html: t.html }),
      h('div', { class: 'cta-row' },
        h('button', { class: 'btn primary', type: 'button', onclick: () => startSession('topic', pickTopic(id), 'Topic: ' + t.title) }, 'Practise this topic')),
      h('p', { class: 'pager' },
        i > 0 && h('a', { href: '#/revise/' + TOPICS[i - 1].id }, 'Previous: ' + TOPICS[i - 1].title),
        i < TOPICS.length - 1 && h('a', { href: '#/revise/' + TOPICS[i + 1].id }, 'Next: ' + TOPICS[i + 1].title))
    );
  }

  /* ---------- Test ---------- */
  function promptNode(q) {
    const parts = q.q.split('___');
    const kids = [];
    parts.forEach((p, i) => { kids.push(p); if (i < parts.length - 1) kids.push(h('span', { class: 'blank', 'aria-label': 'blank' })); });
    return h('p', { class: 'prompt' }, kids);
  }

  function insertAt(inp, ch) {
    const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart;
    const e = inp.selectionEnd == null ? s : inp.selectionEnd;
    inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e);
    inp.setSelectionRange(s + ch.length, s + ch.length);
    inp.focus();
    inp.dispatchEvent(new Event('input'));
  }

  function widgetMcq(q, s, resp) {
    const opts = s.orders[q.id] || (s.orders[q.id] = shuffle(q.options));
    const name = 'o' + Math.random().toString(36).slice(2);
    const inputs = [];
    const node = h('div', { class: 'opts', role: 'radiogroup', 'aria-label': 'Choose an answer' }, opts.map(o => {
      const inp = h('input', { type: 'radio', name, value: o });
      if (resp === o) inp.checked = true;
      inputs.push(inp);
      return h('label', { class: 'opt' }, inp, h('span', null, o));
    }));
    return {
      node,
      get: () => { const c = inputs.find(i => i.checked); return c ? c.value : null; },
      lock: () => inputs.forEach(i => {
        i.disabled = true;
        if (i.value === q.answer) i.parentNode.classList.add('is-right');
        else if (i.checked) i.parentNode.classList.add('is-wrong');
      }),
      focus: () => (inputs.find(i => i.checked) || inputs[0]).focus(),
      onChange: fn => inputs.forEach(i => i.addEventListener('change', fn))
    };
  }

  function widgetFill(q, resp, onEnter) {
    const inp = h('input', { type: 'text', class: 'fill', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off', spellcheck: 'false', lang: 'lt', 'aria-label': 'Your answer' });
    inp.value = resp || '';
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); onEnter(); } });
    const keys = h('div', { class: 'dia', role: 'group', 'aria-label': 'Lithuanian letters' },
      'ąčęėįšųūž'.split('').map(ch => h('button', {
        type: 'button', class: 'key', 'aria-label': 'Insert ' + ch,
        onmousedown: e => e.preventDefault(), onclick: () => insertAt(inp, ch)
      }, ch)));
    return {
      node: h('div', { class: 'fillwrap' }, inp, keys),
      get: () => (inp.value.trim() ? inp.value.trim() : null),
      lock: () => { inp.readOnly = true; keys.querySelectorAll('button').forEach(b => { b.disabled = true; }); },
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
    const line = h('div', { class: 'line', 'aria-label': 'Your sentence' });
    const bank = h('div', { class: 'bank', 'aria-label': 'Word bank' });
    const listeners = [];
    function draw(focus) {
      line.replaceChildren(...placed.map(i => h('button', { type: 'button', class: 'tile placed', onclick: () => { if (locked) return; placed = placed.filter(x => x !== i); draw('line'); } }, tiles[i])));
      if (!placed.length) line.append(h('span', { class: 'hint' }, 'Tap the words to build the sentence'));
      bank.replaceChildren(...tiles.map((t, i) => placed.includes(i)
        ? h('span', { class: 'tile ghost', 'aria-hidden': 'true' }, t)
        : h('button', { type: 'button', class: 'tile', onclick: () => { if (locked) return; placed.push(i); draw('bank'); } }, t)));
      if (focus === 'bank') { const b = bank.querySelector('button'); if (b) b.focus(); }
      if (focus === 'line') { const b = line.querySelector('button') || bank.querySelector('button'); if (b) b.focus(); }
      listeners.forEach(fn => fn());
    }
    draw();
    return {
      node: h('div', { class: 'order' }, line, bank,
        h('button', { type: 'button', class: 'btn small ghost', onclick: () => { if (locked) return; placed = []; draw('bank'); } }, 'Clear')),
      get: () => (placed.length ? placed.map(i => tiles[i]) : null),
      full: () => placed.length === tiles.length,
      lock: () => { locked = true; line.classList.add('locked'); },
      focus: () => { const b = bank.querySelector('button'); if (b) b.focus(); },
      onChange: fn => listeners.push(fn)
    };
  }

  function widgetMatch(q, s, resp) {
    const rights = s.orders[q.id] || (s.orders[q.id] = shuffle(q.pairs.map(p => p[1])));
    const selects = q.pairs.map((p, i) => {
      const sel = h('select', { 'aria-label': 'Meaning of ' + p[0] }, h('option', { value: '' }, 'Choose…'), rights.map(r => h('option', { value: r }, r)));
      if (resp && resp[i]) sel.value = resp[i];
      return sel;
    });
    const rows = q.pairs.map((p, i) => h('div', { class: 'mrow' }, h('span', { class: 'ml' }, p[0]), selects[i]));
    return {
      node: h('div', { class: 'match' }, rows),
      get: () => (selects.some(x => x.value) ? selects.map(x => x.value) : null),
      full: () => selects.every(x => x.value),
      lock: () => selects.forEach((sel, i) => {
        sel.disabled = true;
        const ok = sel.value === q.pairs[i][1];
        rows[i].classList.add(ok ? 'is-right' : 'is-wrong');
        if (!ok) rows[i].append(h('span', { class: 'fix' }, 'Correct: ' + q.pairs[i][1]));
      }),
      focus: () => selects[0].focus(),
      onChange: fn => selects.forEach(x => x.addEventListener('change', fn))
    };
  }

  function buildWidget(q, s, resp, onEnter) {
    if (q.type === 'mcq') return widgetMcq(q, s, resp);
    if (q.type === 'fill') return widgetFill(q, resp, onEnter);
    if (q.type === 'order') return widgetOrder(q, s, resp);
    return widgetMatch(q, s, resp);
  }

  function viewTest() {
    const s = session;
    const q = s.queue[s.idx];
    const prior = s.instant ? null : s.answers[q.id];
    const isLast = s.idx === s.queue.length - 1;
    let checked = false;

    const msg = h('p', { class: 'msg', role: 'status' });
    const fbSlot = h('div', { class: 'fb-slot', 'aria-live': 'polite' });
    const actions = h('div', { class: 'actions' });
    let widget;

    const left = (() => {
      if (s.mode !== 'retry') return null;
      return new Set(s.queue.slice(s.idx).map(x => x.id)).size;
    })();
    const progressText = s.mode === 'retry'
      ? `${left} to get right`
      : `Question ${s.idx + 1} of ${s.queue.length}`;
    const progressPct = s.mode === 'retry'
      ? Math.round(100 * (1 - left / Math.max(1, s.uniq.length)))
      : Math.round(100 * s.idx / s.queue.length);

    function saveCurrent() {
      if (s.mode !== 'mock') return;
      const r = widget.get();
      if (r == null) delete s.answers[q.id]; else s.answers[q.id] = { response: r };
    }
    function go(to) { saveCurrent(); s.idx = to; viewTest(); }

    function submitInstant() {
      if (checked) return;
      const r = widget.get();
      const ready = widget.full ? widget.full() : r != null;
      if (r == null || !ready) { msg.textContent = q.type === 'order' ? 'Use every word first.' : q.type === 'match' ? 'Match every item first.' : q.type === 'fill' ? 'Type your answer first.' : 'Choose an answer first.'; return; }
      msg.textContent = '';
      checked = true;
      const res = check(q, r);
      if (!(q.id in s.first)) { s.first[q.id] = res.ok; s.firstResp[q.id] = r; recordFirst(q, res.ok); }
      else recordLater(q, res.ok);
      s.answers[q.id] = { response: r };
      saveAll();
      if (!res.ok && s.mode === 'retry' && (s.tries[q.id] || 0) < 2) { s.tries[q.id] = (s.tries[q.id] || 0) + 1; s.queue.push(q); }
      widget.lock();
      fbSlot.replaceChildren(feedback(q, r, res));
      announce(res.ok ? 'Correct.' : 'Not quite.');
      actions.replaceChildren(h('button', { class: 'btn primary', type: 'button', id: 'next', onclick: () => { s.idx++; if (s.idx >= s.queue.length) finish(); else viewTest(); } },
        s.idx + 1 >= s.queue.length ? 'See results' : 'Next question'));
      const nb = document.getElementById('next'); if (nb) nb.focus();
    }

    function nextExam() {
      saveCurrent();
      if (isLast) {
        const unanswered = s.queue.filter(x => !s.answers[x.id]).length;
        if (unanswered && !confirm(`You left ${unanswered} question${unanswered > 1 ? 's' : ''} unanswered. Finish anyway?`)) return;
        finish();
      } else { s.idx++; viewTest(); }
    }

    widget = buildWidget(q, s, prior && prior.response, s.instant ? submitInstant : nextExam);
    if (widget.onChange) widget.onChange(() => { msg.textContent = ''; });

    if (s.instant) {
      actions.append(h('button', { class: 'btn primary', type: 'button', onclick: submitInstant }, 'Check answer'));
    } else {
      actions.append(
        h('button', { class: 'btn ghost', type: 'button', disabled: s.idx === 0, onclick: () => go(s.idx - 1) }, 'Previous'),
        h('button', { class: 'btn primary', type: 'button', onclick: nextExam }, isLast ? 'Finish and see score' : 'Next'));
    }

    const dots = !s.instant && h('ol', { class: 'dots', 'aria-label': 'Jump to question' }, s.queue.map((x, i) =>
      h('li', null, h('button', {
        type: 'button', class: 'dot' + (i === s.idx ? ' current' : '') + (s.answers[x.id] ? ' done' : ''),
        'aria-label': `Question ${i + 1}${s.answers[x.id] ? ', answered' : ', not answered'}`, 'aria-current': i === s.idx ? 'step' : null,
        onclick: () => go(i)
      }, String(i + 1)))));

    mount(
      h('div', { class: 'test-top' },
        h('span', { class: 'mode' }, s.title),
        h('button', { class: 'btn small ghost', type: 'button', onclick: () => { if (leaveGuard({ preventDefault() {} })) location.hash = '#/'; } }, 'Quit')),
      h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(progressPct), 'aria-label': 'Progress' }, h('span', { style: `width:${progressPct}%` })),
      h('p', { class: 'progress-txt' }, progressText),
      dots,
      h('section', { class: 'qcard' },
        s.instant && h('p', { class: 'qtopic' }, topicTitle(q.topic)),
        h('h1', { class: 'sr-only', tabindex: '-1' }, progressText),
        promptNode(q),
        widget.node,
        msg),
      fbSlot,
      actions
    );
    setTimeout(() => { if (widget.focus && q.type !== 'order') widget.focus(); }, 0);
  }

  function feedback(q, resp, res) {
    return h('div', { class: 'fb ' + (res.ok ? 'ok' : 'bad') },
      h('p', { class: 'fb-h' }, res.ok ? 'Correct.' : 'Not quite.'),
      !res.ok && h('p', null, 'You answered: ', h('em', null, showResponse(q, resp))),
      !res.ok && h('div', { class: 'ans' }, 'Correct answer: ', correctNode(q)),
      res.note && h('p', { class: 'note' }, res.note),
      h('p', { class: 'why', html: q.why }),
      !res.ok && h('p', null, 'Revise: ', h('a', { href: '#/revise/' + q.topic, target: '_blank', rel: 'noopener' }, topicTitle(q.topic) + ' (opens in a new tab)')));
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
    const headline = r.pct >= 85 ? 'Strong result.' : r.pct >= 70 ? 'Solid, with a few gaps to close.' : r.pct >= 50 ? 'Getting there. Revise the topics below, then try again.' : 'Start with the topics below, then retry the questions you missed.';

    const missed = r.missed.map(id => qById[id]).filter(Boolean);

    mount(
      h('section', { class: 'result-head' },
        ring(r.pct),
        h('div', null,
          h('h1', { tabindex: '-1' }, `${r.correct} out of ${r.total}`),
          h('p', { class: 'lede' }, headline),
          compare && h('p', { class: 'fine' }, compare),
          h('p', { class: 'fine' }, `${r.label} · ${fmtTime(r.secs)}`))),
      h('div', { class: 'cta-row' },
        missed.length > 0 && h('button', { class: 'btn primary', type: 'button', onclick: () => startSession('retry', pickRetry(r), 'Retry: missed questions') }, 'Practise the questions I missed'),
        h('button', { class: 'btn', type: 'button', onclick: () => { session = null; location.hash = '#/'; } }, 'Back to home')),
      weakTopics.length > 0 && h('section', null,
        h('h2', null, 'Topics to revise'),
        h('ul', { class: 'topics' }, weakTopics.map(([t, v]) => h('li', { class: 'topic' },
          h('div', { class: 'topic-main' }, h('span', { class: 'topic-name' }, topicTitle(t)), h('span', { class: 'topic-sub' }, `${v[0]} of ${v[1]} right`)),
          h('div', { class: 'meter-wrap' }, h('div', { class: 'meter ' + band(pct(v[0], v[1])), role: 'img', 'aria-label': `${pct(v[0], v[1])}%` }, h('span', { style: `width:${pct(v[0], v[1])}%` }))),
          h('div', { class: 'topic-actions' }, h('a', { class: 'btn small', href: '#/revise/' + t }, 'Revise')))))),
      missed.length === 0 && h('p', { class: 'lede' }, 'No mistakes this time. Try a mock test again later to keep it fresh.'),
      missed.length > 0 && h('section', null,
        h('h2', null, `Your mistakes (${missed.length})`),
        missed.map((q, i) => reviewItem(q, s.firstResp[q.id], missed.length <= 6 || i === 0)))
    );
  }

  function reviewItem(q, resp, open) {
    return h('details', { class: 'review', open: open ? true : null },
      h('summary', null, q.q.replace(/___/g, '____')),
      h('p', null, 'You answered: ', h('em', null, showResponse(q, resp))),
      h('div', { class: 'ans' }, 'Correct answer: ', correctNode(q)),
      h('p', { class: 'why', html: q.why }),
      h('p', null, 'Revise: ', h('a', { href: '#/revise/' + q.topic }, topicTitle(q.topic))));
  }

  /* ---------- History ---------- */
  function chartSvg(entries) {
    const W = 480, H = 280, L = 44, R = 14, T = 14, B = 32;
    const x = i => (entries.length === 1 ? L + (W - L - R) / 2 : L + ((W - L - R) * i) / (entries.length - 1));
    const y = p => T + (H - T - B) * (1 - p / 100);
    let g = '';
    [0, 25, 50, 75, 100].forEach(v => { g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="ylab" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`; });
    const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const mockPts = entries.map((e, i) => ({ e, i })).filter(o => o.e.mode === 'mock');
    const line = mockPts.length > 1 ? `<polyline class="line-mock" points="${mockPts.map(o => `${x(o.i).toFixed(1)},${y(o.e.pct).toFixed(1)}`).join(' ')}"/>` : '';
    const step = Math.ceil(entries.length / 12);
    let dots = '', xl = '';
    entries.forEach((e, i) => {
      const cls = e.mode === 'mock' ? 'pt-mock' : 'pt-prac';
      dots += `<circle class="${cls}" cx="${x(i).toFixed(1)}" cy="${y(e.pct).toFixed(1)}" r="${e.mode === 'mock' ? 5 : 4}"><title>${fmtDate(e.t)}: ${e.pct}% (${esc(e.label)})</title></circle>`;
      if (i % step === 0 || i === entries.length - 1) xl += `<text class="xlab" x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${i + 1}</text>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of your scores over ${entries.length} attempts"><title>Scores over time</title>${g}${line}${dots}${xl}</svg>`;
  }

  function download(name, text) {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
    document.body.append(a); a.click(); a.remove();
  }

  function viewHistory() {
    const rows = history.slice().reverse();
    const topicRows = TOPICS.map(t => ({ t, m: topicMastery(t.id) })).filter(o => o.m.seen).sort((a, b) => a.m.pct - b.m.pct);

    const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'sr-only', id: 'imp', onchange: ev => {
      const f = ev.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result);
          if (!Array.isArray(d.history) || typeof d.stats !== 'object') throw new Error('bad');
          if (!confirm(`Replace your current data with this file (${d.history.length} attempts)?`)) return;
          history = d.history; stats = d.stats; if (d.settings) settings = Object.assign(settings, d.settings);
          saveAll(); viewHistory(); announce('Imported.');
        } catch (e) { alert('That file does not look like an export from this site.'); }
      };
      rd.readAsText(f);
    } });

    mount(
      h('h1', { tabindex: '-1' }, 'History'),
      history.length === 0
        ? h('p', { class: 'lede' }, 'No attempts yet. Take a mock test and your scores will appear here.')
        : [
          h('div', { class: 'card chart', html: chartSvg(history) }),
          h('p', { class: 'fine legend' }, h('span', { class: 'key-mock' }, 'Filled: mock tests (joined by a line)'), '  ', h('span', { class: 'key-prac' }, 'Hollow: practice rounds')),
          h('div', { class: 'scroll' }, h('table', { class: 'tbl wide' },
            h('thead', null, h('tr', null, ['#', 'When', 'Type', 'Score', '%', 'Time', 'Missed topics'].map(c => h('th', null, c)))),
            h('tbody', null, rows.map(e => {
              const idx = history.indexOf(e) + 1;
              const miss = Object.entries(e.byTopic || {}).filter(([, v]) => v[0] < v[1]).map(([t]) => topicTitle(t));
              return h('tr', null,
                h('td', null, idx), h('td', null, fmtDate(e.t)), h('td', null, e.label || e.mode),
                h('td', null, `${e.correct}/${e.total}`), h('td', null, h('strong', { class: 'pc ' + band(e.pct) }, e.pct + '%')),
                h('td', null, fmtTime(e.secs || 0)),
                h('td', null, miss.length ? miss.slice(0, 3).join(', ') + (miss.length > 3 ? ` +${miss.length - 3}` : '') : 'None'));
            })))),
          h('h2', null, 'Topic accuracy, all attempts'),
          h('ul', { class: 'topics' }, topicRows.map(({ t, m }) => h('li', { class: 'topic' },
            h('div', { class: 'topic-main' }, h('span', { class: 'topic-name' }, t.title), h('span', { class: 'topic-sub' }, `${m.correct} of ${m.seen} answers right`)),
            h('div', { class: 'meter-wrap' }, h('div', { class: 'meter ' + band(m.pct), role: 'img', 'aria-label': `${m.pct}%` }, h('span', { style: `width:${m.pct}%` })), h('span', { class: 'meter-txt' }, m.pct + '%')),
            h('div', { class: 'topic-actions' }, h('a', { class: 'btn small ghost', href: '#/revise/' + t.id }, 'Revise')))))
        ],
      h('h2', null, 'Settings and backup'),
      h('div', { class: 'card' },
        h('label', { class: 'check' },
          h('input', { type: 'checkbox', checked: settings.strict ? true : null, onchange: ev => { settings.strict = ev.target.checked; saveAll(); } }),
          h('span', null, 'Strict spelling: typed answers must include letters like ą, č, ė exactly. When off, a missing mark still counts as right but you are shown the correct spelling.')),
        h('p', { class: 'fine' }, storageOK
          ? 'Your scores are saved in this browser only. They do not move between phone and laptop, so export a backup file now and then.'
          : 'Saving is blocked in this browser, so nothing is stored between visits.'),
        h('div', { class: 'cta-row' },
          h('button', { class: 'btn', type: 'button', onclick: () => download(`lithuanian-a1-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ version: 1, history, stats, settings }, null, 2)) }, 'Export backup'),
          h('label', { class: 'btn ghost', for: 'imp', tabindex: '0', onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); } } }, 'Import backup'),
          file,
          h('button', { class: 'btn danger', type: 'button', onclick: () => { if (confirm('Delete all your scores and progress on this device? This cannot be undone.')) { history = []; stats = {}; saveAll(); viewHistory(); } } }, 'Delete all data')))
    );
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
  boot();
})();
