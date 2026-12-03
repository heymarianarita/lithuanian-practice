/* Endings drill: nouns, and adjective + noun, in the cases from the course.
   Every form is written out by hand (no rules), so each one can be checked.
   Noun forms, in this order: Kas? · Ko? · Ką? · Kur? · Kas? (more) · Ką? (more) · Kur? (more). null = not asked.
   Adjective forms: masculine [Kas?, Ką?, Kas? (more)] and feminine [Kas?, Ką?, Kas? (more)].
   Adjectives are only asked in these three forms: the plural Ką? and the Ko? / Kur? forms of adjectives are not in the course.
   kinds say which nouns an adjective can describe, so every phrase makes sense
   (person = adults, family = relatives, child = children, dish = soup: so no "senas berniukas" or "didelė sriuba"). */
window.LT_ENDINGS = {
  forms: [
    { id: 'nom', q: 'Kas?', more: false, label: 'Kas? one' },
    { id: 'gen', q: 'Ko?', more: false, label: 'Ko? one' },
    { id: 'acc', q: 'Ką?', more: false, label: 'Ką? one' },
    { id: 'loc', q: 'Kur?', more: false, label: 'Kur? one' },
    { id: 'nomPl', q: 'Kas?', more: true, label: 'Kas? more than one' },
    { id: 'accPl', q: 'Ką?', more: true, label: 'Ką? more than one' },
    { id: 'locPl', q: 'Kur?', more: true, label: 'Kur? more than one' }
  ],
  nouns: [
    // people, family, children and pets
    { en: 'brother', g: 'm', kind: 'family', f: ['brolis', 'brolio', 'brolį', null, 'broliai', 'brolius', null] },
    { en: 'friend', g: 'm', kind: 'person', f: ['draugas', 'draugo', 'draugą', null, 'draugai', 'draugus', null] },
    { en: 'sister', g: 'f', kind: 'family', f: ['sesuo', 'sesers', 'seserį', null, 'seserys', 'seseris', null] },
    { en: 'daughter', g: 'f', kind: 'family', f: ['duktė', 'dukters', 'dukterį', null, 'dukterys', 'dukteris', null] },
    { en: 'son', g: 'm', kind: 'family', f: ['sūnus', 'sūnaus', 'sūnų', null, 'sūnūs', 'sūnus', null] },
    { en: 'child', g: 'm', kind: 'child', f: ['vaikas', 'vaiko', 'vaiką', null, 'vaikai', 'vaikus', null] },
    { en: 'girl', g: 'f', kind: 'child', f: ['mergaitė', 'mergaitės', 'mergaitę', null, 'mergaitės', 'mergaites', null] },
    { en: 'boy', g: 'm', kind: 'child', f: ['berniukas', 'berniuko', 'berniuką', null, 'berniukai', 'berniukus', null] },
    { en: 'student (man)', g: 'm', kind: 'person', f: ['studentas', 'studento', 'studentą', null, 'studentai', 'studentus', null] },
    { en: 'student (woman)', g: 'f', kind: 'person', f: ['studentė', 'studentės', 'studentę', null, 'studentės', 'studentes', null] },
    { en: 'lecturer (woman)', g: 'f', kind: 'person', f: ['dėstytoja', 'dėstytojos', 'dėstytoją', null, 'dėstytojos', 'dėstytojas', null] },
    { en: 'dog', g: 'm', kind: 'pet', f: ['šuo', 'šuns', 'šunį', null, 'šunys', 'šunis', null] },
    { en: 'cat', g: 'f', kind: 'pet', f: ['katė', 'katės', 'katę', null, 'katės', 'kates', null] },
    // places
    { en: 'café', g: 'f', kind: 'place', f: ['kavinė', 'kavinės', 'kavinę', 'kavinėje', 'kavinės', 'kavines', 'kavinėse'] },
    { en: 'park', g: 'm', kind: 'place', f: ['parkas', 'parko', 'parką', 'parke', 'parkai', 'parkus', 'parkuose'] },
    { en: 'museum', g: 'm', kind: 'place', f: ['muziejus', 'muziejaus', 'muziejų', 'muziejuje', 'muziejai', 'muziejus', 'muziejuose'] },
    { en: 'hotel', g: 'm', kind: 'place', f: ['viešbutis', 'viešbučio', 'viešbutį', 'viešbutyje', 'viešbučiai', 'viešbučius', 'viešbučiuose'] },
    { en: 'station', g: 'f', kind: 'place', f: ['stotis', 'stoties', 'stotį', 'stotyje', 'stotys', 'stotis', 'stotyse'] },
    { en: 'theatre', g: 'm', kind: 'place', f: ['teatras', 'teatro', 'teatrą', 'teatre', 'teatrai', 'teatrus', 'teatruose'] },
    { en: 'bank', g: 'm', kind: 'place', f: ['bankas', 'banko', 'banką', 'banke', 'bankai', 'bankus', 'bankuose'] },
    { en: 'castle', g: 'f', kind: 'place', f: ['pilis', 'pilies', 'pilį', 'pilyje', 'pilys', 'pilis', 'pilyse'] },
    { en: 'house', g: 'm', kind: 'place', f: ['namas', 'namo', 'namą', 'name', 'namai', 'namus', 'namuose'] },
    // food
    { en: 'pie, cake', g: 'm', kind: 'food', f: ['pyragas', 'pyrago', 'pyragą', null, 'pyragai', 'pyragus', null] },
    { en: 'bun', g: 'f', kind: 'food', f: ['bandelė', 'bandelės', 'bandelę', null, 'bandelės', 'bandeles', null] },
    { en: 'apple', g: 'm', kind: 'food', f: ['obuolys', 'obuolio', 'obuolį', null, 'obuoliai', 'obuolius', null] },
    { en: 'pear', g: 'f', kind: 'food', f: ['kriaušė', 'kriaušės', 'kriaušę', null, 'kriaušės', 'kriaušes', null] },
    { en: 'tomato', g: 'm', kind: 'food', f: ['pomidoras', 'pomidoro', 'pomidorą', null, 'pomidorai', 'pomidorus', null] },
    { en: 'lemon', g: 'f', kind: 'food', f: ['citrina', 'citrinos', 'citriną', null, 'citrinos', 'citrinas', null] },
    { en: 'sandwich', g: 'm', kind: 'food', f: ['sumuštinis', 'sumuštinio', 'sumuštinį', null, 'sumuštiniai', 'sumuštinius', null] },
    { en: 'soup', g: 'f', kind: 'dish', f: ['sriuba', 'sriubos', 'sriubą', null, null, null, null] }
  ],
  adjectives: [
    { en: 'good', kinds: ['person', 'family', 'child', 'pet', 'food', 'dish'], m: ['geras', 'gerą', 'geri'], f: ['gera', 'gerą', 'geros'] },
    { en: 'young', kinds: ['person', 'family'], m: ['jaunas', 'jauną', 'jauni'], f: ['jauna', 'jauną', 'jaunos'] },
    { en: 'cheerful', kinds: ['person', 'family', 'child', 'pet'], m: ['linksmas', 'linksmą', 'linksmi'], f: ['linksma', 'linksmą', 'linksmos'] },
    { en: 'tall', kinds: ['person', 'family', 'child'], m: ['aukštas', 'aukštą', 'aukšti'], f: ['aukšta', 'aukštą', 'aukštos'] },
    { en: 'friendly', kinds: ['person', 'family', 'child', 'pet'], m: ['draugiškas', 'draugišką', 'draugiški'], f: ['draugiška', 'draugišką', 'draugiškos'] },
    { en: 'smart', kinds: ['person', 'family', 'child', 'pet'], m: ['protingas', 'protingą', 'protingi'], f: ['protinga', 'protingą', 'protingos'] },
    { en: 'cute', kinds: ['person', 'family', 'child', 'pet'], m: ['mielas', 'mielą', 'mieli'], f: ['miela', 'mielą', 'mielos'] },
    { en: 'small', kinds: ['family', 'child', 'pet', 'place', 'food'], m: ['mažas', 'mažą', 'maži'], f: ['maža', 'mažą', 'mažos'] },
    { en: 'old', kinds: ['person', 'family', 'pet', 'place'], m: ['senas', 'seną', 'seni'], f: ['sena', 'seną', 'senos'] },
    { en: 'noisy', kinds: ['person', 'family', 'child', 'place'], m: ['triukšmingas', 'triukšmingą', 'triukšmingi'], f: ['triukšminga', 'triukšmingą', 'triukšmingos'] },
    { en: 'fresh', kinds: ['food', 'dish'], m: ['šviežias', 'šviežią', 'švieži'], f: ['šviežia', 'šviežią', 'šviežios'] },
    { en: 'beautiful', kinds: ['person', 'family', 'child', 'pet', 'place'], m: ['gražus', 'gražų', 'gražūs'], f: ['graži', 'gražią', 'gražios'] },
    { en: 'quiet', kinds: ['person', 'family', 'child', 'pet', 'place'], m: ['tylus', 'tylų', 'tylūs'], f: ['tyli', 'tylią', 'tylios'] },
    { en: 'light, bright', kinds: ['place'], m: ['šviesus', 'šviesų', 'šviesūs'], f: ['šviesi', 'šviesią', 'šviesios'] },
    { en: 'tasty', kinds: ['food', 'dish'], m: ['skanus', 'skanų', 'skanūs'], f: ['skani', 'skanią', 'skanios'] },
    { en: 'big', kinds: ['family', 'child', 'pet', 'place', 'food'], m: ['didelis', 'didelį', 'dideli'], f: ['didelė', 'didelę', 'didelės'] }
  ]
};
