/* Tiny helpers for writing questions and exercises.

   Loose questions (the question bank). Tag a block once, then write one line per question:
     const { m, f, o, x } = LT.at('gramatika', 'cases');
     m(topic, prompt, answer, [wrong…], why)      multiple choice
     f(topic, prompt, answer or [answers], why)   type the answer
     o(topic, prompt, [sentence, alternatives], why)   word order
     x(topic, prompt, [[left, right], …], why)    match pairs (scored as one item)

   Exercises (workbook-style units with a Lithuanian instruction): see LT.ex below and data/exercises-*.js.
   Every item needs a topic id (revision card), a group, an area and a "why" explanation (HTML allowed). */
(function () {
  const list = (window.LT_QUESTIONS = window.LT_QUESTIONS || []);
  const exercises = (window.LT_EXERCISES = window.LT_EXERCISES || []);
  const TRUE = 'Teisingas', FALSE = 'Neteisingas';

  function hash(s) {
    let h = 5381;
    for (const ch of s) h = ((h << 5) + h + ch.codePointAt(0)) >>> 0;
    return h.toString(36);
  }
  function add(o, tag) {
    const key = o.type + '|' + o.q + '|' + (o.answer || (o.answers && o.answers[0]) || '');
    o.id = o.topic + '-' + hash(key);
    o.group = tag.group;
    o.area = tag.area;
    list.push(o);
  }

  function at(group, area) {
    const tag = { group, area };
    return {
      m(topic, q, answer, wrong, why, extra) { add(Object.assign({ topic, type: 'mcq', q, answer, options: [answer].concat(wrong), why }, extra), tag); },
      f(topic, q, answers, why) { add({ topic, type: 'fill', q, answers: [].concat(answers), why }, tag); },
      o(topic, q, answers, why) { add({ topic, type: 'order', q, answers: [].concat(answers), why }, tag); },
      x(topic, q, pairs, why) { add({ topic, type: 'match', q, pairs, why }, tag); }
    };
  }

  /* An exercise:
     ex({ id, group, area, topic, type, instr, gloss, text?, bank?, items: [ … ] })
     Item fields by type (type, topic and area can be set per item; group always comes from the exercise):
       fill   { q: 'Aš ___ Vilniuje. (gyventi)', a: 'gyvenu' or ['a', 'b'], strict?: true }
       clue   { q: 'The day after pirmadienis.', a: 'antradienis' }
       mcq    { q, a, opts: [wrong…] }
       choose { q: 'Aš ___ studentas.', a: 'esu', opts: [wrong…] }   (the word goes in the blank)
       odd    { a: 'odd word', opts: [the words that belong] }
       tf     { q: 'statement about the text', a: true or false }
       pair   { l: 'left side', r: 'right side' }   (options are all right sides of the exercise)
       order  { q: 'English meaning', a: ['Sentence', 'accepted alternative', …] }
     Exercise options:
       choices: ['į', 'pas', '—']  every mcq / choose item gets these options, in this order (sorting into columns,
                                   "jeigu reikia" lists); the item's a must be one of them and opts is not needed
       ordered: true               items stay in order and the exercise is never split (stories, dialogues)
       extra: ['…']                wrong right-hand sides added to a pair exercise
     With "type the answer" on, mcq and choose items with a ___ gap are typed instead. For those:
       noType: true (item or whole exercise) keeps it as a choice, e.g. when the options are the only clue;
       typeAlts: ['…'] are other answers that are right once there are no options;
       typeHint: '(2)' is added to the prompt only when typed.
     An order item's typeAlts are sentences with other words that are right when typed, e.g. jūs for an English "you". */
  function ex(def) {
    const e = {
      id: def.id, group: def.group, area: def.area, topic: def.topic,
      instr: def.instr, gloss: def.gloss, text: def.text || null, bank: def.bank || null, items: []
    };
    def.items.forEach((it, i) => {
      const type = it.type || def.type;
      const o = {
        id: def.id + '-' + (i + 1), ex: def.id, type,
        topic: it.topic || def.topic, group: def.group, area: it.area || def.area, why: it.why
      };
      if ((type === 'mcq' || type === 'choose') && def.choices) {
        o.q = it.q || ''; o.answer = it.a; o.options = def.choices.slice(); o.fixedOpts = true;
      } else if (type === 'mcq' || type === 'choose' || type === 'odd') {
        o.q = it.q || ''; o.answer = it.a; o.options = [it.a].concat(it.opts || []);
      } else if (type === 'tf') {
        o.q = it.q; o.answer = it.a ? TRUE : FALSE; o.options = [TRUE, FALSE]; o.fixedOrder = true; o.fixedOpts = true;
      } else if (type === 'pair') {
        o.q = it.l; o.answer = it.r;
      } else if (type === 'fill' || type === 'clue') {
        o.q = it.q; o.answers = [].concat(it.a);
        if (it.strict) o.strict = true;
      } else if (type === 'order') {
        o.q = it.q; o.answers = [].concat(it.a);
      } else {
        o.q = it.q; o.badType = type;
      }
      if (def.noType || it.noType || def.choices) o.noType = true;
      if (def.ordered) o.fixedOrder = true;
      if (it.typeAlts) o.typeAlts = it.typeAlts;
      if (it.typeHint) o.typeHint = it.typeHint;
      e.items.push(o);
    });
    const rights = e.items.filter(o => o.type === 'pair').map(o => o.answer);
    const extra = def.extra || [];
    e.items.forEach(o => { if (o.type === 'pair') { o.pool = rights.concat(extra); if (extra.length) o.extra = extra; } });
    exercises.push(e);
    e.items.forEach(o => list.push(o));
  }

  window.LT = { at, ex, TRUE, FALSE };
})();
