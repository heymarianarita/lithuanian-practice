/* Questions, part 2: numbers, time, family, objects, adjectives, food. */
(function () {
  let m, f, o, x;
  const tag = (group, area) => ({ m, f, o, x } = window.LT.at(group, area));

  /* ---------- numbers ---------- */
  tag('zodynas', 'numbers');
  f('numbers', 'Write in Lithuanian: 7', 'septyni', `7 = <b>septyni</b>.`);
  f('numbers', 'Write in Lithuanian: 9', 'devyni', `9 = <b>devyni</b>.`);
  f('numbers', 'Write in Lithuanian: 10', 'dešimt', `10 = <b>dešimt</b>.`);
  f('numbers', 'Write in Lithuanian: 11', 'vienuolika', `11 = <b>vienuolika</b>. The teens (11–19) end in -olika.`);
  f('numbers', 'Write in Lithuanian: 15', 'penkiolika', `15 = <b>penkiolika</b>.`);
  f('numbers', 'Write in Lithuanian: 17', 'septyniolika', `17 = <b>septyniolika</b>. (Septyniasdešimt is 70.)`);
  f('numbers', 'Write in Lithuanian: 20', 'dvidešimt', `20 = <b>dvidešimt</b>.`);
  f('numbers', 'Write in Lithuanian: 30', 'trisdešimt', `30 = <b>trisdešimt</b>.`);
  f('numbers', 'Write in Lithuanian: 45', 'keturiasdešimt penki', `40 = keturiasdešimt, 5 = penki → <b>keturiasdešimt penki</b>.`);
  f('numbers', 'Write in Lithuanian: 100', 'šimtas', `100 = <b>šimtas</b>.`);
  f('numbers', 'Write in Lithuanian: 116', 'šimtas šešiolika', `100 + 16 → <b>šimtas šešiolika</b>.`);
  f('numbers', 'Write in Lithuanian: 205', 'du šimtai penki', `200 = du šimtai, 5 = penki → <b>du šimtai penki</b>.`);
  m('numbers', 'Which number is "septyniasdešimt"?', '70', ['17', '7', '700'],
    `Tens end in -dešimt: septyniasdešimt = 70. Seventeen is septyniolika.`);
  x('numbers', 'Match the number to the digit.',
    [['penki', '5'], ['šeši', '6'], ['aštuoni', '8'], ['devyni', '9'], ['dešimt', '10']],
    `Masculine forms: vienas, du, trys, keturi, penki, šeši, septyni, aštuoni, devyni, dešimt.`);

  /* ---------- days and frequency ---------- */
  tag('zodynas', 'time');
  x('days', 'Match each day to its English name.',
    [['pirmadienis', 'Monday'], ['antradienis', 'Tuesday'], ['trečiadienis', 'Wednesday'], ['ketvirtadienis', 'Thursday'],
     ['penktadienis', 'Friday'], ['šeštadienis', 'Saturday'], ['sekmadienis', 'Sunday']],
    `The week runs pirmadienis (Monday) to sekmadienis (Sunday). <i>Savaitgalis</i> is the weekend.`);
  tag('gramatika', 'cases');
  f('days', 'Susitinkame ___. (antradienis — on Tuesday)', 'antradienį', `"On a day" uses the accusative: antradienis → <b>antradienį</b>.`);
  f('days', '___ aš nedirbu. (Pirmadienis — on Monday)', 'pirmadienį', `Accusative: -is → <b>-į</b>.`);
  f('days', '___ aš važiuoju į ežerą. (Penktadienis — on Friday)', 'penktadienį', `penktadienis → <b>penktadienį</b>.`);
  f('days', '___ aš nedirbu. (Savaitgalis — at the weekend)', 'savaitgalį', `savaitgalis → <b>savaitgalį</b>.`);
  f('days', 'Aš dirbu ___. (vakaras — in the evening)', 'vakare', `"In the evening" is the locative: vakaras → <b>vakare</b>.`);
  f('days', 'Žiema = winter. "In winter" is:', 'žiemą', `Seasons take the accusative: žiema → <b>žiemą</b>.`);
  f('days', 'Pavasaris = spring. "In spring" is:', 'pavasarį', `pavasaris → <b>pavasarį</b>.`);
  f('days', 'Vasara = summer. "In summer" is:', 'vasarą', `vasara → <b>vasarą</b>. (Vasaris is February, so vasarį would mean "in February".)`);
  tag('zodynas', 'time');
  x('days', 'Match the frequency word.',
    [['visada', 'always'], ['dažnai', 'often'], ['kartais', 'sometimes'], ['retai', 'rarely'], ['niekada', 'never'], ['kasdien', 'every day']],
    `Frequency words answer <i>Kaip dažnai?</i> (how often?). <b>Niekada</b> must be followed by a negated verb.`);
  tag('gramatika', 'verbs');
  m('days', 'Which sentence means "I never work"?', 'Niekada nedirbu', ['Niekada dirbu', 'Niekada nedirba', 'Niekada dirbi'],
    `<b>Niekada</b> always goes with <b>ne-</b>: niekada nedirbu.`);
  tag('zodynas', 'time');
  m('days', 'What does "Niekada neinu" mean?', 'I never go', ['I always go', 'I sometimes go', 'I am going home'],
    `Niekada = never; neinu = I do not go.`);
  m('days', 'Which word means "today"?', 'šiandien', ['rytoj', 'kasdien', 'kartais'],
    `<b>Šiandien</b> = today, <b>rytoj</b> = tomorrow.`);
  m('days', 'What does "po to" mean?', 'after that', ['before that', 'together', 'far from here'],
    `<b>Po to</b> = after that: <i>Einu į parką ir po to į banką.</i>`);
  tag('gramatika', 'sentence');
  o('days', 'Build the sentence: On Friday I go to the lake (by car).', ['Penktadienį aš važiuoju į ežerą', 'Aš penktadienį važiuoju į ežerą'],
    `Day (accusative) + verb + <b>į</b> + destination (accusative). By car → <b>važiuoti</b> (aš važiuoju).`);

  /* ---------- clock and time of day ---------- */
  tag('zodynas', 'time');
  m('clock', 'What does "Kelinta dabar valanda?" ask?', 'What time is it now?', ['At what time do we meet?', 'What day is it?', 'How many hours?'],
    `<b>Kelinta dabar valanda?</b> = what time is it now? To ask "at what time", use <i>Kelintą valandą?</i>`);
  m('clock', 'Which question means "At what time?"', 'Kelintą valandą?', ['Kelinta dabar valanda?', 'Kokia diena?', 'Kur tu eini?'],
    `<b>Kelintą valandą?</b> (accusative) = at what time?`);
  tag('zodynas', 'numbers');
  f('clock', 'Dabar yra ___ valanda. (5)', 'penkta', `Hours are ordinals in the feminine: 5 = <b>penkta</b>.`);
  f('clock', 'Dabar yra ___ valanda. (8)', 'aštunta', `8 = <b>aštunta</b>.`);
  f('clock', 'Dabar yra ___ valanda. (13)', 'trylikta', `13 = <b>trylikta</b>.`);
  f('clock', 'Dabar yra ___ valanda. (18)', 'aštuoniolikta', `18 = <b>aštuoniolikta</b>.`);
  f('clock', 'Dabar yra ___ valanda. (21)', 'dvidešimt pirma', `21 = <b>dvidešimt pirma</b>.`);
  tag('gramatika', 'cases');
  f('clock', 'Susitinkame ___ valandą. (3 o\'clock)', 'trečią', `"At" an hour uses the accusative: trečia → <b>trečią</b>.`);
  f('clock', 'Susitinkame ___ valandą. (4 o\'clock)', 'ketvirtą', `ketvirta → <b>ketvirtą</b>.`);
  tag('zodynas', 'time');
  f('clock', '11:30 is ___ dvyliktos. (half)', 'pusė', `<b>Pusė</b> + genitive of the next hour: pusė dvyliktos = 11:30.`);
  m('clock', '"Susitinkame pusę aštuntos." When do they meet?', '7:30', ['8:30', '8:00', '6:30'],
    `<b>Pusė aštuntos</b> = half of the eighth hour = 7:30 (like pusė dvyliktos = 11:30).`);
  m('clock', 'Which is 14:30?', 'pusė penkioliktos', ['pusė keturioliktos', 'penkiolikta valanda', 'pusė šešioliktos'],
    `14:30 is half of the 15th hour: <b>pusė penkioliktos</b>.`);
  m('clock', 'What does "prieš pietus" mean?', 'a.m. (before noon)', ['p.m. (after noon)', 'at night', 'at the weekend'],
    `<b>Prieš pietus</b> = a.m., <b>po pietų</b> = p.m.`);
  x('clock', 'Match the time word.',
    [['rytas', 'morning'], ['diena', 'day'], ['vakaras', 'evening'], ['naktis', 'night'], ['valanda', 'hour'], ['savaitė', 'week']],
    `Basic time words from chapter 4.`);

  /* ---------- family ---------- */
  tag('zodynas', 'people');
  x('family', 'Match the family word to its meaning.',
    [['sesuo', 'sister'], ['brolis', 'brother'], ['senelė', 'grandmother'], ['anūkas', 'grandson'], ['teta', 'aunt'], ['dėdė', 'uncle']],
    `Family vocabulary from lesson 12.`);
  m('family', 'Which word does NOT belong? tėtis, mama, duktė, …', 'moteris', ['senelis', 'teta', 'vaikas'],
    `<b>Moteris</b> means "woman" and is not a family role.`);
  m('family', 'Which word means "parents"?', 'tėvai', ['vaikai', 'giminės', 'seneliai'],
    `<b>Tėvai</b> is the plural of tėvas (father) and means parents.`);
  m('family', 'Jono duktė turi sūnų. Jonas yra jos sūnaus ___.', 'senelis', ['tėtis', 'dėdė', 'brolis'],
    `Jonas's daughter's son is his grandson, so Jonas is the <b>senelis</b> (grandfather).`);
  m('family', 'Lina turi vyrą. Lina yra ___.', 'ištekėjusi', ['vedęs', 'išsiskyręs', 'miręs'],
    `<b>Ištekėjusi</b> = married (woman). <i>Vedęs</i> = married (man).`, { noType: true });
  m('family', 'Mano brolis turi žmoną. Jis yra ___.', 'vedęs', ['ištekėjusi', 'išsiskyrusi', 'mirusi'],
    `<b>Vedęs</b> = married (man).`, { noType: true });
  m('family', 'Violetos sesuo turi dukterį Onutę. Violeta yra Onutės ___.', 'teta', ['mama', 'senelė', 'pusseserė'],
    `Your sister's daughter is your niece, so you are her <b>teta</b> (aunt).`);
  m('family', 'Which word means a female cousin?', 'pusseserė', ['dukterėčia', 'anūkė', 'močiutė'],
    `<b>Pusseserė</b> = female cousin (pusbrolis = male cousin).`);
  m('family', 'Which word means "person, human being"?', 'žmogus', ['vyras', 'vaikinas', 'vaikas'],
    `<b>Žmogus</b> = person. Vyras = man/husband, vaikinas = young man, vaikas = child.`);
  m('family', 'Which word means "dog"?', 'šuo', ['katė', 'vaikas', 'žmogus'],
    `<b>Šuo</b> = dog, <b>katė</b> = cat.`);
  tag('gramatika', 'pronouns');
  f('family', '___ mergaitė yra mano sesuo. (this — feminine)', 'ši', `Feminine "this" = <b>ši</b> (masculine: šis; plurals: šie, šios).`);
  f('family', '___ vyras yra mano tėtis. (this — masculine)', 'šis', `Masculine "this" = <b>šis</b>.`);

  /* ---------- verbs with objects (acc / gen) ---------- */
  tag('gramatika', 'cases');
  f('svo', 'Aš turiu ___. (telefonas)', 'telefoną', `Positive sentence → accusative: -as → <b>-ą</b>.`);
  f('svo', 'Aš neturiu ___. (telefonas)', 'telefono', `Negative sentence → genitive: -as → <b>-o</b>.`);
  f('svo', 'Turiu ___. (brolis)', 'brolį', `Positive → accusative: brolis → <b>brolį</b>.`);
  f('svo', 'Neturiu ___. (brolis)', 'brolio', `Negative → genitive: brolis → <b>brolio</b>.`);
  f('svo', 'Turiu ___. (sesuo)', 'seserį', `Exception: sesuo → <b>seserį</b> (accusative).`);
  f('svo', 'Neturiu ___. (sesuo)', 'sesers', `Exception: sesuo → <b>sesers</b> (genitive).`);
  f('svo', 'Turiu ___. (duktė)', 'dukterį', `Exception: duktė → <b>dukterį</b> (accusative).`);
  f('svo', 'Neturiu ___. (duktė)', 'dukters', `Exception: duktė → <b>dukters</b> (genitive).`);
  f('svo', 'Turiu ___. (sūnus)', 'sūnų', `Accusative: -us → <b>-ų</b>.`);
  f('svo', 'Neturiu ___. (sūnus)', 'sūnaus', `Genitive: -us → <b>-aus</b>.`);
  f('svo', 'Aš myliu ___. (mama)', 'mamą', `Accusative: -a → <b>-ą</b>.`);
  f('svo', 'Neturiu ___. (mama)', 'mamos', `Genitive: -a → <b>-os</b>.`);
  f('svo', 'Turiu ___. (šuo)', 'šunį', `Exception: šuo → <b>šunį</b> (accusative).`);
  f('svo', 'Neturiu ___. (šuo)', 'šuns', `Exception: šuo → <b>šuns</b> (genitive).`);
  f('svo', 'Jis žino ___. (tiesa)', 'tiesą', `Positive → accusative: tiesa → <b>tiesą</b>.`);
  f('svo', 'Aš nežinau ___. (tiesa)', 'tiesos', `Negative → genitive: tiesa → <b>tiesos</b>.`);
  m('svo', 'Which case do turėti, mylėti, žiūrėti and mėgti take in a positive sentence?', 'accusative (ką?)', ['genitive (ko?)', 'locative (kur?)', 'vocative'],
    `Positive sentences take the accusative: <i>Aš turiu telefoną.</i>`);
  m('svo', 'Which case do turėti, mėgti and žiūrėti take in a negative sentence?', 'genitive (ko?)', ['accusative (ką?)', 'locative (kur?)', 'nominative (kas?)'],
    `Negative sentences take the genitive: <i>Aš neturiu telefono.</i>`);
  tag('zodynas', 'verbmeaning');
  m('svo', 'Which verb is used only for people, your country and pets?', 'mylėti', ['turėti', 'žiūrėti', 'mėgti'],
    `<b>Mylėti</b> (to love) is for people, your country and pets.`);
  tag('gramatika', 'cases');
  m('svo', 'Which sentence means "I watch a film"?', 'Aš žiūriu filmą', ['Aš žiūriu į filmą', 'Aš žiūriu filmo', 'Aš žiūriu filmas'],
    `Watching screen media takes the accusative. Looking <i>at</i> a person or picture takes <b>į</b> + accusative.`);
  m('svo', 'Which sentence means "I look at the picture"?', 'Aš žiūriu į paveikslą', ['Aš žiūriu paveikslą', 'Aš žiūriu paveikslo', 'Aš žiūriu paveikslas'],
    `Looking at a physical object or person → <b>į</b> + accusative.`);
  tag('gramatika', 'sentence');
  o('svo', 'Build the sentence: I do not have a phone.', ['Aš neturiu telefono'],
    `Negative → genitive: <i>telefono</i>.`);

  /* ---------- plural ---------- */
  tag('gramatika', 'agreement');
  f('plural', 'tėvas → ___ (plural)', 'tėvai', `-as → <b>-ai</b>.`);
  f('plural', 'draugas → ___ (plural)', 'draugai', `-as → <b>-ai</b>.`);
  f('plural', 'brolis → ___ (plural)', 'broliai', `-is → <b>-iai</b>.`);
  f('plural', 'mokinys → ___ (plural)', 'mokiniai', `-ys → <b>-iai</b>.`);
  f('plural', 'profesorius → ___ (plural)', 'profesoriai', `After a soft "i", -us → <b>-iai</b>.`);
  f('plural', 'mama → ___ (plural)', 'mamos', `-a → <b>-os</b>.`);
  f('plural', 'giminė → ___ (plural)', 'giminės', `-ė → <b>-ės</b>.`);
  f('plural', 'moteris → ___ (plural)', 'moterys', `Feminine -is → <b>-ys</b>.`);
  f('plural', 'sūnus → ___ (plural)', 'sūnūs', `-us → <b>-ūs</b>.`);
  f('plural', 'šuo → ___ (plural)', 'šunys', `Exception: šuo → <b>šunys</b>.`);
  f('plural', 'duktė → ___ (plural)', 'dukterys', `Exception: duktė → <b>dukterys</b>.`);
  f('plural', 'sesuo → ___ (plural)', 'seserys', `Exception: sesuo → <b>seserys</b>.`);
  f('plural', 'Čia yra du ___. (brolis)', 'broliai', `After 2–9 the noun is plural: du <b>broliai</b>.`);
  m('plural', 'Which is the feminine form of "du" (two)?', 'dvi', ['du', 'dvidešimt', 'trys'],
    `1–2 change with gender: vienas/viena, du/<b>dvi</b>. Trys is the same for both. From 4 to 9, -i → -ios: keturi/keturios, penki/penkios.`);
  m('plural', 'Which is the feminine form of "keturi" (four)?', 'keturios', ['keturi', 'ketvirta', 'keturiolika'],
    `Masculine <i>keturi</i> → feminine <b>keturios</b>.`);

  /* ---------- adjectives ---------- */
  tag('gramatika', 'agreement');
  m('adjectives', 'Tomas yra ___. (tall)', 'aukštas', ['aukšta', 'aukšti', 'aukštos'],
    `Tomas is a man → masculine singular <b>-as</b>.`);
  m('adjectives', 'Lina yra ___. (friendly)', 'draugiška', ['draugiškas', 'draugiški', 'draugiškos'],
    `Lina is a woman → feminine singular <b>-a</b>.`);
  m('adjectives', 'Sesuo yra ___. (beautiful)', 'graži', ['gražus', 'gražūs', 'gražios'],
    `-us (masc.) pairs with -i (fem.): gražus / <b>graži</b>.`);
  m('adjectives', 'Mūsų sūnus jau ___ berniukas. (big)', 'didelis', ['didelė', 'dideli', 'didelės'],
    `-is (masc.) pairs with -ė (fem.): <b>didelis</b> / didelė.`);
  f('adjectives', 'geras → ___ (masculine plural)', 'geri', `Masc. plural: -as → <b>-i</b>.`);
  f('adjectives', 'tylus → ___ (masculine plural)', 'tylūs', `Masc. plural: -us → <b>-ūs</b>.`);
  f('adjectives', 'vidurinis → ___ (masculine plural)', 'viduriniai', `Masc. plural: -is → <b>-iai</b>.`);
  f('adjectives', 'gera → ___ (feminine plural)', 'geros', `Fem. plural: -a → <b>-os</b>.`);
  f('adjectives', 'graži → ___ (feminine plural)', 'gražios', `Fem. plural: -i → <b>-ios</b>.`);
  f('adjectives', 'vidurinė → ___ (feminine plural)', 'vidurinės',     `Fem. plural: -ė → <b>-ės</b>.`);
  tag('gramatika', 'pronouns');
  m('adjectives', 'Which fits "___ vaikai?" (What are the children like?)', 'Kokie', ['Koks', 'Kokia', 'Kokios'],
    `Plural masculine → <b>kokie</b>. (Koks/kokia are singular; kokios is feminine plural.)`, { noType: true });
  m('adjectives', 'Which fits "___ moterys?" (What are the women like?)', 'Kokios', ['Kokie', 'Kokia', 'Koks'],
    `Plural feminine → <b>kokios</b>.`, { noType: true });
  tag('gramatika', 'agreement');
  m('adjectives', 'What does "jaunesnis" mean?', 'younger', ['youngest', 'older', 'oldest'],
    `jaun-as + <b>-esnis</b> = younger. The superlative is <i>jauniausias</i>.`);
  m('adjectives', 'What does "vyriausias" mean?', 'oldest', ['older', 'youngest', 'younger'],
    `For people's age: vyresnis = older, <b>vyriausias</b> = oldest (the superlative).`);
  f('adjectives', 'Lina yra ___ už Joną. (younger — feminine)', 'jaunesnė', `Comparative feminine: <b>jaunesnė</b> (masculine jaunesnis).`);
  m('adjectives', 'After "už" (than), which case follows?', 'accusative (ką?)', ['genitive (ko?)', 'locative (kur?)', 'vocative'],
    `The pattern is <i>jaunesnis už (ką?)</i> → accusative.`);
  tag('zodynas', 'adjectives');
  x('adjectives', 'Match the adjective to its meaning.',
    [['tylus', 'quiet'], ['triukšmingas', 'noisy'], ['piktas', 'angry'], ['rimtas', 'serious'], ['laimingas', 'happy']],
    `New adjectives from lesson 17.`);

  /* ---------- possessives and demonstratives ---------- */
  tag('gramatika', 'pronouns');
  f('possessives', 'Koks ___ vardas? (your — informal)', 'tavo', `tu → <b>tavo</b>.`);
  f('possessives', '___ vardas yra Mariana. (my)', 'mano', `aš → <b>mano</b>.`);
  f('possessives', '___ vardas yra Antanas. (his)', 'jo', `jis → <b>jo</b>.`);
  f('possessives', '___ vardas yra Irena. (her)', 'jos', `ji → <b>jos</b>.`);
  f('possessives', 'Čia yra ___ šeima. (our)', 'mūsų', `mes → <b>mūsų</b>.`);
  f('possessives', 'Ar ___ vardas Jonas? (your — formal/plural)', 'jūsų', `jūs → <b>jūsų</b>.`);
  f('possessives', '___ vaikai gyvena Vilniuje. (their)', 'jų', `jie/jos → <b>jų</b>.`);
  m('possessives', 'Do mano, tavo, jo, jos, mūsų, jūsų and jų change form?', 'No, they never change', ['Yes, with the gender of the noun', 'Yes, only in the plural', 'Only after prepositions'],
    `These possessives are fixed. <i>Mano brolis</i>, <i>mano sesuo</i>, <i>mano tėvai</i>.`);
  m('possessives', 'Which means "those" (feminine plural)?', 'tos', ['tie', 'tas', 'ta'],
    `<b>Tos</b> = those (f. pl.). Tas = that (m.), ta = that (f.), tie = those (m. pl.).`);
  m('possessives', 'Which means "these" (feminine plural)?', 'šios', ['šie', 'ši', 'šis'],
    `<b>Šios</b> = these (f.). Šis/ši = this, šie = these (m. or mixed).`);
  x('possessives', 'Match the pronoun to its possessive.',
    [['aš', 'mano'], ['tu', 'tavo'], ['jis', 'jo'], ['ji', 'jos'], ['mes', 'mūsų'], ['jie / jos', 'jų']],
    `Possessives never change form.`);

  /* ---------- patikti, mėgti, norėti ---------- */
  tag('gramatika', 'pronouns');
  x('likes', 'Match the person to "(it) is pleasing to …".',
    [['man', 'to me'], ['tau', 'to you'], ['jam', 'to him'], ['jai', 'to her'], ['mums', 'to us'], ['jums', 'to you (pl.)'], ['jiems', 'to them (m.)'], ['joms', 'to them (f.)']],
    `<b>Patikti</b> uses the dative (kam?): man patinka, tau patinka, jam patinka…`);
  f('likes', '___ patinka kava. (to him)', 'jam', `jis → <b>jam</b>.`);
  f('likes', '___ patinka arbata. (to us)', 'mums', `mes → <b>mums</b>.`);
  f('likes', 'Man ___ šis pyragas. (patikti)', 'patinka',     `<b>Man patinka</b> + the thing you like.`);
  tag('gramatika', 'cases');
  f('likes', 'Aš noriu ___. (kava)', 'kavos', `<b>Norėti</b> takes the genitive: kava → <b>kavos</b>.`);
  f('likes', 'Mes norime ___. (pienas)', 'pieno', `Genitive: -as → <b>-o</b>.`);
  f('likes', 'Aš noriu ___. (vanduo)', 'vandens', `Exception: vanduo → <b>vandens</b> (genitive).`);
  f('likes', 'Tomas nori ___. (sumuštinis)', 'sumuštinio', `Genitive: -is → <b>-io</b>.`);
  f('likes', 'Aš mėgstu ___. (žuvis)', 'žuvį', `Positive <b>mėgti</b> takes the accusative: žuvis → <b>žuvį</b>.`);
  f('likes', 'Aš nemėgstu ___. (grietinė)', 'grietinės', `Negative → genitive: grietinė → <b>grietinės</b>.`);
  f('likes', 'Jie geria ___. (vanduo)', 'vandenį', `Accusative of vanduo is <b>vandenį</b>.`);
  f('likes', 'Mano duktė nevalgo ___. (mėsa)', 'mėsos',     `Negative → genitive: mėsa → <b>mėsos</b>.`);
  tag('gramatika', 'pronouns');
  m('likes', 'Which verb means "to like" and takes kam? (dative)?', 'patikti', ['mėgti', 'norėti', 'valgyti'],
    `<b>Patikti</b>: <i>Man patinka</i>. Mėgti takes ką?: <i>Aš mėgstu</i>.`);
  tag('zodynas', 'verbmeaning');
  m('likes', 'When do you say "mėgti" rather than "patikti"?', 'When you like something consistently', ['When you try something for the first time', 'Only in negative sentences', 'Only for people'],
    `On a first try you say <i>patinka</i>. Once you like it consistently, you <i>mėgsti</i>.`);
  tag('gramatika', 'cases');
  m('likes', 'Which sentence means "I want coffee"?', 'Aš noriu kavos', ['Aš noriu kavą', 'Aš noriu kava', 'Aš noriu kavai'],
    `Norėti → genitive: <i>kavos</i>.`);
  tag('gramatika', 'sentence');
  o('likes', 'Build the sentence: I like this cake.', ['Man patinka šis pyragas', 'Šis pyragas man patinka'],
    `<b>Man patinka</b> + the nominative thing you like.`);

  /* ---------- imperative ---------- */
  tag('gramatika', 'verbs');
  f('imperative', 'Jonai, ___ arbatos! (gerti — you, singular)', 'gerk', `Gerti: tu <b>gerk</b>, mes gerkime, jūs gerkite.`);
  f('imperative', 'Andriau, ___ pyrago! (imti — you, singular)', 'imk', `Imti: tu <b>imk</b>, mes imkime, jūs imkite.`);
  f('imperative', 'Mantai, ___ duoną. (paduoti — you, singular)', 'paduok', `Paduoti: tu <b>paduok</b>, mes paduokime, jūs paduokite.`);
  f('imperative', 'Antonai, ___ pyrago! (valgyti — you, singular)', 'valgyk', `Valgyti: tu <b>valgyk</b>, mes valgykime, jūs valgykite.`);
  f('imperative', 'Tomai ir Jonai, ___ torto! (valgyti — you, plural)', 'valgykite', `Jūs form: <b>valgykite</b>.`);
  f('imperative', 'Ona, ___ kartu! (pietauti — let\'s)', 'pietaukime', `"Let's" = the mes form: <b>pietaukime</b>.`);
  f('imperative', 'Jonai, prašom ___ dar truputį vandens. (įpilti — you, singular)', 'įpilk', `Įpilti: tu <b>įpilk</b>, mes įpilkime, jūs įpilkite.`);
  f('imperative', 'Mama, ___ laiminga! (būti — you, singular)', 'būk', `Būti: tu <b>būk</b>, mes būkime, jūs būkite.`);
  f('imperative', 'Draugai, ___ į parką! (važiuoti — you, plural)', 'važiuokite', `Važiuoti: tu važiuok, mes važiuokime, jūs <b>važiuokite</b>.`);
  m('imperative', 'Which means "let\'s go"?', 'eikime', ['eik', 'eikite', 'einu'],
    `Eiti: tu eik, mes <b>eikime</b>, jūs eikite.`);
  tag('gramatika', 'cases');
  m('imperative', 'Which means "Andrew, pass me some pie"?', 'Andriau, paduok pyrago', ['Andriau, paduok pyragą', 'Andriau, paduok pyragas', 'Andriau, paduoti pyrago'],
    `The genitive (<i>pyrago</i>) means an indefinite amount, "some". The accusative (<i>pyragą</i>) means the whole piece.`);
  m('imperative', 'Which means "Marija, take one bun"?', 'Marija, imk bandelę', ['Marija, imk bandelės', 'Marija, imk bandelė', 'Marija, imk bandeles'],
    `A precise number ("one") takes the accusative: <i>bandelę</i>.`);
  m('imperative', 'What does the genitive mean in "imk pyrago"?', 'Some, an indefinite amount', ['One, an exact number', 'A negative', 'A place'],
    `With transitive verbs the genitive expresses an indefinite quantity: some.`);
  m('imperative', 'With which noun would you NOT use the "some" genitive?', 'knyga (a book)', ['duona (bread)', 'kava (coffee)', 'sūris (cheese)'],
    `The "some" genitive is for things you can divide, like food and drink. A book cannot be divided, so use the accusative.`);

  /* ---------- food and meals vocabulary ---------- */
  tag('zodynas', 'food');
  x('foodvocab', 'Match the market words.',
    [['turgus', 'market'], ['pardavėjas', 'seller'], ['kaina', 'price'], ['daržovės', 'vegetables'], ['agurkas', 'cucumber'], ['maišelis', 'bag']],
    `Market vocabulary from lesson 21.`);
  tag('zodynas', 'verbmeaning');
  x('foodvocab', 'Match the verb to its meaning.',
    [['pusryčiauti', 'to have breakfast'], ['pietauti', 'to have the midday meal'], ['vakarieniauti', 'to have supper'], ['gerti', 'to drink'], ['valgyti', 'to eat'], ['ragauti', 'to taste']],
    `Meal verbs and food verbs from lessons 19–20.`);
  tag('zodynas', 'food');
  m('foodvocab', 'Which word is the opposite of "alkanas" (hungry)?', 'sotus', ['virtas', 'kepta', 'didelė'],
    `<b>Sotus</b> = full (not hungry): <i>Vaikas yra sotus.</i>`);
  m('foodvocab', 'What does "kepta vištiena" mean?', 'roast chicken', ['a boiled egg', 'a big bun', 'a hungry girl'],
    `<b>Kepta</b> = roasted/baked, <b>vištiena</b> = chicken.`);
  m('foodvocab', 'What does "virtas kiaušinis" mean?', 'a boiled egg', ['roast chicken', 'a big bun', 'a full man'],
    `<b>Virtas</b> = boiled, <b>kiaušinis</b> = egg.`);
  tag('zodynas', 'time');
  m('foodvocab', 'What does "paprastai" mean?', 'usually', ['never', 'tomorrow', 'together'],
    `<b>Paprastai</b> = usually.`);
  m('foodvocab', 'Which is "November"?', 'lapkritis', ['gruodis', 'pavasaris', 'vakaras'],
    `<b>Lapkritis</b> = November, <b>gruodis</b> = December.`);
  m('foodvocab', 'Which is "December"?', 'gruodis', ['lapkritis', 'pavasaris', 'rytas'],
    `<b>Gruodis</b> = December.`);
  tag('zodynas', 'verbmeaning');
  m('foodvocab', 'What does "įdėti" mean?', 'to put in', ['to pour in', 'to take', 'to taste'],
    `<b>Įdėti</b> = to put (in). <i>Įpilti</i> = to pour in. The prefix <b>į-</b> adds the sense of "in".`);
  m('foodvocab', 'Which verb means "to pour in"?', 'įpilti', ['įdėti', 'imti', 'ragauti'],
    `<b>Įpilti</b> = to pour in (pilti + į-).`);
  m('foodvocab', 'Which verb means "to take"?', 'imti', ['paduoti', 'ragauti', 'gerti'],
    `<b>Imti</b> = to take (aš imu, jis ima). Paduoti = to pass.`);
})();
