/* Tiny helpers for writing questions.
   m = multiple choice, f = type the answer, o = put words in order, x = match pairs.
   Every question needs: topic id, prompt, answer, and a "why" explanation (HTML allowed). */
(function () {
  const list = (window.LT_QUESTIONS = window.LT_QUESTIONS || []);

  function hash(s) {
    let h = 5381;
    for (const ch of s) h = ((h << 5) + h + ch.codePointAt(0)) >>> 0;
    return h.toString(36);
  }
  function add(o) {
    const key = o.type + '|' + o.q + '|' + (o.answer || (o.answers && o.answers[0]) || '');
    o.id = o.topic + '-' + hash(key);
    list.push(o);
  }

  window.LT = {
    m(topic, q, answer, wrong, why) { add({ topic, type: 'mcq', q, answer, options: [answer].concat(wrong), why }); },
    f(topic, q, answers, why) { add({ topic, type: 'fill', q, answers: [].concat(answers), why }); },
    o(topic, q, answers, why) { add({ topic, type: 'order', q, answers: [].concat(answers), why }); },
    x(topic, q, pairs, why) { add({ topic, type: 'match', q, pairs, why }); }
  };
})();
