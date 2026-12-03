/* Exercises in the formats used in class and on the class tests (word box, "jeigu reikia", sorting into
   columns, a story or dialogue with numbered gaps, matching with one extra answer). Freshly written: none of
   these items come from the workbook or the user's homework. See qlib.js for the item fields. */
(function () {
  const { ex } = window.LT;
  const G = 'gramatika', Z = 'zodynas';
  const NONE = '—';

  /* ---------- Gramatika: cases ---------- */
  ex({
    id: 'g-cls-1', group: G, area: 'cases', topic: 'motion', type: 'choose',
    instr: 'Įrašykite tinkamą prielinksnį į, pas, prie, iš, jeigu reikia.',
    gloss: 'Add į, pas, prie or iš where one is needed. Choose — when no preposition is needed.',
    choices: ['į', 'pas', 'prie', 'iš', NONE],
    items: [
      { q: 'Šiandien vakare aš einu ___ teatrą.', a: 'į', why: `Going to a place → <b>į</b> + accusative: <i>į teatrą</i>.` },
      { q: 'Ar tu važiuoji ___ senelius?', a: 'pas', why: `Going to people → <b>pas</b> + accusative: <i>pas senelius</i>.` },
      { q: 'Mano sesuo gyvena ___ Klaipėdoje.', a: NONE, why: `Where someone lives → locative with <b>no preposition</b>: <i>gyvena Klaipėdoje</i>.`, topic: 'locative' },
      { q: 'Kavinė yra ___ parko.', a: 'prie', why: `Next to → <b>prie</b> + genitive: <i>prie parko</i>.`, topic: 'genitive' },
      { q: 'Mūsų dėstytoja yra ___ Latvijos.', a: 'iš', why: `From → <b>iš</b> + genitive: <i>iš Latvijos</i>.`, topic: 'genitive' },
      { q: 'Rytoj mes susitinkame ___ stoties.', a: 'prie', why: `Meeting next to a place → <b>prie</b> + genitive: <i>prie stoties</i>.`, topic: 'genitive' },
      { q: 'Vakare aš važiuoju ___ namo.', a: NONE, why: `<b>Namo</b> (home) never takes a preposition.` },
      { q: 'Jonas skuba ___ gydytoją.', a: 'pas', why: `The doctor is a person → <b>pas gydytoją</b>.` }
    ]
  });

  ex({
    id: 'g-cls-2', group: G, area: 'cases', topic: 'motion', type: 'fill',
    instr: 'Baikite sakinius. Važiuoju …', gloss: 'Finish the sentence: į + the place and pas + the person, both in the accusative.',
    items: [
      { q: 'biblioteka // sesuo', a: ['į biblioteką pas seserį', 'Važiuoju į biblioteką pas seserį'], why: `į <b>biblioteką</b> (-a → -ą), pas <b>seserį</b> (irregular: sesuo → seserį).` },
      { q: 'Kaunas // senelis', a: ['į Kauną pas senelį', 'Važiuoju į Kauną pas senelį'], why: `į <b>Kauną</b> (-as → -ą), pas <b>senelį</b> (-is → -į).` },
      { q: 'universitetas // dėstytoja', a: ['į universitetą pas dėstytoją', 'Važiuoju į universitetą pas dėstytoją'], why: `į <b>universitetą</b> (-as → -ą), pas <b>dėstytoją</b> (-a → -ą).` },
      { q: 'stotis // brolis', a: ['į stotį pas brolį', 'Važiuoju į stotį pas brolį'], why: `į <b>stotį</b> (feminine -is → -į), pas <b>brolį</b>.` },
      { q: 'Palanga // teta', a: ['į Palangą pas tetą', 'Važiuoju į Palangą pas tetą'], why: `į <b>Palangą</b>, pas <b>tetą</b> (-a → -ą).` },
      { q: 'Šiauliai // ponia Rūta', a: ['į Šiaulius pas ponią Rūtą', 'Važiuoju į Šiaulius pas ponią Rūtą'], why: `Šiauliai is plural: -iai → <b>-ius</b>. pas <b>ponią Rūtą</b>: both words take the accusative.`, topic: 'caseforms' },
      { q: 'teatras // draugė', a: ['į teatrą pas draugę', 'Važiuoju į teatrą pas draugę'], why: `į <b>teatrą</b>, pas <b>draugę</b> (-ė → -ę).` }
    ]
  });

  ex({
    id: 'g-cls-3', group: G, area: 'cases', topic: 'likes', type: 'mcq',
    instr: 'Sugrupuokite žodžius.', gloss: 'Which beginning fits each form? Man patinka + kas?, Aš mėgstu + ką?, Aš noriu + ko?',
    choices: ['Man patinka …', 'Aš mėgstu …', 'Aš noriu …'],
    items: [
      { q: 'sultys', a: 'Man patinka …', why: `<i>Sultys</i> is the nominative (kas?) → <b>Man patinka sultys</b>.` },
      { q: 'grietinę', a: 'Aš mėgstu …', why: `<i>Grietinę</i> is the accusative (ką?) → <b>Aš mėgstu grietinę</b>.` },
      { q: 'žuvies', a: 'Aš noriu …', why: `<i>Žuvies</i> is the genitive (ko?) → <b>Aš noriu žuvies</b>.` },
      { q: 'spurgą', a: 'Aš mėgstu …', why: `Accusative -ą → <b>mėgstu spurgą</b>.` },
      { q: 'košė', a: 'Man patinka …', why: `Nominative → <b>Man patinka košė</b>.` },
      { q: 'sumuštinio', a: 'Aš noriu …', why: `Genitive -io → <b>Aš noriu sumuštinio</b>.` },
      { q: 'vištieną', a: 'Aš mėgstu …', why: `Accusative -ą → <b>mėgstu vištieną</b>.` },
      { q: 'picos', a: 'Aš noriu …', why: `Genitive -os → <b>noriu picos</b>.` }
    ]
  });

  ex({
    id: 'g-cls-4', group: G, area: 'cases', topic: 'likes', type: 'choose', noType: true,
    instr: 'Išbraukite netinkamas formas.', gloss: 'Cross out the wrong forms: pick the one that fits.',
    items: [
      { q: 'Aš noriu ___.', a: 'sūrio', opts: ['sūris', 'sūrį'], why: `<b>Norėti</b> + genitive: <i>sūrio</i>.` },
      { q: 'Ar jūs mėgstate ___?', a: 'žuvį', opts: ['žuvis', 'žuvies'], why: `<b>Mėgti</b> + accusative: <i>žuvį</i>.` },
      { q: 'Man labai patinka ___.', a: 'pica', opts: ['picą', 'picos'], why: `<b>Patinka</b> + nominative (kas?): <i>pica</i>.` },
      { q: 'Mano brolis nemėgsta ___.', a: 'grietinės', opts: ['grietinė', 'grietinę'], why: `A negative verb takes the genitive: <i>nemėgsta grietinės</i>.` },
      { q: 'Vakare aš negeriu ___.', a: 'kavos', opts: ['kava', 'kavą'], why: `<b>Negerti</b> → genitive: <i>negeriu kavos</i>.` },
      { q: 'Ar tau patinka šis ___?', a: 'tortas', opts: ['tortą', 'torto'], why: `<b>Patinka</b> + nominative: <i>šis tortas</i>.` },
      { q: 'Rytą mes valgome ___.', a: 'košę', opts: ['košė', 'košės'], why: `<b>Valgyti</b> (positive) + accusative: <i>košę</i>.` },
      { q: 'Lina nori ___ ir arbatos.', a: 'bandelės', opts: ['bandelė', 'bandelę'], why: `<b>Norėti</b> + genitive: <i>bandelės</i>, like <i>arbatos</i>.` }
    ]
  });

  ex({
    id: 'g-cls-5', group: G, area: 'cases', topic: 'genitive', type: 'fill', ordered: true,
    instr: 'Parašykite tinkamą formą.', gloss: 'Rasa writes about her family. Put the word in brackets in the genitive.',
    text: 'Labas! Mano vardas yra Rasa. Čia mano šeima.',
    items: [
      { q: 'Mano ___ vardas yra Petras. (senelis)', a: 'senelio', why: `Whose name → genitive: -is → <b>-io</b>: <i>senelio</i>.` },
      { q: 'O ___ vardas yra Aldona. (senelė)', a: 'senelės', why: `Genitive: -ė → <b>-ės</b>.` },
      { q: 'Mano ___ vardas yra Giedrė. (pusseserė)', a: 'pusseserės', why: `Genitive: -ė → <b>-ės</b>.` },
      { q: 'Mano ___ šuo yra labai mažas. (teta)', a: 'tetos', why: `Whose dog → genitive: -a → <b>-os</b>.` },
      { q: 'Mano ___ žmona dirba banke. (brolis)', a: 'brolio', why: `Genitive: -is → <b>-io</b>.` },
      { q: 'Jų ___ vardas yra Tadas. (sūnus)', a: 'sūnaus', why: `Genitive: -us → <b>-aus</b>.` },
      { q: 'Aš neturiu ___. (sesuo)', a: 'sesers', why: `After a negative → genitive. Irregular: sesuo → <b>sesers</b>.`, topic: 'svo' },
      { q: 'Mes visi esame iš ___. (Klaipėda)', a: 'Klaipėdos', why: `<b>Iš</b> + genitive: -a → <b>-os</b>.` }
    ]
  });

  /* ---------- Gramatika: agreement and plurals ---------- */
  ex({
    id: 'g-cls-6', group: G, area: 'agreement', topic: 'plural', type: 'fill',
    instr: 'Aš turiu / aš matau + ką? Parašykite tinkamą formą.', gloss: 'Write the number and the noun in the accusative plural.',
    items: [
      { q: 'Aš turiu ___. (2, senelis)', a: 'du senelius', why: `<b>du</b> stays the same; -is → <b>-ius</b>: <i>du senelius</i>.` },
      { q: 'Mes turime ___. (3, anūkė)', a: 'tris anūkes', why: `3 → <b>tris</b> (both genders); -ė → <b>-es</b>: <i>tris anūkes</i>.` },
      { q: 'Aš matau ___. (4, pardavėjas)', a: 'keturis pardavėjus', why: `Masculine 4 → <b>keturis</b>; -as → <b>-us</b>.` },
      { q: 'Aš matau ___. (5, bandelė)', a: 'penkias bandeles', why: `Feminine 5 → <b>penkias</b>; -ė → <b>-es</b>.` },
      { q: 'Ji turi ___. (2, pusseserė)', a: 'dvi pusseseres', why: `Feminine 2 → <b>dvi</b>; -ė → <b>-es</b>.` },
      { q: 'Aš matau ___. (6, agurkas)', a: 'šešis agurkus', why: `Masculine 6 → <b>šešis</b>; -as → <b>-us</b>.` },
      { q: 'Mes turime ___. (7, spurga)', a: 'septynias spurgas', why: `Feminine 7 → <b>septynias</b>; -a → <b>-as</b>.` },
      { q: 'Aš matau ___. (3, ežeras)', a: 'tris ežerus', why: `3 → <b>tris</b>; -as → <b>-us</b>.` }
    ]
  });

  ex({
    id: 'g-cls-7', group: G, area: 'agreement', topic: 'adjectives', type: 'fill',
    instr: 'Parašykite žodžius pagal pavyzdį.', gloss: 'Write the adjective in the feminine to go with the second noun.',
    items: [
      { q: 'linksmas brolis → ___ sesuo', a: 'linksma', why: `-as → <b>-a</b>: <i>linksma sesuo</i> (sesuo is feminine).` },
      { q: 'tylus berniukas → ___ mergaitė', a: 'tyli', why: `-us → <b>-i</b>: <i>tyli mergaitė</i>.` },
      { q: 'draugiškas pardavėjas → ___ pardavėja', a: 'draugiška', why: `-as → <b>-a</b>.` },
      { q: 'šviesus sūnus → ___ duktė', a: 'šviesi', why: `-us → <b>-i</b>: <i>šviesi duktė</i>.` },
      { q: 'rimtas studentas → ___ studentė', a: 'rimta', why: `-as → <b>-a</b>.` },
      { q: 'laimingas senelis → ___ senelė', a: 'laiminga', why: `-as → <b>-a</b>.` },
      { q: 'didelis šuo → ___ katė', a: 'didelė', why: `-is → <b>-ė</b>: <i>didelė katė</i>.` }
    ]
  });

  ex({
    id: 'g-cls-8', group: G, area: 'agreement', topic: 'adjectives', type: 'choose', noType: true,
    instr: 'Išbraukite netinkamą formą.', gloss: 'Cross out the wrong form: one or more? masculine or feminine?',
    items: [
      { q: 'Parke sėdi ___ senelės.', a: 'linksmos', opts: ['linksma'], why: `Senelės is feminine plural → <b>linksmos</b>.` },
      { q: 'Mano ___ brolis gyvena Kaune.', a: 'mažas', opts: ['maži'], why: `One brother → masculine singular <b>mažas</b>.` },
      { q: 'Ar šie ___ vaikai yra tavo anūkai?', a: 'tylūs', opts: ['tylus'], why: `Vaikai is masculine plural: -us → <b>-ūs</b>.` },
      { q: 'Ta ___ mergina yra mano pusseserė.', a: 'aukšta', opts: ['aukštos'], why: `One girl → feminine singular <b>aukšta</b>.` },
      { q: 'Mūsų ___ dėstytojai dirba universitete.', a: 'draugiški', opts: ['draugiškas'], why: `Dėstytojai is masculine plural: -as → <b>-i</b>.` },
      { q: 'Mano ___ teta gyvena Palangoje.', a: 'gera', opts: ['geros'], why: `One aunt → feminine singular <b>gera</b>.` },
      { q: 'Kur dirba tavo ___ seserys?', a: 'protingos', opts: ['protinga'], why: `Seserys is feminine plural → <b>protingos</b>.` }
    ]
  });

  /* ---------- Gramatika: verbs ---------- */
  ex({
    id: 'g-cls-9', group: G, area: 'verbs', topic: 'imperative', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą veiksmažodžio formą.', gloss: 'Choose the verb form: asking someone to do something.',
    items: [
      { q: 'Mantai, ___ arbatos!', a: 'gerk', opts: ['gerti', 'geria'], why: `One friend (tu) → <b>gerk</b>: gerti minus -ti, plus -k.` },
      { q: 'Ona ir Rūta, prašom, ___ pyrago!', a: 'ragaukite', opts: ['ragauja', 'ragauti'], why: `Two people (jūs) → <b>ragaukite</b>.` },
      { q: 'Pone Jonai, ___ dar vieną bandelę!', a: 'imkite', opts: ['imk', 'ima'], why: `Polite (jūs) to a man you call <i>pone</i> → <b>imkite</b>.` },
      { q: 'Lina, ___ man sūrio!', a: 'paduok', opts: ['paduoda', 'paduoti'], why: `tu → <b>paduok</b>.` },
      { q: 'Tomai, ___ pieno į kavą!', a: 'įpilk', opts: ['įpila', 'įpilti'], why: `tu → <b>įpilk</b> (pour in).` },
      { q: 'Draugai, ___ į kavinę!', a: 'eikime', opts: ['eina', 'eiti'], why: `"Let's" (mes) → <b>-kime</b>: eikime.` },
      { q: 'Sauliau, ___ košę!', a: 'valgyk', opts: ['valgo', 'valgyti'], why: `tu → <b>valgyk</b>.` }
    ]
  });

  ex({
    id: 'g-cls-10', group: G, area: 'verbs', topic: 'likes', type: 'fill',
    instr: 'Parašykite tinkamą formą.', gloss: 'Write the verb in the present tense. "not" means add ne-.',
    items: [
      { q: 'Ar tu ___ arbatos? (norėti)', a: 'nori', why: `Norėti: noriu, <b>nori</b>, nori, norime, norite, nori.` },
      { q: 'Mes ___ kavinėje prie stoties. (pietauti)', a: 'pietaujame', why: `Pietauti: pietauju, pietauji, pietauja, <b>pietaujame</b>, pietaujate.` },
      { q: 'Mano vaikai labai ___ šokoladą. (mėgti)', a: 'mėgsta', why: `Mėgti: mėgstu, mėgsti, <b>mėgsta</b> (jie), mėgstame, mėgstate.` },
      { q: 'Aš ___ mėsos. (valgyti, not)', a: 'nevalgau', why: `Valgyti: valgau → <b>nevalgau</b>, and then the genitive <i>mėsos</i>.` },
      { q: 'Ką jūs ___ rytą? (gerti)', a: 'geriate', why: `Gerti: geriu, geri, geria, geriame, <b>geriate</b>.` },
      { q: 'Ar jie ___ namie? (pusryčiauti)', a: 'pusryčiauja', why: `Pusryčiauti: jis, ji, jie → <b>pusryčiauja</b>.` },
      { q: 'Jis ___ grietinės. (mėgti, not)', a: 'nemėgsta', why: `<b>nemėgsta</b>, with the genitive <i>grietinės</i>.` },
      { q: 'Mes ___ vandens. (norėti)', a: 'norime', why: `mes → <b>norime</b>; norėti takes the genitive <i>vandens</i>.` }
    ]
  });

  /* ---------- Gramatika: questions and sentence building ---------- */
  ex({
    id: 'g-cls-11', group: G, area: 'pronouns', topic: 'questions', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą klausiamąjį žodį.', gloss: 'Choose the question word. The answer tells you which one.',
    items: [
      { q: '___ tu dirbi? — Aš dirbu banke.', a: 'Kur', opts: ['Kada', 'Kas'], why: `The answer is a place (banke) → <b>Kur?</b>` },
      { q: '___ yra tavo sesuo? — Ji yra iš Kauno.', a: 'Iš kur', opts: ['Kur', 'Kas'], why: `The answer has <i>iš</i> + genitive → <b>Iš kur?</b>` },
      { q: '___ valandą pietaujame? — Pietaujame pirmą valandą.', a: 'Kelintą', opts: ['Kada', 'Kokia'], why: `At what hour → <b>Kelintą valandą?</b>` },
      { q: '___ jūs atostogaujate? — Atostogaujame vasarą.', a: 'Kada', opts: ['Kur', 'Kelintą'], why: `The answer is a time (vasarą) → <b>Kada?</b>` },
      { q: '___ tavo vardas? — Mano vardas Rūta.', a: 'Koks', opts: ['Kokia', 'Kas'], why: `<i>Vardas</i> is masculine → <b>Koks?</b>` },
      { q: '___ yra tavo mama? — Ji yra labai draugiška.', a: 'Kokia', opts: ['Koks', 'Kas'], why: `Asking what someone is like; mama is feminine → <b>Kokia?</b>` },
      { q: '___ dirba kavinėje? — Lina dirba kavinėje.', a: 'Kas', opts: ['Kur', 'Ar'], why: `The answer is a person → <b>Kas?</b>` },
      { q: '___ tu mėgsti žuvį? — Ne, nemėgstu.', a: 'Ar', opts: ['Kas', 'Kada'], why: `A yes / no question starts with <b>Ar</b>.` }
    ]
  });

  ex({
    id: 'g-cls-12', group: G, area: 'sentence', topic: 'svo', type: 'pair',
    instr: 'Sujunkite sakinio dalis.', gloss: 'Match the two halves of each sentence. Two endings are left over.',
    extra: ['arbatą?', 'Palangos.'],
    items: [
      { l: 'Kelintą valandą', r: 'pietaujame?', why: `<b>Kelintą valandą pietaujame?</b> = At what time do we have lunch?`, topic: 'clock' },
      { l: 'Vaikai valgo', r: 'šokoladą.', why: `<b>Valgyti</b> + accusative: <i>šokoladą</i>.`, topic: 'svo' },
      { l: 'Vakare einame į', r: 'teatrą.', why: `<b>Į</b> + accusative: <i>į teatrą</i>.`, topic: 'motion' },
      { l: 'Ar tu nori', r: 'arbatos?', why: `<b>Norėti</b> + genitive: <i>arbatos</i>, not <i>arbatą</i>.`, topic: 'likes' },
      { l: 'Mano senelė gyvena', r: 'Palangoje.', why: `Where someone lives → locative: <i>Palangoje</i>, not <i>Palangos</i>.`, topic: 'locative' },
      { l: 'Sekmadienį važiuoju pas', r: 'tėvus.', why: `<b>Pas</b> + accusative plural: <i>tėvus</i>.`, topic: 'caseforms' },
      { l: 'Man labai patinka', r: 'ši kavinė.', why: `<b>Patinka</b> + nominative: <i>ši kavinė</i>.`, topic: 'likes' }
    ]
  });

  /* ---------- Gramatika: lesson 21 (market) ---------- */
  ex({
    id: 'g-cls-13', group: G, area: 'agreement', topic: 'adjectives', type: 'fill',
    instr: 'Parašykite tinkamą formą.', gloss: 'Make the describing word agree with the noun: masculine or feminine, one or more.',
    items: [
      { q: '___ duona (šviežias)', a: 'šviežia', why: `Duona is feminine: -as → <b>-a</b>.` },
      { q: '___ kriaušė (saldus)', a: 'saldi', why: `Kriaušė is feminine: -us → <b>-i</b>.` },
      { q: '___ žuvis (rūkytas)', a: 'rūkyta', why: `Žuvis is feminine (ji), even with -is: <b>rūkyta</b>.` },
      { q: '___ obuolys (raudonas)', a: 'raudonas', why: `Obuolys is masculine: no change, <b>raudonas</b>.` },
      { q: '___ bananai (geltonas)', a: 'geltoni', why: `Bananai is masculine plural: -as → <b>-i</b>.` },
      { q: '___ braškės (šviežias)', a: 'šviežios', why: `Braškės is feminine plural: -as → <b>-os</b>.` },
      { q: '___ žirniai (žalias)', a: 'žali', why: `Žirniai is masculine plural: -as → <b>-i</b>.` },
      { q: '___ citrina (rūgštus)', a: 'rūgšti', why: `Citrina is feminine: -us → <b>-i</b>.` }
    ]
  });

  ex({
    id: 'g-cls-14', group: G, area: 'cases', topic: 'imperative', type: 'choose', noType: true,
    instr: 'Išbraukite netinkamą formą.', gloss: 'Some (genitive) or the whole thing / one (accusative)? Cross out the wrong form.',
    items: [
      { q: 'Mama, duok man ___! (some bread)', a: 'duonos', opts: ['duoną'], why: `"Some" of something you can divide → genitive: <b>duonos</b>.` },
      { q: 'Turguje aš perku vieną ___.', a: 'moliūgą', opts: ['moliūgo'], why: `One whole thing → accusative: <b>vieną moliūgą</b>.` },
      { q: 'Prašom, duokite man ___. (some honey)', a: 'medaus', opts: ['medų'], why: `"Some" honey → genitive: medus → <b>medaus</b>.` },
      { q: 'Jonas perka vieną ___.', a: 'kopūstą', opts: ['kopūsto'], why: `A precise number → accusative: <b>vieną kopūstą</b>.` },
      { q: 'Pardavėja, duokite dar vieną ___.', a: 'citriną', opts: ['citrinos'], why: `<i>Dar vieną</i> (one more) → accusative: <b>citriną</b>.` },
      { q: 'Ar tu perki ___? (some cheese)', a: 'sūrio', opts: ['sūrį'], why: `"Some" cheese → genitive: <b>sūrio</b>.` },
      { q: 'Mes neperkame ___.', a: 'mėsos', opts: ['mėsą'], why: `After a negative verb → always genitive: <b>neperkame mėsos</b>.` },
      { q: 'Prašom, imk gabaliuką ___.', a: 'pyrago', opts: ['pyragą'], why: `A piece <i>of</i> something → genitive: <b>gabaliuką pyrago</b>.` }
    ]
  });

  ex({
    id: 'g-cls-15', group: G, area: 'verbs', topic: 'verbs', type: 'fill',
    instr: 'Parašykite tinkamą formą.', gloss: 'Write the verb in the present tense.',
    items: [
      { q: 'Mama ___ pyragą. (kepti)', a: 'kepa', why: `Kepti: kepu, kepi, <b>kepa</b> (jis, ji).` },
      { q: 'Aš ___ sriubą. (virti)', a: 'verdu', why: `Virti changes its stem: <b>verdu</b>, verdi, verda.` },
      { q: 'Ką tu ___ turguje? (pirkti)', a: 'perki', why: `Pirkti changes its stem: perku, <b>perki</b>, perka.` },
      { q: 'Pardavėja ___ man maišelį. (duoti)', a: 'duoda', why: `Duoti: duodu, duodi, <b>duoda</b>.` },
      { q: 'Vakare mes ___ bulves. (virti)', a: 'verdame', why: `Virti: mes <b>verdame</b>.` },
      { q: 'Ar jūs ___ obuolius? (pirkti)', a: 'perkate', why: `Pirkti: jūs <b>perkate</b>.` },
      { q: 'Ką jūs ___ šeštadienį? (daryti)', a: 'darote', why: `Daryti: darau, darai, daro, darome, <b>darote</b>.` },
      { q: 'Aš ___ vištieną. (kepti)', a: 'kepu', why: `Kepti: aš <b>kepu</b>.` }
    ]
  });

  /* ---------- Lesson 22: future tense, time markers, at the table ---------- */
  ex({
    id: 'g-fut-1', group: G, area: 'verbs', topic: 'future', type: 'fill',
    instr: 'Parašykite veiksmažodį būsimuoju laiku.', gloss: 'Write the verb in the future tense.',
    items: [
      { q: 'Rytoj aš ___ į universitetą. (eiti)', a: 'eisiu', why: `Eiti: ei- + <b>-s-</b> + -iu → <b>eisiu</b>.` },
      { q: 'Poryt mes ___ pyragą. (kepti)', a: 'kepsime', why: `Kepti: kep- + <b>-s-</b> + -ime → <b>kepsime</b>.` },
      { q: 'Kitą savaitę jie ___ į Palangą. (važiuoti)', a: 'važiuos', why: `Jie: just <b>-s</b>. -uoti verbs keep uo: <b>važiuos</b>.` },
      { q: 'Ką tu ___ rytoj? (daryti)', a: 'darysi', why: `-yti verbs keep the y: dary- + s + i → <b>darysi</b>.` },
      { q: 'Kitą sekmadienį mama ___ sriubą. (virti)', a: 'virs', why: `Ji: <b>virs</b>. The future keeps the infinitive stem vir- (present: verda).` },
      { q: 'Ar jūs rytoj ___ namie? (būti)', a: 'būsite', why: `Būti: būsiu, būsi, bus, būsime, <b>būsite</b>.` },
      { q: 'Kitą mėnesį Lina ___ Vilniuje. (studijuoti)', a: 'studijuos', why: `Ji: <b>studijuos</b>; -uoti verbs keep uo.` },
      { q: 'Užporyt aš ___ duonos ir sūrio. (pirkti)', a: 'pirksiu', why: `Pirkti: pirk- + s + iu → <b>pirksiu</b> (present: perku).` }
    ]
  });

  ex({
    id: 'g-fut-2', group: G, area: 'verbs', topic: 'future', type: 'choose',
    instr: 'Pasirinkite tinkamą formą.', gloss: 'Choose the future form that goes with the person.',
    items: [
      { q: 'Rytoj jis ___ namie.', a: 'bus', opts: ['būs', 'būsi'], typeHint: '(būti)', why: `Jis / jie: <b>bus</b>, with a short u. "Būs" does not exist.` },
      { q: 'Kitą savaitę mes ___ tortą.', a: 'valgysime', opts: ['valgysite', 'valgys'], typeHint: '(valgyti)', why: `Mes → <b>-sime</b>: valgysime. Jūs would be valgysite.` },
      { q: 'Ar tu ___ man pieno?', a: 'duosi', opts: ['duosiu', 'duos'], typeHint: '(duoti)', why: `Tu → <b>-si</b>: duosi. Aš would be duosiu.` },
      { q: 'Vaikai ___ sumuštinius.', a: 'ims', opts: ['imsite', 'imsiu'], typeHint: '(imti)', why: `Vaikai = jie → just <b>-s</b>: ims.` },
      { q: 'Poryt aš ___ kiaušinius.', a: 'virsiu', opts: ['virsi', 'virs'], typeHint: '(virti)', why: `Aš → <b>-siu</b>: virsiu.` },
      { q: 'Jūs ___ į mišką?', a: 'važiuosite', opts: ['važiuosime', 'važiuos'], typeHint: '(važiuoti)', why: `Jūs → <b>-site</b>: važiuosite.` }
    ]
  });

  ex({
    id: 'g-fut-3', group: G, area: 'verbs', topic: 'future', type: 'pair',
    instr: 'Sujunkite asmenį ir veiksmažodį.', gloss: 'Match each person with the future form of eiti. One form is left over.',
    extra: ['eina'],
    items: [
      { l: 'aš', r: 'eisiu', why: `Aš → <b>eisiu</b>.` },
      { l: 'tu', r: 'eisi', why: `Tu → <b>eisi</b>.` },
      { l: 'jie', r: 'eis', why: `Jis, ji, jie, jos → <b>eis</b>. (Eina is the present tense.)` },
      { l: 'mes', r: 'eisime', why: `Mes → <b>eisime</b>.` },
      { l: 'jūs', r: 'eisite', why: `Jūs → <b>eisite</b>.` }
    ]
  });

  ex({
    id: 'z-time-4', group: Z, area: 'time', topic: 'days', type: 'pair',
    instr: 'Sujunkite žodžius.', gloss: 'Match each English time word with the Lithuanian.',
    items: [
      { l: 'tomorrow', r: 'rytoj', why: `<b>Rytoj</b> = tomorrow.` },
      { l: 'the day after tomorrow', r: 'poryt', why: `<b>Poryt</b> = the day after tomorrow.` },
      { l: 'in three days', r: 'užporyt', why: `<b>Užporyt</b> = the day after poryt.` },
      { l: 'next week', r: 'kitą savaitę', why: `<b>Kitą savaitę</b>: kitą + accusative.` },
      { l: 'next month', r: 'kitą mėnesį', why: `<b>Kitą mėnesį</b>: mėnuo → mėnesį (accusative).` },
      { l: 'next Sunday', r: 'kitą sekmadienį', why: `<b>Kitą sekmadienį</b>: kitą + accusative.` }
    ]
  });

  ex({
    id: 'z-phr-4', group: Z, area: 'phrases', topic: 'foodvocab', type: 'pair',
    instr: 'Sujunkite frazę ir atsakymą.', gloss: 'At the table: match each phrase with its reply. One reply is left over.',
    extra: ['Nieko tokio.'],
    items: [
      { l: 'Skanaus!', r: 'Ačiū, ir jums!', why: `<b>Skanaus!</b> = enjoy your meal. You wish it back: <i>Ačiū, ir jums / ir tau!</i>` },
      { l: 'Ar sriuba skani?', r: 'Labai skani!', why: `<i>Sriuba</i> is feminine → <b>skani</b>.` },
      { l: 'Ačiū, buvo labai skanu!', r: 'Į sveikatą!', why: `After thanks for a meal, the host says <b>Į sveikatą!</b>` },
      { l: 'Gal įpilti kavos?', r: 'Taip, įpilk!', why: `<i>Gal įpilti …?</i> = shall I pour …? Yes: <b>įpilk!</b>` },
      { l: 'Imk dar vieną bandelę!', r: 'Ačiū, aš nealkana.', why: `<b>Nealkana</b> = not hungry (a woman speaking).` },
      { l: 'Tavo tortas labai skanus.', r: 'Ačiū, malonu girdėti!', why: `<b>Malonu girdėti</b> = nice to hear (girdėti = to hear).` }
    ]
  });

  ex({
    id: 'g-cls-16', group: G, area: 'cases', topic: 'imperative', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą formą.', gloss: 'Offering with prašom: prašom + some (genitive), or prašom + the infinitive.',
    items: [
      { q: 'Prašom ___! (some cake)', a: 'pyrago', opts: ['pyragą', 'pyragas'], why: `Prašom + <b>ko?</b>: an open amount → genitive <i>pyrago</i>.` },
      { q: 'Prašom ___! (eat)', a: 'valgyti', opts: ['valgo', 'valgau'], why: `Prašom + the <b>infinitive</b>: <i>Prašom valgyti!</i>` },
      { q: 'Prašom ___! (some tea)', a: 'arbatos', opts: ['arbatą', 'arbata'], why: `Prašom + genitive: arbata → <b>arbatos</b>.` },
      { q: 'Prašom ___! (drink)', a: 'gerti', opts: ['geria', 'geriu'], why: `Prašom + infinitive: <b>gerti</b>.` },
      { q: 'Prašom ___! (some honey)', a: 'medaus', opts: ['medų', 'medus'], why: `Prašom + genitive: medus → <b>medaus</b>.` },
      { q: 'Prašom ___! (some cheese)', a: 'sūrio', opts: ['sūrį', 'sūris'], why: `Prašom + genitive: sūris → <b>sūrio</b>.` }
    ]
  });

  const RUTA = 'Mano vardas Rūta. Darbo dieną aš pietauju universiteto valgykloje. Mano brolis Tomas pietauja kavinėje prie banko. Vakare mes vakarieniaujame namie: mama verda sriubą, o tėtis kepa žuvį. Šeštadienį mes važiuosime į mišką, o sekmadienį pietausime pas senelius. Senelės pyragas yra labai skanus.';
  ex({
    id: 'z-food-11', group: Z, area: 'food', topic: 'foodvocab', type: 'tf',
    instr: 'Perskaitykite tekstą. Teisingas ar neteisingas?', gloss: 'Rūta’s week. Read the text. True or false?',
    text: RUTA,
    items: [
      { q: 'Darbo dieną Rūta pietauja kavinėje.', a: false, why: `Rūta eats in the university <b>valgykla</b> (canteen); Tomas eats in the café.` },
      { q: 'Tomas pietauja prie banko.', a: true, why: `<i>Tomas pietauja kavinėje <b>prie banko</b>.</i>` },
      { q: 'Tėtis verda sriubą.', a: false, why: `<b>Mama</b> verda sriubą; tėtis kepa žuvį.` },
      { q: 'Šeštadienį šeima važiuos į mišką.', a: true, why: `<i>Šeštadienį mes <b>važiuosime</b> į mišką</i> (future tense).` },
      { q: 'Senelės pyragas nėra skanus.', a: false, why: `<i>Senelės pyragas yra <b>labai skanus</b>.</i>` }
    ]
  });

  /* ---------- Žodynas: people (reading text, dialogue) ---------- */
  const AGNE = 'Agnė ir jos vyras Darius gyvena Kaune. Darius dirba banke. Jie turi sūnų, jo vardas Matas. Matas dar yra mažas berniukas. Agnė dirba universitete. Agnės močiutė gyvena arti. Sekmadienį visa šeima pietauja pas močiutę.';
  ex({
    id: 'z-cls-1', group: Z, area: 'people', topic: 'family', type: 'choose', ordered: true,
    instr: 'Perskaitykite tekstą ir pasirinkite tinkamą žodį.', gloss: 'Agnė’s family. Choose the missing word (when typing, the English is given).',
    items: [
      { q: 'Agnė ir jos ___ Darius gyvena Kaune.', a: 'vyras', opts: ['sūnus', 'brolis'], typeHint: '(husband)', why: `<b>Vyras</b> = husband: <i>jos vyras Darius</i>.` },
      { q: 'Darius ___ banke.', a: 'dirba', opts: ['valgo', 'geria'], typeHint: '(works)', why: `<b>Dirba</b> banke = works at a bank.` },
      { q: 'Jie turi ___, jo vardas Matas.', a: 'sūnų', opts: ['dukterį', 'vyrą'], typeHint: '(son)', why: `<i>Turėti</i> + accusative: sūnus → <b>sūnų</b>.` },
      { q: 'Matas dar yra ___ berniukas.', a: 'mažas', opts: ['senas', 'aukšta'], typeHint: '(little)', why: `<b>Mažas</b> berniukas = a little boy.` },
      { q: 'Agnė dirba ___.', a: 'universitete', opts: ['universitetas', 'universitetą'], typeHint: '(at the university)', why: `Where → locative: <b>universitete</b> (at the university).` },
      { q: 'Agnės ___ gyvena arti.', a: 'močiutė', opts: ['senelis', 'dėdė'], typeHint: '(grandmother)', why: `<b>Močiutė</b> = grandmother (also <i>senelė</i>).` },
      { q: 'Sekmadienį visa šeima ___ pas močiutę.', a: 'pietauja', opts: ['dirba', 'studijuoja'], typeHint: '(has lunch)', why: `<b>Pietauja</b> = has lunch / dinner.` }
    ]
  });

  ex({
    id: 'z-cls-2', group: Z, area: 'people', topic: 'family', type: 'tf',
    instr: 'Perskaitykite tekstą. Teisingas ar neteisingas?', gloss: 'Read the text. True or false?',
    text: AGNE,
    items: [
      { q: 'Darius dirba universitete.', a: false, why: `<i>Darius dirba <b>banke</b></i>; Agnė works at the university.` },
      { q: 'Agnė ir Darius turi dukterį.', a: false, why: `They have a <b>son</b>: <i>Jie turi sūnų</i>.` },
      { q: 'Matas yra Agnės sūnus.', a: true, why: `<i>Jie turi sūnų, jo vardas Matas.</i>` },
      { q: 'Močiutė gyvena toli.', a: false, why: `<i>Močiutė gyvena <b>arti</b></i> (near), not toli (far).` },
      { q: 'Sekmadienį šeima pietauja pas močiutę.', a: true, why: `<i>Sekmadienį visa šeima pietauja pas močiutę.</i>` }
    ]
  });

  ex({
    id: 'z-cls-3', group: Z, area: 'people', topic: 'family', type: 'choose', ordered: true,
    instr: 'Perskaitykite pokalbį ir pasirinkite tinkamą žodį.', gloss: 'Rūta and Gintaras look at a family photo. Choose the missing word (when typing, the English is given).',
    items: [
      { q: 'Rūta: Gintarai, kas yra šis vyras? — Gintaras: Čia mano ___.', a: 'tėtis', opts: ['mama', 'sesuo'], typeHint: '(dad)', why: `A man in the photo → <b>tėtis</b> (dad).` },
      { q: 'Rūta: Koks yra tavo tėčio ___? — Gintaras: Algis.', a: 'vardas', opts: ['šeima', 'namas'], typeHint: '(name)', why: `<i>Koks yra … <b>vardas</b>?</i> = What is … name?` },
      { q: 'Rūta: O kas yra ši jauna mergina? — Gintaras: Čia mano ___ Ieva.', a: 'sesuo', opts: ['brolis', 'senelis'], typeHint: '(sister)', why: `A young woman in his family → <b>sesuo</b> (sister).` },
      { q: 'Rūta: Ar Ieva dirba? — Gintaras: Ne, ji yra ___.', a: 'studentė', opts: ['studentas', 'dėstytojas'], typeHint: '(a student)', why: `She does not work: she is a <b>studentė</b> (a woman student).` },
      { q: 'Rūta: O kas yra ši sena moteris? — Gintaras: Čia mano ___.', a: 'močiutė', opts: ['pusseserė', 'anūkė'], typeHint: '(grandmother)', why: `An old woman → <b>močiutė</b> (grandmother).` },
      { q: 'Rūta: O šis berniukas? — Gintaras: Čia aš. Čia aš dar labai ___.', a: 'mažas', opts: ['maža', 'senas'], typeHint: '(little)', why: `<b>Mažas</b> = little: <i>čia aš dar labai mažas</i>.` }
    ]
  });

  /* ---------- Žodynas: describing words and food ---------- */
  ex({
    id: 'z-cls-4', group: Z, area: 'adjectives', topic: 'foodvocab', type: 'pair',
    instr: 'Sujunkite žodžius.', gloss: 'Match each describing word with the noun it fits: the meaning and the ending must both fit.',
    items: [
      { l: 'virti', r: 'kiaušiniai', why: `<b>Virti kiaušiniai</b> = boiled eggs (masculine plural, -i).` },
      { l: 'kepta', r: 'vištiena', why: `<b>Kepta vištiena</b> = roast chicken (feminine, -a).` },
      { l: 'sotus', r: 'vaikas', why: `<b>Sotus vaikas</b> = a full child (not hungry), masculine like <i>vaikas</i>.` },
      { l: 'alkana', r: 'mergaitė', why: `<b>Alkana mergaitė</b> = a hungry girl (feminine, -a).` },
      { l: 'didelės', r: 'bandelės', why: `<b>Didelės bandelės</b> = big buns (feminine plural, -ės).` }
    ]
  });

  ex({
    id: 'z-cls-5', group: Z, area: 'adjectives', topic: 'adjectives', type: 'fill',
    instr: 'Įrašykite tinkamą žodį.', gloss: 'Not this, but the opposite: write the opposite word in the same form.',
    items: [
      { q: 'Mūsų kavinė ne tamsi, o ___.', a: 'šviesi', why: `tamsi (dark) ↔ <b>šviesi</b> (light): šviesus → feminine šviesi, like <i>kavinė</i>.` },
      { q: 'Vaikas ne alkanas, o ___.', a: 'sotus', why: `alkanas (hungry) ↔ <b>sotus</b> (full).` },
      { q: 'Mūsų butas ne didelis, o ___.', a: 'mažas', why: `didelis ↔ <b>mažas</b>.` },
      { q: 'Senelė ne liūdna, o ___.', a: 'linksma', why: `liūdna ↔ <b>linksma</b>, feminine like <i>senelė</i>.` },
      { q: 'Šie kiaušiniai ne kepti, o ___.', a: 'virti', why: `kepti (fried) ↔ <b>virti</b> (boiled): virtas → masculine plural virti, like <i>kiaušiniai</i>.`, topic: 'foodvocab' },
      { q: 'Mano brolis ne senas, o ___.', a: 'jaunas', why: `senas ↔ <b>jaunas</b>.` },
      { q: 'Kavinė ne triukšminga, o ___.', a: 'tyli', why: `triukšminga (noisy) ↔ <b>tyli</b> (quiet): tylus → feminine tyli.` }
    ]
  });

  /* ---------- Žodynas: numbers (the hour) ---------- */
  ex({
    id: 'z-cls-6', group: Z, area: 'numbers', topic: 'clock', type: 'fill',
    instr: 'Parašykite, kelintą valandą susitinkame.', gloss: 'Write the time in words. Either the 12-hour or the 24-hour form is fine.',
    items: [
      { q: 'Susitinkame ___ valandą. (7.00)', a: 'septintą', why: `"At" an hour → accusative: <b>septintą</b> valandą.` },
      { q: 'Susitinkame ___ valandą. (16.00)', a: ['ketvirtą', 'šešioliktą'], why: `16.00 = <b>ketvirtą</b> (po pietų) or <b>šešioliktą</b>.` },
      { q: 'Susitinkame ___ valandą. (22.00)', a: ['dešimtą', 'dvidešimt antrą'], why: `22.00 = <b>dešimtą</b> or <b>dvidešimt antrą</b>.` },
      { q: 'Susitinkame ___. (10.30)', a: 'pusę vienuoliktos', why: `Half past = <b>pusę</b> + the <i>next</i> hour in the genitive: <i>pusę vienuoliktos</i>.` },
      { q: 'Susitinkame ___. (6.30)', a: 'pusę septintos', why: `6.30 → half of the seventh hour: <b>pusę septintos</b>.` },
      { q: 'Susitinkame ___. (16.30)', a: ['pusę penktos', 'pusę septynioliktos'], why: `16.30 → <b>pusę penktos</b> or <b>pusę septynioliktos</b>.` }
    ]
  });

  ex({
    id: 'z-cls-7', group: Z, area: 'numbers', topic: 'clock', type: 'mcq',
    instr: 'Sugrupuokite laiką.', gloss: 'Before noon (prieš pietus) or after noon (po pietų)?',
    choices: ['prieš pietus', 'po pietų'],
    items: [
      { q: '6.30', a: 'prieš pietus', why: `Before 12.00 → <b>prieš pietus</b> (a.m.).` },
      { q: '13.00', a: 'po pietų', why: `After 12.00 → <b>po pietų</b> (p.m.).` },
      { q: '10.00', a: 'prieš pietus', why: `Before noon → <b>prieš pietus</b>.` },
      { q: '16.30', a: 'po pietų', why: `After noon → <b>po pietų</b>.` },
      { q: '11.30', a: 'prieš pietus', why: `Still before noon → <b>prieš pietus</b>.` },
      { q: '15.00', a: 'po pietų', why: `After noon → <b>po pietų</b>.` }
    ]
  });
})();
