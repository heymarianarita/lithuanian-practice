/* Workbook-style exercises: Žodynas (vocabulary).
   Freshly written; only words from the revision cards in topics.js. See qlib.js for the item fields. */
(function () {
  const { ex } = window.LT;
  const Z = 'zodynas';

  /* ---------- phrases and greetings ---------- */
  ex({
    id: 'z-phr-1', group: Z, area: 'phrases', topic: 'greetings', type: 'pair',
    instr: 'Sujunkite frazę ir atsakymą.', gloss: 'Match each phrase with its reply.',
    items: [
      { l: 'Ačiū!', r: 'Prašom.', why: `<b>Prašom</b> (or <i>nėra už ką</i>) is the answer to "thank you".` },
      { l: 'Atsiprašau!', r: 'Nieko tokio.', why: `After an apology you say <b>nieko tokio</b> (no problem); informally just <i>nieko</i>.` },
      { l: 'Kaip sekasi?', r: 'Gerai, ačiū.', why: `<i>Kaip sekasi?</i> asks how things are going; <b>gerai</b> = fine, good.` },
      { l: 'Malonu susipažinti.', r: 'Man taip pat malonu.', why: `"Nice to meet you" → <b>Man taip pat malonu</b> (nice to meet you too).` },
      { l: 'Iš kur tu esi?', r: 'Aš esu iš Lietuvos.', why: `<i>Iš kur?</i> = from where, so the answer uses <b>iš</b> + a country: <i>iš Lietuvos</i>.` },
      { l: 'Koks tavo vardas?', r: 'Mano vardas yra Tomas.', why: `<i>Vardas</i> = first name. The answer: <b>Mano vardas yra …</b>` }
    ]
  });

  ex({
    id: 'z-phr-2', group: Z, area: 'phrases', topic: 'greetings', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose the right word for the situation.',
    items: [
      { q: '(9:00) ___, ponia Ona!', a: 'Labas rytas', opts: ['Labas vakaras', 'Labanakt'], why: `In the morning: <b>Labas rytas</b>. <i>Labanakt</i> is only for going to bed.` },
      { q: '(20:00) ___, Mantai!', a: 'Labas vakaras', opts: ['Laba diena', 'Labas rytas'], why: `In the evening: <b>Labas vakaras</b> (vakaras = evening).` },
      { q: '(You leave your teacher.) ___!', a: 'Viso gero', opts: ['Ate', 'Labukas'], why: `To a teacher you use a formal goodbye: <b>Viso gero</b>. <i>Ate</i> is for friends; <i>Labukas</i> is an informal hello.` },
      { q: '(You leave a friend.) ___!', a: 'Ate', opts: ['Laba diena', 'Atsiprašau'], why: `<b>Ate</b> is the informal goodbye. <i>Atsiprašau</i> means "sorry" or "excuse me".` },
      { q: '— Kaip sekasi? — ___, ačiū. (great)', a: 'Puikiai', opts: ['Blogai', 'Negerai'], why: `<b>Puikiai</b> = great. <i>Blogai</i> = bad, <i>negerai</i> = not good.` },
      { q: '— Ačiū! — ___.', a: 'Nėra už ką', opts: ['Atsiprašau', 'Labanakt'], why: `<b>Nėra už ką</b> = you're welcome, the same as <i>prašom</i>.` }
    ]
  });

  ex({
    id: 'z-phr-3', group: Z, area: 'phrases', topic: 'greetings', type: 'odd',
    instr: 'Raskite žodį, kuris netinka.', gloss: 'Find the word that does not belong.',
    items: [
      { a: 'Viso gero', opts: ['Labas rytas', 'Laba diena', 'Labas vakaras'], why: `Three hellos and one goodbye: <b>Viso gero</b> means goodbye.` },
      { a: 'Labas', opts: ['Ate', 'Iki', 'Viso'], why: `Ate, iki and viso are informal goodbyes. <b>Labas</b> is hello.` },
      { a: 'atsiprašau', opts: ['gerai', 'puikiai', 'normaliai'], why: `Gerai, puikiai and normaliai answer <i>Kaip sekasi?</i>. <b>Atsiprašau</b> = sorry.` },
      { a: 'Malonu susipažinti', opts: ['Sudie', 'Iki pasimatymo', 'Viso gero'], why: `Sudie, iki pasimatymo and viso gero are formal goodbyes. <b>Malonu susipažinti</b> = nice to meet you.` }
    ]
  });

  /* ---------- numbers ---------- */
  ex({
    id: 'z-num-1', group: Z, area: 'numbers', topic: 'numbers', type: 'fill',
    instr: 'Parašykite skaičius žodžiais.', gloss: 'Write the numbers in words.',
    items: [
      { q: '12 = ___', a: 'dvylika', why: `11 to 19 end in <b>-lika</b>: vienuolika, <b>dvylika</b>, trylika…` },
      { q: '14 = ___', a: 'keturiolika', why: `keturi (4) + -olika → <b>keturiolika</b>.` },
      { q: '19 = ___', a: 'devyniolika', why: `devyni (9) + -olika → <b>devyniolika</b>.` },
      { q: '50 = ___', a: 'penkiasdešimt', why: `Tens: penki → <b>penkiasdešimt</b>, like keturiasdešimt (40).` },
      { q: '63 = ___', a: 'šešiasdešimt trys', why: `60 šešiasdešimt + 3 trys → <b>šešiasdešimt trys</b>.` },
      { q: '300 = ___', a: 'trys šimtai', why: `After 2–9 šimtas is plural: du šimtai, <b>trys šimtai</b>.` },
      { q: '88 = ___', a: 'aštuoniasdešimt aštuoni', why: `80 aštuoniasdešimt + 8 aštuoni → <b>aštuoniasdešimt aštuoni</b>.` }
    ]
  });

  ex({
    id: 'z-num-2', group: Z, area: 'numbers', topic: 'numbers', type: 'pair',
    instr: 'Sujunkite žodį ir skaičių.', gloss: 'Match the word with the number.',
    items: [
      { l: 'trylika', r: '13', why: `<b>trylika</b> = 13 (trys + -lika). Trisdešimt is 30.` },
      { l: 'trisdešimt', r: '30', why: `<b>-dešimt</b> marks the tens: trisdešimt = 30.` },
      { l: 'aštuoniolika', r: '18', why: `<b>-olika</b> marks 11–19: aštuoniolika = 18.` },
      { l: 'aštuoniasdešimt', r: '80', why: `<b>-asdešimt</b> marks the tens: aštuoniasdešimt = 80.` },
      { l: 'devyniasdešimt', r: '90', why: `devyni (9) + -asdešimt → <b>devyniasdešimt</b> = 90.` },
      { l: 'dvidešimt du', r: '22', why: `dvidešimt (20) + du (2) = <b>22</b>.` }
    ]
  });

  ex({
    id: 'z-num-3', group: Z, area: 'numbers', topic: 'numbers', type: 'mcq',
    instr: 'Suskaičiuokite.', gloss: 'Work out the sum and choose the answer.',
    items: [
      { q: 'du + trys = ?', a: 'penki', opts: ['keturi', 'šeši'], why: `2 + 3 = 5 = <b>penki</b>.` },
      { q: 'septyni + aštuoni = ?', a: 'penkiolika', opts: ['keturiolika', 'šešiolika', 'septyniolika'], why: `7 + 8 = 15 = <b>penkiolika</b>.` },
      { q: 'dešimt + dvidešimt = ?', a: 'trisdešimt', opts: ['trylika', 'keturiasdešimt'], why: `10 + 20 = 30 = <b>trisdešimt</b>. Trylika is 13.` },
      { q: 'šimtas − vienas = ?', a: 'devyniasdešimt devyni', opts: ['devyniolika', 'devyniasdešimt'], why: `100 − 1 = 99 = <b>devyniasdešimt devyni</b>.` },
      { q: 'dvylika + aštuoni = ?', a: 'dvidešimt', opts: ['aštuoniolika', 'dvidešimt du'], why: `12 + 8 = 20 = <b>dvidešimt</b>.` }
    ]
  });

  ex({
    id: 'z-num-4', group: Z, area: 'numbers', topic: 'clock', type: 'fill',
    instr: 'Kelinta valanda? Parašykite.', gloss: 'What time is it? Write the hour.',
    items: [
      { q: '7:00 — Dabar yra ___ valanda.', a: 'septinta', why: `Hours are feminine ordinals: 7 → <b>septinta</b> (not septyni).` },
      { q: '10:00 — Dabar yra ___ valanda.', a: 'dešimta', why: `10 → <b>dešimta</b>.` },
      { q: '12:00 — Dabar yra ___ valanda.', a: 'dvylikta', why: `12 → <b>dvylikta</b>.` },
      { q: '16:00 — Dabar yra ___ valanda.', a: 'šešiolikta', why: `16 → <b>šešiolikta</b>.` },
      { q: '2:00 — Dabar yra ___ valanda.', a: 'antra', why: `2 → <b>antra</b> (like antradienis, the second day).` }
    ]
  });

  /* ---------- time words ---------- */
  ex({
    id: 'z-time-1', group: Z, area: 'time', topic: 'days', type: 'pair',
    instr: 'Sujunkite žodį ir reikšmę.', gloss: 'Match each English word with the Lithuanian word.',
    items: [
      { l: 'tomorrow', r: 'rytoj', why: `<b>Rytoj</b> = tomorrow; <i>šiandien</i> = today.` },
      { l: 'today', r: 'šiandien', why: `<b>Šiandien</b> = today.` },
      { l: 'together', r: 'kartu', why: `<b>Kartu</b> = together: <i>Pietaukime kartu!</i>` },
      { l: 'usually', r: 'paprastai', why: `<b>Paprastai</b> = usually.` },
      { l: 'weekend', r: 'savaitgalis', why: `<b>Savaitgalis</b> = weekend (savaitė = week).` },
      { l: 'sometimes', r: 'kartais', why: `<b>Kartais</b> = sometimes; <i>retai</i> = rarely.` }
    ]
  });

  ex({
    id: 'z-time-2', group: Z, area: 'time', topic: 'days', type: 'clue',
    instr: 'Atspėkite žodį.', gloss: 'Guess the word from the clue.',
    items: [
      { q: 'The day after pirmadienis.', a: 'antradienis', why: `pirmadienis (Monday) → <b>antradienis</b> (Tuesday).` },
      { q: 'The day before sekmadienis.', a: 'šeštadienis', why: `<b>šeštadienis</b> (Saturday) comes before sekmadienis (Sunday).` },
      { q: 'šeštadienis + sekmadienis', a: 'savaitgalis', why: `Saturday and Sunday make the <b>savaitgalis</b> (weekend).` },
      { q: 'The season after ruduo.', a: 'žiema', why: `ruduo (autumn) → <b>žiema</b> (winter) → pavasaris → vasara.` },
      { q: 'The opposite of visada.', a: 'niekada', why: `visada = always, <b>niekada</b> = never.` },
      { q: 'The month after lapkritis.', a: 'gruodis', why: `lapkritis (November) → <b>gruodis</b> (December).` }
    ]
  });

  ex({
    id: 'z-time-3', group: Z, area: 'time', topic: 'days', type: 'odd',
    instr: 'Raskite žodį, kuris netinka.', gloss: 'Find the word that does not belong.',
    items: [
      { a: 'gruodis', opts: ['pirmadienis', 'trečiadienis', 'penktadienis'], why: `Three days of the week and one month: <b>gruodis</b> = December.` },
      { a: 'savaitė', opts: ['žiema', 'vasara', 'pavasaris'], why: `Three seasons; <b>savaitė</b> = week.` },
      { a: 'rytoj', opts: ['visada', 'dažnai', 'retai'], why: `Visada, dažnai and retai say how often. <b>Rytoj</b> = tomorrow.` },
      { a: 'lapkritis', opts: ['rytas', 'vakaras', 'naktis'], why: `Three times of day; <b>lapkritis</b> = November.` }
    ]
  });

  /* ---------- family and people ---------- */
  ex({
    id: 'z-ppl-1', group: Z, area: 'people', topic: 'family', type: 'tf',
    instr: 'Perskaitykite tekstą. Pažymėkite: teisingas ar neteisingas.', gloss: 'Read the text. Mark each sentence true or false.',
    text: `Labas! Mano vardas yra Rūta. Aš esu lietuvė. Gyvenu Kaune. Mano šeima nėra didelė. Turiu vieną brolį, bet neturiu sesers. Mano brolis Tomas yra vedęs. Jo žmona yra ispanė. Ji kalba ispaniškai ir truputį lietuviškai. Jie turi dukterį Onutę.`,
    items: [
      { q: 'Rūta gyvena Vilniuje.', a: false, why: `The text says <i>Gyvenu Kaune</i>: she lives in Kaunas.` },
      { q: 'Rūta turi seserį.', a: false, why: `<i>Neturiu sesers</i> = I have no sister (sesers is the genitive after a negative).` },
      { q: 'Tomo žmona kalba ispaniškai.', a: true, why: `<i>Jo žmona yra ispanė. Ji kalba ispaniškai</i>: his wife speaks Spanish.` },
      { q: 'Onutė yra Tomo duktė.', a: true, why: `<i>Jie turi dukterį Onutę</i>: Tomas and his wife have a daughter, Onutė. So Rūta is Onutė's <b>teta</b>.` }
    ]
  });

  ex({
    id: 'z-ppl-2', group: Z, area: 'people', topic: 'family', type: 'fill',
    instr: 'Parašykite, kas tai yra.', gloss: 'Write who this person is.',
    items: [
      { q: 'Mano mamos mama yra mano ___.', a: ['senelė', 'močiutė'], why: `Your mother's mother is your grandmother: <b>senelė</b> or <b>močiutė</b>.` },
      { q: 'Mano tėčio brolis yra mano ___.', a: 'dėdė', why: `Your father's brother is your uncle: <b>dėdė</b>.` },
      { q: 'Mano mamos sesuo yra mano ___.', a: 'teta', why: `Your mother's sister is your aunt: <b>teta</b>.` },
      { q: 'Mano dėdės sūnus yra mano ___.', a: 'pusbrolis', why: `Your uncle's son is your male cousin: <b>pusbrolis</b> (female: pusseserė).` },
      { q: 'Mano sūnaus sūnus yra mano ___.', a: 'anūkas', why: `Your son's son is your grandson: <b>anūkas</b> (granddaughter: anūkė).` },
      { q: 'Mano brolio duktė yra mano ___.', a: 'dukterėčia', why: `Your brother's daughter is your niece: <b>dukterėčia</b>.` }
    ]
  });

  ex({
    id: 'z-ppl-3', group: Z, area: 'people', topic: 'nationalities', type: 'pair',
    instr: 'Sujunkite tautybę ir kalbą.', gloss: 'Match the nationality with the language he speaks.',
    items: [
      { l: 'Jis yra lenkas. Jis kalba…', r: 'lenkiškai', why: `lenkas → <b>lenkiškai</b>.` },
      { l: 'Jis yra estas. Jis kalba…', r: 'estiškai', why: `estas → <b>estiškai</b>.` },
      { l: 'Jis yra japonas. Jis kalba…', r: 'japoniškai', why: `japonas → <b>japoniškai</b>.` },
      { l: 'Jis yra latvis. Jis kalba…', r: 'latviškai', why: `latvis → <b>latviškai</b>.` },
      { l: 'Jis yra vengras. Jis kalba…', r: 'vengriškai', why: `vengras → <b>vengriškai</b>.` },
      { l: 'Jis yra vokietis. Jis kalba…', r: 'vokiškai', why: `Irregular: vokietis → <b>vokiškai</b> (not vokietiškai).` }
    ]
  });

  ex({
    id: 'z-ppl-4', group: Z, area: 'people', topic: 'family', type: 'odd',
    instr: 'Raskite žodį, kuris netinka.', gloss: 'Find the word that does not belong.',
    items: [
      { a: 'draugas', opts: ['brolis', 'sesuo', 'teta'], why: `Brolis, sesuo and teta are family. A <b>draugas</b> (friend) is not.` },
      { a: 'mokinys', opts: ['vokietis', 'lenkas', 'italas'], why: `Three nationalities; <b>mokinys</b> = pupil.`, topic: 'nationalities' },
      { a: 'lietuvis', opts: ['angliškai', 'rusiškai', 'lietuviškai'], why: `Three languages (how you speak, -iškai). <b>Lietuvis</b> is a person.`, topic: 'nationalities' },
      { a: 'laimingas', opts: ['vedęs', 'ištekėjusi', 'išsiskyręs'], why: `Vedęs, ištekėjusi and išsiskyręs describe marital status. <b>Laimingas</b> = happy.` }
    ]
  });

  /* ---------- describing words ---------- */
  ex({
    id: 'z-adj-1', group: Z, area: 'adjectives', topic: 'adjectives', type: 'pair',
    instr: 'Sujunkite priešingos reikšmės žodžius.', gloss: 'Match the opposites.',
    items: [
      { l: 'didelis', r: 'mažas', why: `didelis = big ↔ <b>mažas</b> = small.` },
      { l: 'jaunas', r: 'senas', why: `jaunas = young ↔ <b>senas</b> = old.` },
      { l: 'aukštas', r: 'žemas', why: `aukštas = tall ↔ <b>žemas</b> = short (low).` },
      { l: 'linksmas', r: 'liūdnas', why: `linksmas = cheerful ↔ <b>liūdnas</b> = sad.` },
      { l: 'tylus', r: 'triukšmingas', why: `tylus = quiet ↔ <b>triukšmingas</b> = noisy.` },
      { l: 'šviesus', r: 'tamsus', why: `šviesus = light, blond ↔ <b>tamsus</b> = dark.` }
    ]
  });

  ex({
    id: 'z-adj-2', group: Z, area: 'adjectives', topic: 'adjectives', type: 'choose',
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose the word with the meaning in brackets.',
    items: [
      { q: 'Šis filmas yra labai ___. (interesting)', a: 'įdomus', opts: ['tylus', 'alkanas'], why: `<b>Įdomus</b> = interesting. Tylus = quiet, alkanas = hungry.` },
      { q: 'Mano dėstytoja yra ___. (serious)', a: 'rimta', opts: ['alkana', 'triukšminga'], why: `<b>Rimta</b> = serious (feminine, because dėstytoja is a woman).` },
      { q: 'Šiandien aš esu ___. (happy; a man is speaking)', a: 'laimingas', opts: ['piktas', 'liūdnas'], why: `<b>Laimingas</b> = happy. Piktas = angry, liūdnas = sad.` },
      { q: 'Mūsų šuo yra labai ___. (cute)', a: 'mielas', opts: ['sotus', 'aukštas'], why: `<b>Mielas</b> = cute, sweet. Sotus = full (after eating).` },
      { q: 'Ji yra ___ ir protinga. (cheerful)', a: 'linksma', opts: ['liūdna', 'pikta'], why: `<b>Linksma</b> = cheerful. Protinga = smart.` },
      { q: 'Šis parkas yra ___. (quiet)', a: 'tylus', opts: ['triukšmingas', 'įdomus'], why: `<b>Tylus</b> = quiet. Triukšmingas is the opposite, noisy.` }
    ]
  });

  ex({
    id: 'z-adj-3', group: Z, area: 'adjectives', topic: 'adjectives', type: 'clue',
    instr: 'Atspėkite žodį.', gloss: 'Guess the adjective (masculine form).',
    items: [
      { q: 'The opposite of linksmas.', a: 'liūdnas', why: `linksmas = cheerful ↔ <b>liūdnas</b> = sad.` },
      { q: 'Not small, but…', a: 'didelis', why: `mažas = small ↔ <b>didelis</b> = big.` },
      { q: 'The opposite of šviesus.', a: 'tamsus', why: `šviesus = light ↔ <b>tamsus</b> = dark.` },
      { q: 'Very good, excellent.', a: 'puikus', why: `<b>Puikus</b> = excellent (the adverb is puikiai).` },
      { q: 'The opposite of senas.', a: 'jaunas', why: `senas = old ↔ <b>jaunas</b> = young.` }
    ]
  });

  /* ---------- food and market ---------- */
  ex({
    id: 'z-food-1', group: Z, area: 'food', topic: 'foodvocab', type: 'odd',
    instr: 'Raskite žodį, kuris netinka.', gloss: 'Find the word that does not belong.',
    items: [
      { a: 'sūris', opts: ['kava', 'arbata', 'sultys'], why: `Kava, arbata and sultys are drinks. <b>Sūris</b> = cheese.` },
      { a: 'medus', opts: ['kiauliena', 'vištiena', 'kumpis'], why: `Kiauliena, vištiena and kumpis are meat. <b>Medus</b> = honey.` },
      { a: 'pienas', opts: ['pyragas', 'tortas', 'spurga'], why: `Pyragas, tortas and spurga are baked sweet things. <b>Pienas</b> = milk, a drink.` },
      { a: 'šokoladas', opts: ['kilogramas', 'gabaliukas', 'maišelis'], why: `Kilogramas, gabaliukas and maišelis are amounts or containers at the market. <b>Šokoladas</b> is food.` }
    ]
  });

  ex({
    id: 'z-food-2', group: Z, area: 'food', topic: 'foodvocab', type: 'clue',
    instr: 'Atspėkite žodį.', gloss: 'Guess the food word from the clue.',
    items: [
      { q: 'Sweet, golden, made by bees.', a: 'medus', why: `<b>Medus</b> = honey.` },
      { q: 'A white drink from a cow.', a: 'pienas', why: `<b>Pienas</b> = milk.` },
      { q: 'Bread with cheese or ham on it.', a: 'sumuštinis', why: `<b>Sumuštinis</b> = sandwich.` },
      { q: 'A hen lays it; you can boil it.', a: 'kiaušinis', why: `<b>Kiaušinis</b> = egg (virtas kiaušinis = boiled egg).` },
      { q: 'A warm breakfast made from oats.', a: 'košė', why: `<b>Košė</b> = porridge.` },
      { q: 'The place where you buy vegetables outdoors.', a: 'turgus', why: `<b>Turgus</b> = market.` }
    ]
  });

  ex({
    id: 'z-food-3', group: Z, area: 'food', topic: 'foodvocab', type: 'pair',
    instr: 'Sujunkite žodį ir reikšmę.', gloss: 'Match each English word with the Lithuanian word.',
    items: [
      { l: 'bread', r: 'duona', why: `<b>Duona</b> = bread.` },
      { l: 'cheese', r: 'sūris', why: `<b>Sūris</b> = cheese.` },
      { l: 'sour cream', r: 'grietinė', why: `<b>Grietinė</b> = sour cream.` },
      { l: 'cottage cheese', r: 'varškė', why: `<b>Varškė</b> = cottage cheese (sūris is cheese).` },
      { l: 'juice', r: 'sultys', why: `<b>Sultys</b> = juice (always plural).` },
      { l: 'sweets', r: 'saldainiai', why: `<b>Saldainiai</b> = sweets.` }
    ]
  });

  ex({
    id: 'z-food-4', group: Z, area: 'food', topic: 'foodvocab', type: 'tf',
    instr: 'Perskaitykite tekstą. Pažymėkite: teisingas ar neteisingas.', gloss: 'Read the text. Mark each sentence true or false.',
    text: `Mano vardas yra Jonas. Paprastai rytą aš valgau košę ir geriu arbatą. Kavos negeriu. Pietauju kavinėje prie universiteto. Valgau sriubą ir duoną. Vakare vakarieniauju namie. Mėgstu žuvį, bet nemėgstu mėsos.`,
    items: [
      { q: 'Jonas rytą geria kavą.', a: false, why: `<i>Kavos negeriu</i> = I do not drink coffee. In the morning he drinks tea (arbatą).` },
      { q: 'Jonas pietauja kavinėje.', a: true, why: `<i>Pietauju kavinėje</i>: <b>pietauti</b> = to have the midday meal.` },
      { q: 'Kavinė yra prie universiteto.', a: true, why: `<i>prie universiteto</i> = next to the university.` },
      { q: 'Jonas mėgsta mėsą.', a: false, why: `<i>Nemėgstu mėsos</i> = I do not like meat. He likes fish (žuvį).` }
    ]
  });

  /* Matching nouns and adjectives: the exam has this type (teacher, lesson 23) */
  ex({
    id: 'z-adj-4', group: Z, area: 'adjectives', topic: 'foodvocab', type: 'pair',
    instr: 'Sujunkite būdvardį ir daiktavardį.', gloss: 'Match each describing word with the food it fits best: the meaning and the ending must both fit.',
    items: [
      { l: 'saldus', r: 'medus', why: `<b>Saldus medus</b> = sweet honey. <i>Saldus</i> (-us) is masculine, like <i>medus</i>.` },
      { l: 'rūgšti', r: 'citrina', why: `<b>Rūgšti citrina</b> = a sour lemon. <i>Rūgšti</i> (-i) is feminine, like <i>citrina</i>.` },
      { l: 'rūkyta', r: 'žuvis', why: `<b>Rūkyta žuvis</b> = smoked fish. <i>Žuvis</i> is feminine, so <i>rūkyta</i> (-a).` },
      { l: 'juoda', r: 'kava', why: `<b>Juoda kava</b> = black coffee (no milk). Feminine -a, like <i>kava</i>.` },
      { l: 'riebus', r: 'sūris', why: `<b>Riebus sūris</b> = fatty (full-fat) cheese. Masculine -us, like <i>sūris</i>.` },
      { l: 'raudonas', r: 'pomidoras', why: `<b>Raudonas pomidoras</b> = a red tomato. Masculine -as, like <i>pomidoras</i>.` }
    ]
  });

  ex({
    id: 'z-adj-5', group: Z, area: 'adjectives', topic: 'adjectives', type: 'pair',
    instr: 'Sujunkite būdvardį ir daiktavardį.', gloss: 'Match each describing word with the noun it fits best: the meaning and the ending must both fit.',
    items: [
      { l: 'protingas', r: 'studentas', why: `<b>Protingas studentas</b> = a smart student. Masculine -as, like <i>studentas</i>.` },
      { l: 'įdomus', r: 'filmas', why: `<b>Įdomus filmas</b> = an interesting film. Masculine -us, like <i>filmas</i>.` },
      { l: 'tyli', r: 'biblioteka', why: `<b>Tyli biblioteka</b> = a quiet library. <i>Tyli</i> is the feminine of <i>tylus</i>.` },
      { l: 'miela', r: 'katė', why: `<b>Miela katė</b> = a cute cat. Feminine -a, like <i>katė</i>.` },
      { l: 'didelis', r: 'parkas', why: `<b>Didelis parkas</b> = a big park. Masculine -is, like <i>parkas</i>.` }
    ]
  });

  /* ---------- verb meanings ---------- */
  ex({
    id: 'z-vrb-1', group: Z, area: 'verbmeaning', topic: 'verbs', type: 'pair',
    instr: 'Sujunkite veiksmažodį ir reikšmę.', gloss: 'Match each English verb with the Lithuanian verb.',
    items: [
      { l: 'to live', r: 'gyventi', why: `<b>Gyventi</b> = to live: <i>gyvenu Vilniuje</i>.` },
      { l: 'to work', r: 'dirbti', why: `<b>Dirbti</b> = to work.` },
      { l: 'to know', r: 'žinoti', why: `<b>Žinoti</b> = to know: <i>nežinau</i> = I don't know.` },
      { l: 'to understand', r: 'suprasti', why: `<b>Suprasti</b> = to understand: <i>suprantu</i>.` },
      { l: 'to be late', r: 'vėluoti', why: `<b>Vėluoti</b> = to be late.`, topic: 'motion' },
      { l: 'to do', r: 'daryti', why: `<b>Daryti</b> = to do: <i>Ką tu darai?</i>` }
    ]
  });

  ex({
    id: 'z-vrb-2', group: Z, area: 'verbmeaning', topic: 'verbs', type: 'choose',
    instr: 'Pasirinkite tinkamą veiksmažodį.', gloss: 'Choose the verb with the meaning in brackets.',
    items: [
      { q: 'Aš ___ filmą. (am watching)', a: 'žiūriu', opts: ['myliu', 'geriu'], why: `<b>Žiūrėti</b> = to watch: <i>žiūriu filmą</i>.`, topic: 'svo' },
      { q: 'Mes ___ į Vilnių. (are going by car)', a: 'važiuojame', opts: ['einame', 'sėdime'], why: `By vehicle → <b>važiuoti</b>. <i>Eiti</i> is on foot.`, topic: 'motion' },
      { q: 'Jie ___ angliškai. (speak)', a: 'kalba', opts: ['supranta', 'žino'], why: `<b>Kalbėti</b> = to speak: <i>jie kalba</i>. Supranta = understand.` },
      { q: 'Aš ___ mamą ir tėtį. (love)', a: 'myliu', opts: ['mėgstu', 'turiu'], why: `<b>Mylėti</b> = to love, used for people, your country and pets.`, topic: 'svo' },
      { q: 'Tu ___ parke. (are walking)', a: 'vaikščioji', opts: ['skubi', 'sėdi'], why: `<b>Vaikščioti</b> = to walk, stroll: <i>tu vaikščioji</i>. Skubi = you hurry.` },
      { q: 'Jonas ___ kavą. (is drinking)', a: 'geria', opts: ['valgo', 'turi'], why: `<b>Gerti</b> = to drink: <i>jis geria</i>.` }
    ]
  });

  ex({
    id: 'z-vrb-3', group: Z, area: 'verbmeaning', topic: 'verbs', type: 'odd',
    instr: 'Raskite žodį, kuris netinka.', gloss: 'Find the verb that does not belong.',
    items: [
      { a: 'mylėti', opts: ['eiti', 'važiuoti', 'skubėti'], why: `Eiti, važiuoti and skubėti are about moving. <b>Mylėti</b> = to love.`, topic: 'motion' },
      { a: 'kalbėti', opts: ['valgyti', 'gerti', 'ragauti'], why: `Valgyti, gerti and ragauti are about food and drink. <b>Kalbėti</b> = to speak.`, topic: 'foodvocab' },
      { a: 'sportuoti', opts: ['pusryčiauti', 'pietauti', 'vakarieniauti'], why: `Pusryčiauti, pietauti and vakarieniauti are the three meals. <b>Sportuoti</b> = to do sport.`, topic: 'likes' },
      { a: 'gyventi', opts: ['įdėti', 'įpilti', 'imti'], why: `Įdėti, įpilti and imti are kitchen and table actions (put in, pour in, take). <b>Gyventi</b> = to live.`, topic: 'foodvocab' }
    ]
  });

  /* Lesson 15: matyti or žiūrėti */
  ex({
    id: 'z-vrb-4', group: Z, area: 'verbmeaning', topic: 'seewatch', type: 'choose', noType: true,
    instr: 'Matyti ar žiūrėti? Pasirinkite tinkamą žodį.', gloss: 'See (it just happens) or watch / look (on purpose)?',
    items: [
      { q: 'Vakare mes ___ filmą.', a: 'žiūrime', opts: ['matome'], why: `Watching a film is on purpose → <b>žiūrėti</b>. English says "see a film", Lithuanian says <i>žiūrėti filmą</i>.` },
      { q: 'Iš čia aš ___ jūrą.', a: 'matau', opts: ['žiūriu'], why: `You are able to see it, no effort → <b>matyti</b>: <i>matau jūrą</i>.` },
      { q: 'Senelis ___ televizorių.', a: 'žiūri', opts: ['mato'], why: `Watching TV → <b>žiūrėti</b> + accusative: <i>žiūri televizorių</i>.` },
      { q: 'Senelė blogai ___.', a: 'mato', opts: ['žiūri'], why: `Being able to see (her eyesight) → <b>matyti</b>: <i>blogai mato</i> = can't see well.` },
      { q: 'Vaikai ___ į mamą.', a: 'žiūri', opts: ['mato'], why: `Looking at a person → <b>žiūrėti į</b> + accusative. Matyti never takes <i>į</i>.` },
      { q: 'Ar tu ___ mano brolį? Jis stovi prie banko.', a: 'matai', opts: ['žiūri'], why: `"Can you see him?" → <b>matyti</b>: <i>Ar tu matai mano brolį?</i>` }
    ]
  });

  /* Lesson 21: fruit, vegetables, herbs, flavours and colours */
  ex({
    id: 'z-food-5', group: Z, area: 'food', topic: 'foodvocab', type: 'pair',
    instr: 'Sujunkite žodžius.', gloss: 'Match each English vegetable with the Lithuanian word. One word is left over.',
    extra: ['cukinija'],
    items: [
      { l: 'potato', r: 'bulvė', why: `<b>Bulvė</b> = potato. Lithuanians eat a lot of them!` },
      { l: 'onion', r: 'svogūnas', why: `<b>Svogūnas</b> = onion.` },
      { l: 'garlic', r: 'česnakas', why: `<b>Česnakas</b> = garlic.` },
      { l: 'cabbage', r: 'kopūstas', why: `<b>Kopūstas</b> = cabbage.` },
      { l: 'carrot', r: 'morka', why: `<b>Morka</b> = carrot.` },
      { l: 'tomato', r: 'pomidoras', why: `<b>Pomidoras</b> = tomato.` },
      { l: 'pumpkin', r: 'moliūgas', why: `<b>Moliūgas</b> = pumpkin. (Cukinija is courgette.)` },
      { l: 'beetroot', r: 'burokėlis', why: `<b>Burokėlis</b> = beetroot.` }
    ]
  });

  ex({
    id: 'z-food-6', group: Z, area: 'food', topic: 'foodvocab', type: 'pair',
    instr: 'Sujunkite žodžius.', gloss: 'Match each English fruit with the Lithuanian word. One word is left over.',
    extra: ['serbentai'],
    items: [
      { l: 'apple', r: 'obuolys', why: `<b>Obuolys</b> = apple.` },
      { l: 'pear', r: 'kriaušė', why: `<b>Kriaušė</b> = pear.` },
      { l: 'lemon', r: 'citrina', why: `<b>Citrina</b> = lemon.` },
      { l: 'orange', r: 'apelsinas', why: `<b>Apelsinas</b> = orange (the fruit).` },
      { l: 'grapes', r: 'vynuogės', why: `<b>Vynuogės</b> = grapes (plural).` },
      { l: 'cherries', r: 'vyšnios', why: `<b>Vyšnios</b> = cherries.` },
      { l: 'strawberries', r: 'braškės', why: `<b>Braškės</b> = strawberries.` },
      { l: 'raspberries', r: 'avietės', why: `<b>Avietės</b> = raspberries. (Serbentai are currants.)` }
    ]
  });

  ex({
    id: 'z-food-7', group: Z, area: 'food', topic: 'foodvocab', type: 'odd',
    instr: 'Raskite žodį, kuris netinka.', gloss: 'Find the word that does not belong.',
    items: [
      { a: 'obuolys', opts: ['morka', 'bulvė', 'svogūnas'], why: `Three vegetables (daržovės) and one fruit: <b>obuolys</b> (apple).` },
      { a: 'agurkas', opts: ['kriaušė', 'bananas', 'citrina'], why: `Three fruits (vaisiai) and one vegetable: <b>agurkas</b> (cucumber).` },
      { a: 'krapai', opts: ['braškės', 'avietės', 'vyšnios'], why: `Three kinds of fruit and berries; <b>krapai</b> (dill) is a herb.` },
      { a: 'pomidoras', opts: ['petražolės', 'mėtos', 'raudonėliai'], why: `Three herbs (parsley, mint, oregano); <b>pomidoras</b> is a vegetable.` },
      { a: 'saldus', opts: ['baltas', 'geltonas', 'mėlynas'], why: `Three colours; <b>saldus</b> (sweet) is a flavour.` },
      { a: 'mėlynas', opts: ['rūgštus', 'saldus', 'riebus'], why: `Three flavours; <b>mėlynas</b> (blue) is a colour.` },
      { a: 'morka', opts: ['euras', 'centas', 'kaina'], why: `Three money words; <b>morka</b> (carrot) is food.` }
    ]
  });

  ex({
    id: 'z-food-8', group: Z, area: 'food', topic: 'foodvocab', type: 'choose',
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose the word that fits the meaning. All the options have the right ending.',
    items: [
      { q: 'Citrina yra labai ___.', a: 'rūgšti', opts: ['saldi', 'riebi'], why: `A lemon is <b>rūgšti</b> (sour): rūgštus → feminine rūgšti.` },
      { q: 'Medus yra ___.', a: 'saldus', opts: ['rūgštus', 'rūkytas'], why: `Honey is <b>saldus</b> (sweet).` },
      { q: 'Pomidoras yra ___.', a: 'raudonas', opts: ['mėlynas', 'baltas'], why: `A tomato is <b>raudonas</b> (red).` },
      { q: 'Pienas yra ___.', a: 'baltas', opts: ['geltonas', 'raudonas'], why: `Milk is <b>baltas</b> (white).` },
      { q: 'Bananas yra ___.', a: 'geltonas', opts: ['mėlynas', 'baltas'], why: `A banana is <b>geltonas</b> (yellow).` },
      { q: 'Ši duona nėra sena, ji yra ___.', a: 'šviežia', opts: ['saldi', 'rūkyta'], why: `Not stale (sena) → <b>šviežia</b> (fresh).` },
      { q: 'Šis kumpis yra ___. (smoked)', a: 'rūkytas', opts: ['saldus', 'žalias'], why: `<b>Rūkytas</b> = smoked: <i>rūkytas kumpis</i>.` },
      { q: 'Agurkas yra ___.', a: 'žalias', opts: ['raudonas', 'geltonas'], why: `A cucumber is <b>žalias</b> (green). Žalias also means raw.` }
    ]
  });

  ex({
    id: 'z-food-9', group: Z, area: 'food', topic: 'foodvocab', type: 'clue',
    instr: 'Atspėkite žodį.', gloss: 'Guess the word from the clue.',
    items: [
      { q: 'You buy fruit and vegetables here from a seller.', a: 'turgus', why: `<b>Turgus</b> = market.` },
      { q: 'One euro has a hundred of these.', a: 'centas', why: `<b>Centas</b> = cent; a hundred make one euras.` },
      { q: 'How much something costs.', a: 'kaina', why: `<b>Kaina</b> = price.` },
      { q: 'Hot food you eat with a spoon, often made with vegetables.', a: 'sriuba', why: `<b>Sriuba</b> = soup.` },
      { q: 'A long orange vegetable.', a: 'morka', why: `<b>Morka</b> = carrot.` },
      { q: 'A big orange vegetable you see in autumn.', a: 'moliūgas', why: `<b>Moliūgas</b> = pumpkin.` },
      { q: 'A small, yellow, sour fruit.', a: 'citrina', why: `<b>Citrina</b> = lemon (rūgšti, sour).` }
    ]
  });

  ex({
    id: 'z-food-10', group: Z, area: 'food', topic: 'foodvocab', type: 'tf',
    instr: 'Perskaitykite tekstą. Teisingas ar neteisingas?', gloss: 'At the market. Read the text. True or false?',
    text: 'Šeštadienį Rūta ir jos brolis Tomas eina į turgų. Rūta perka didelį moliūgą ir kopūstą. Tomas labai mėgsta vaisius: jis perka obuolį, kriaušę ir citriną. Pardavėja yra labai draugiška ir duoda jam maišelį. Vakare Rūta verda sriubą, o Tomas kepa pyragą.',
    items: [
      { q: 'Rūta perka vaisius.', a: false, why: `Rūta buys a pumpkin and a cabbage: <b>daržoves</b> (vegetables). Tomas buys the fruit.` },
      { q: 'Tomas perka citriną.', a: true, why: `<i>Jis perka obuolį, kriaušę ir <b>citriną</b>.</i>` },
      { q: 'Pardavėja nėra draugiška.', a: false, why: `<i>Pardavėja yra <b>labai draugiška</b>.</i>` },
      { q: 'Vakare Tomas verda sriubą.', a: false, why: `Rūta <b>verda</b> (cooks) the soup; Tomas <b>kepa</b> (bakes) a pie.` },
      { q: 'Moliūgas yra didelis.', a: true, why: `<i>Rūta perka <b>didelį</b> moliūgą.</i>` }
    ]
  });
})();
