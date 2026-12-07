/* Workbook-style exercises: Gramatika (grammar).
   Freshly written; only grammar from the revision cards in topics.js. See qlib.js for the item fields. */
(function () {
  const { ex } = window.LT;
  const G = 'gramatika';

  /* ---------- verbs ---------- */
  ex({
    id: 'g-vrb-1', group: G, area: 'verbs', topic: 'verbs', type: 'fill',
    instr: 'Parašykite tinkamą veiksmažodžio formą.', gloss: 'Write the right present-tense form of the verb.',
    items: [
      { q: 'Mes ___ universitete. (studijuoti)', a: 'studijuojame', why: `-uoti verbs: studijuoju, studijuoji, studijuoja, <b>studijuojame</b>, studijuojate.` },
      { q: 'Ar tu ___ kavą? (gerti)', a: 'geri', why: `Gerti: geriu, <b>geri</b>, geria, geriame, geriate.` },
      { q: 'Jie ___ prie banko. (stovėti)', a: 'stovi', why: `Stovėti: stoviu, stovi, <b>stovi</b> (jis/jie), stovime, stovite. He/she and they are the same.` },
      { q: 'Aš ___ lietuviškai. (suprasti)', a: 'suprantu', why: `Suprasti: <b>suprantu</b>, supranti, supranta…` },
      { q: 'Jūs ___ banke. (dirbti)', a: 'dirbate', why: `Dirbti: dirbu, dirbi, dirba, dirbame, <b>dirbate</b>.` },
      { q: 'Aš ___ sumuštinį. (valgyti)', a: 'valgau', why: `Valgyti: <b>valgau</b>, valgai, valgo, valgome, valgote. (Not valgiu.)` },
      { q: 'Ką tu ___? (daryti)', a: 'darai', why: `Daryti: darau, <b>darai</b>, daro, darome, darote.` }
    ]
  });

  ex({
    id: 'g-vrb-2', group: G, area: 'verbs', topic: 'buti', type: 'choose',
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose the right form of būti / nebūti.',
    items: [
      { q: 'Aš ___ iš Lietuvos.', a: 'esu', opts: ['yra', 'esi'], typeAlts: ['nesu'], why: `aš → <b>esu</b>.` },
      { q: 'Mes ___ studentai.', a: 'esame', opts: ['esate', 'yra'], typeAlts: ['nesame'], why: `mes → <b>esame</b>; jūs → esate.` },
      { q: 'Jos ___ seserys.', a: 'yra', opts: ['esate', 'esi'], typeAlts: ['nėra'], why: `jis, ji, jie and jos all take <b>yra</b>.` },
      { q: 'Tu ___ vokietis.', a: 'nesi', opts: ['nėra', 'nesu'], typeAlts: ['esi'], why: `Negative of esi → <b>nesi</b>.` },
      { q: 'Tomas ___ namie.', a: 'nėra', opts: ['nesi', 'nesame'], typeAlts: ['yra'], why: `He/she/they: the negative of yra is <b>nėra</b>.` },
      { q: 'Ar jūs ___ dėstytoja?', a: 'esate', opts: ['esame', 'esi'], typeAlts: ['nesate'], why: `Polite jūs (to one person) still takes <b>esate</b>.` }
    ]
  });

  ex({
    id: 'g-vrb-3', group: G, area: 'verbs', topic: 'buti', type: 'fill',
    instr: 'Atsakykite neigiamai.', gloss: 'Answer "no": write the negative verb.',
    items: [
      { q: '— Ar tu dirbi? — Ne, aš ___.', a: 'nedirbu', why: `Add <b>ne-</b> to the verb: dirbu → <b>nedirbu</b>.` },
      { q: '— Ar jis kalba rusiškai? — Ne, jis ___ rusiškai.', a: 'nekalba', why: `kalba → <b>nekalba</b>. Ne- is written together with the verb.` },
      { q: '— Ar jūs esate lietuviai? — Ne, mes ___ lietuviai.', a: 'nesame', why: `Answering for "we": esame → <b>nesame</b>.` },
      { q: '— Ar Lina yra namie? — Ne, ji ___ namie.', a: 'nėra', why: `The negative of yra is <b>nėra</b>, not "neyra".` },
      { q: '— Ar tu supranti? — Ne, aš ___.', a: 'nesuprantu', why: `suprantu → <b>nesuprantu</b>.`, topic: 'verbs' },
      { q: '— Ar jie sportuoja? — Ne, jie ___.', a: 'nesportuoja', why: `sportuoja → <b>nesportuoja</b>.`, topic: 'verbs' }
    ]
  });

  ex({
    id: 'g-vrb-4', group: G, area: 'verbs', topic: 'imperative', type: 'fill',
    instr: 'Parašykite liepiamąją nuosaką.', gloss: 'Write the imperative (command) form.',
    items: [
      { q: 'Rasa, ___ arbatos! (įpilti — tu)', a: 'įpilk', why: `Drop <b>-ti</b>, add <b>-k</b> for tu: įpil-ti → <b>įpilk</b>.` },
      { q: 'Vaikai, ___ košę! (valgyti — jūs)', a: 'valgykite', why: `For jūs add <b>-kite</b>: valgy-ti → <b>valgykite</b>.` },
      { q: 'Draugai, ___ į kavinę! (eiti — mes, "let\'s")', a: 'eikime', why: `"Let's" is the mes form, <b>-kime</b>: <b>eikime</b>.` },
      { q: 'Mantai, ___ tortą! (ragauti — tu)', a: 'ragauk', why: `ragau-ti → <b>ragauk</b>.` },
      { q: 'Ponia Ona, ___ duonos! (imti — jūs, polite)', a: 'imkite', why: `Polite jūs → <b>imkite</b>.` },
      { q: 'Jonai, ___ man sūrį. (paduoti — tu)', a: 'paduok', why: `paduo-ti → <b>paduok</b>.` },
      { q: 'Studentai, ___ lietuviškai! (kalbėti — jūs)', a: 'kalbėkite', why: `The same pattern: kalbė-ti → <b>kalbėkite</b>.` }
    ]
  });

  ex({
    id: 'g-vrb-5', group: G, area: 'verbs', topic: 'seewatch', type: 'fill',
    instr: 'Parašykite tinkamą formą.', gloss: 'Write the right form of matyti (to see) or žiūrėti (to watch, look).',
    items: [
      { q: 'Aš ___ filmą. (žiūrėti)', a: 'žiūriu', why: `Žiūrėti: <b>žiūriu</b>, žiūri, žiūri, žiūrime, žiūrite (like turėti: turiu).` },
      { q: 'Ar tu ___ mano seserį? (matyti)', a: 'matai', why: `Matyti: matau, <b>matai</b>, mato, matome, matote (like žinoti: žinai).` },
      { q: 'Mes ___ televizorių. (žiūrėti)', a: 'žiūrime', why: `Žiūrėti: žiūriu, žiūri, žiūri, <b>žiūrime</b>, žiūrite.` },
      { q: 'Jie ___ jūrą. (matyti)', a: 'mato', why: `Matyti: matau, matai, <b>mato</b> (jis/jie), matome, matote. He/she and they are the same.` },
      { q: 'Jūs ___ į nuotrauką. (žiūrėti)', a: 'žiūrite', why: `Žiūrėti: … žiūrime, <b>žiūrite</b>. Looking at a thing → <i>žiūrėti į</i> + accusative.` },
      { q: 'Rasa, ___! Čia mano šeima. (žiūrėti — tu)', a: 'žiūrėk', why: `Imperative for tu: drop <b>-ti</b>, add <b>-k</b>: žiūrė-ti → <b>žiūrėk</b>.` },
      { q: 'Aš nematau ___. (katė)', a: 'katės', area: 'cases', why: `A negative verb takes the genitive: -ė → <b>-ės</b>: <i>nematau katės</i>.` }
    ]
  });

  /* ---------- cases ---------- */
  ex({
    id: 'g-cas-1', group: G, area: 'cases', topic: 'locative', type: 'fill',
    instr: 'Parašykite tinkamą formą.', gloss: 'Write the noun in the right case: where (kur?), where to (į / pas + ką?) or next to (prie + ko?).',
    items: [
      { q: 'Aš gyvenu ___. (Panevėžys)', a: 'Panevėžyje', why: `Static location → locative, no preposition: -ys → <b>-yje</b>.` },
      { q: 'Rytoj aš važiuoju į ___. (Kaunas)', a: 'Kauną', why: `Direction: <b>į</b> + accusative, -as → <b>-ą</b>.`, topic: 'accusative' },
      { q: 'Mes esame ___. (muziejus)', a: 'muziejuje', why: `Location: -us → <b>-uje</b>.` },
      { q: 'Jie eina į ___. (kavinė)', a: 'kavinę', why: `<b>Į</b> + accusative: -ė → <b>-ę</b>.`, topic: 'accusative' },
      { q: 'Ji dirba ___. (viešbutis)', a: 'viešbutyje', why: `Location: -is → <b>-yje</b>.` },
      { q: 'Einu pas ___. (draugas)', a: 'draugą', why: `A person → <b>pas</b> + accusative: <b>draugą</b>.`, topic: 'motion' },
      { q: 'Susitinkame prie ___. (pilis)', a: 'pilies', why: `<b>Prie</b> takes the genitive; feminine -is → <b>-ies</b>.`, topic: 'genitive' }
    ]
  });

  ex({
    id: 'g-cas-2', group: G, area: 'cases', topic: 'motion', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose į (places), pas (people) or namo (home).',
    items: [
      { q: 'Aš einu ___ teatrą.', a: 'į', opts: ['pas'], why: `A place → <b>į</b> + accusative.` },
      { q: 'Mes važiuojame ___ senelę.', a: 'pas', opts: ['į'], why: `A person → <b>pas</b> + accusative.` },
      { q: 'Ji eina ___ gydytoją.', a: 'pas', opts: ['į'], why: `The doctor is a person → <b>pas</b>.` },
      { q: 'Jie važiuoja ___ Palangą.', a: 'į', opts: ['pas'], why: `A town → <b>į</b>.` },
      { q: 'Tu eini ___ brolį.', a: 'pas', opts: ['į'], why: `Your brother is a person → <b>pas brolį</b>.` },
      { q: 'Vakare aš einu ___. (home)', a: 'namo', opts: ['į namą', 'pas namą'], why: `Going home = <b>namo</b>, with no preposition. <i>Į namą</i> means into a building.` }
    ]
  });

  ex({
    id: 'g-cas-3', group: G, area: 'cases', topic: 'svo', type: 'fill',
    instr: 'Atsakykite neigiamai.', gloss: 'Answer "no". After a negative verb the object goes into the genitive.',
    items: [
      { q: '— Ar turi katę? — Ne, neturiu ___.', a: 'katės', why: `Negative → genitive: -ė → <b>-ės</b>.` },
      { q: '— Ar geri pieną? — Ne, negeriu ___.', a: 'pieno', why: `Negative → genitive: -as → <b>-o</b>.`, topic: 'likes' },
      { q: '— Ar valgai žuvį? — Ne, nevalgau ___.', a: 'žuvies', why: `Feminine -is → genitive <b>-ies</b>: žuvis → <b>žuvies</b>.`, topic: 'likes' },
      { q: '— Ar žiūri televizorių? — Ne, nežiūriu ___.', a: 'televizoriaus', why: `-us → genitive <b>-aus</b>: televizorius → <b>televizoriaus</b>.` },
      { q: '— Ar mėgsti sūrį? — Ne, nemėgstu ___.', a: 'sūrio', why: `-is → genitive <b>-io</b>: sūris → <b>sūrio</b>.`, topic: 'likes' },
      { q: '— Ar žinai adresą? — Ne, nežinau ___.', a: 'adreso', why: `Negative → genitive: adresas → <b>adreso</b>.` }
    ]
  });

  ex({
    id: 'g-cas-4', group: G, area: 'cases', topic: 'vocative', type: 'fill',
    instr: 'Pasisveikinkite. Parašykite šauksmininką.', gloss: 'Greet the person: write the name in the vocative.',
    items: [
      { q: 'Labas, ___! (Tomas)', a: 'Tomai', why: `-as → <b>-ai</b>: Tomas → <b>Tomai</b>.` },
      { q: 'Laba diena, ___ Jonai! (ponas)', a: 'pone', why: `Names in -as take -ai (Tomai), but ordinary nouns in -as take <b>-e</b>: ponas → <b>pone</b>.` },
      { q: 'Ačiū, ___! (Rūta)', a: 'Rūta', why: `-a stays <b>-a</b>: Rūta → <b>Rūta</b>.` },
      { q: 'Labas, ___! (Aistė)', a: 'Aiste', why: `-ė → <b>-e</b>: Aistė → <b>Aiste</b>.` },
      { q: 'Iki, ___! (Paulius)', a: 'Pauliau', why: `-us → <b>-au</b>: Paulius → <b>Pauliau</b>.` },
      { q: 'Labas vakaras, ___! (Vytis)', a: 'Vyti', why: `-is → <b>-i</b>: Vytis → <b>Vyti</b>.` }
    ]
  });

  ex({
    id: 'g-cas-5', group: G, area: 'cases', topic: 'days', type: 'fill',
    instr: 'Kada? Parašykite tinkamą formą.', gloss: 'When? Write the time word in the right case.',
    items: [
      { q: '___ aš sportuoju. (trečiadienis — on Wednesday)', a: 'Trečiadienį', why: `"On" a day = accusative: -is → <b>-į</b>.` },
      { q: '___ mes važiuojame į Palangą. (vasara — in summer)', a: 'Vasarą', why: `Seasons take the accusative: vasara → <b>vasarą</b>. (Vasarį would mean "in February".)` },
      { q: 'Susitinkame ___ valandą. (septinta — at seven)', a: 'septintą', why: `"At" an hour = accusative: septinta → <b>septintą</b> valandą.`, topic: 'clock' },
      { q: '___ aš geriu kavą. (rytas — in the morning)', a: 'Rytą', why: `"In the morning" = <b>rytą</b> (accusative).` },
      { q: '___ aš nedirbu. (sekmadienis — on Sunday)', a: 'Sekmadienį', why: `sekmadienis → <b>sekmadienį</b>.` },
      { q: '___ mes vakarieniaujame namie. (vakaras — in the evening)', a: 'Vakare', why: `"In the evening" is different: the locative <b>vakare</b>.` },
      { q: '___ jie važiuoja į Vilnių. (ruduo — in autumn)', a: 'Rudenį', why: `ruduo → <b>rudenį</b>.` }
    ]
  });

  ex({
    id: 'g-cas-6', group: G, area: 'cases', topic: 'imperative', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą formą.', gloss: 'Some (genitive) or one whole thing (accusative)?',
    items: [
      { q: 'Andriau, paduok ___! (some bread)', a: 'duonos', opts: ['duoną'], why: `An indefinite amount of something you can divide → genitive: <b>duonos</b>.` },
      { q: 'Imk vieną ___.', a: 'bandelę', opts: ['bandelės'], noType: true, why: `A precise number ("vieną") → accusative: <b>bandelę</b>.` },
      { q: 'Įpilk man ___, prašom. (some milk)', a: 'pieno', opts: ['pieną'], why: `"Some" milk → genitive: <b>pieno</b>.` },
      { q: 'Ragauk ___! (some cheese)', a: 'sūrio', opts: ['sūrį'], why: `"Some" cheese → genitive: <b>sūrio</b>.` },
      { q: 'Paduok man ___. (the book)', a: 'knygą', opts: ['knygos'], why: `A book cannot be divided, so no "some" genitive: accusative <b>knygą</b>.` }
    ]
  });

  ex({
    id: 'g-cas-7', group: G, area: 'cases', topic: 'motion', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose the right word: look at the case of the next word, and whether it is a person or a place.',
    items: [
      { q: 'Aš esu ___ Lietuvos.', a: 'iš', opts: ['į', 'pas'], topic: 'genitive', why: `<b>Iš</b> (from) + genitive: <i>iš Lietuvos</i>.` },
      { q: 'Rytoj aš einu ___ gydytoją.', a: 'pas', opts: ['į', 'prie'], why: `Going to a <b>person</b> → <b>pas</b> + accusative: <i>pas gydytoją</i>. <i>Į</i> is for places.` },
      { q: 'Šeštadienį mes važiuojame ___ Palangą.', a: 'į', opts: ['pas', 'iš'], why: `Going to a <b>place</b> → <b>į</b> + accusative: <i>į Palangą</i>.` },
      { q: 'Bankas yra ___ universiteto.', a: 'prie', opts: ['į', 'pas'], topic: 'genitive', why: `<b>Prie</b> (at, next to) + genitive: <i>prie universiteto</i>.` },
      { q: 'Aš geriu kavą ___ pieno.', a: 'be', opts: ['po', 'į'], topic: 'genitive', why: `<b>Be</b> (without) + genitive: <i>be pieno</i>.` },
      { q: 'Aš dirbu ___ pietų.', a: 'po', opts: ['prieš', 'į'], topic: 'clock', why: `<b>Po</b> (after) + genitive: <i>po pietų</i> = after lunch, p.m.` },
      { q: 'Mes susitinkame devintą valandą ___ pietus.', a: 'prieš', opts: ['po', 'be'], topic: 'clock', why: `<b>Prieš</b> (before) + accusative: <i>prieš pietus</i> = a.m. Compare <i>po pietų</i>, with the genitive.` },
      { q: 'Vakare aš einu ___.', a: 'namo', opts: ['į', 'pas'], why: `Going home is <b>namo</b>, with no preposition (not <i>į namą</i>).` }
    ]
  });

  /* Cases with singular and plural nouns. Plural forms only as taught: kas?, ką? (-us, -es) and kur? (-uose, -iuose, -ėse). */
  ex({
    id: 'g-cas-8', group: G, area: 'cases', topic: 'caseforms', type: 'fill',
    instr: 'Parašykite tinkamą formą. Kur?', gloss: 'Where? Write the place in the locative. Watch out: some are plural.',
    items: [
      { q: 'Aš gyvenu ___. (Kaunas)', a: 'Kaune', why: `One place, -as → <b>-e</b>: <i>Kaune</i>.`, topic: 'locative' },
      { q: 'Mano tėvai gyvena ___. (Trakai)', a: 'Trakuose', why: `Trakai is plural: -ai → <b>-uose</b>: <i>Trakuose</i>.` },
      { q: 'Mes dirbame ___. (Šiauliai)', a: 'Šiauliuose', why: `Šiauliai is plural: -iai → <b>-iuose</b>: <i>Šiauliuose</i>.` },
      { q: 'Jie gyvena ___. (Fabijoniškės)', a: 'Fabijoniškėse', why: `Plural -ės → <b>-ėse</b>: <i>Fabijoniškėse</i>.` },
      { q: 'Mes dažnai valgome ___. (restoranai)', a: 'restoranuose', why: `More than one restaurant: -ai → <b>-uose</b>.` },
      { q: 'Ji dirba ___. (kavinė)', a: 'kavinėje', why: `One café, -ė → <b>-ėje</b>. In the plural it would be <i>kavinėse</i>.`, topic: 'locative' },
      { q: 'Mano senelė gyvena ___. (Palanga)', a: 'Palangoje', why: `One place, -a → <b>-oje</b>: <i>Palangoje</i>.`, topic: 'locative' }
    ]
  });

  ex({
    id: 'g-cas-9', group: G, area: 'cases', topic: 'caseforms', type: 'fill',
    instr: 'Parašykite tinkamą formą.', gloss: 'Where to (į / pas + ką?) or where (kur?)? One or more?',
    items: [
      { q: 'Šeštadienį mes važiuojame į ___. (Trakai)', a: 'Trakus', why: `<b>Į</b> + accusative; Trakai is plural: -ai → <b>-us</b>.` },
      { q: 'Vakare aš einu pas ___. (draugai)', a: 'draugus', why: `<b>Pas</b> + accusative plural: draugai → <b>draugus</b>.` },
      { q: 'Sekmadienį mes važiuojame pas ___. (tėvai)', a: 'tėvus', why: `Parents are people → <b>pas</b> + accusative plural: <b>tėvus</b>.` },
      { q: 'Rytoj aš važiuoju į ___. (Fabijoniškės)', a: 'Fabijoniškes', why: `<b>Į</b> + accusative plural: -ės → <b>-es</b>.` },
      { q: 'Ar tu gyveni ___? (Trakai)', a: 'Trakuose', why: `Living somewhere is location, not direction → locative plural: <b>Trakuose</b>.` },
      { q: 'Mes einame į ___. (kavinė)', a: 'kavinę', why: `One café → accusative singular: -ė → <b>-ę</b>.`, topic: 'accusative' },
      { q: 'Rytoj aš važiuoju pas ___. (brolis)', a: 'brolį', why: `One brother → <b>pas</b> + accusative singular: -is → <b>-į</b>.`, topic: 'motion' }
    ]
  });

  ex({
    id: 'g-cas-10', group: G, area: 'cases', topic: 'caseforms', type: 'fill',
    instr: 'Parašykite formą, kuri atsako į klausimą.', gloss: 'Write the form that answers the question word.',
    items: [
      { q: 'draugas → Ką?', a: 'draugą', why: `Accusative singular: -as → <b>-ą</b>.` },
      { q: 'draugai → Ką?', a: 'draugus', why: `Accusative plural: -ai → <b>-us</b>.` },
      { q: 'kavinė → Kur?', a: 'kavinėje', why: `Locative singular: -ė → <b>-ėje</b>.` },
      { q: 'kavinės → Kur?', a: 'kavinėse', why: `Locative plural: -ės → <b>-ėse</b>.` },
      { q: 'Vilnius → Ko?', a: 'Vilniaus', why: `Genitive: -us → <b>-aus</b> (iš Vilniaus).`, topic: 'genitive' },
      { q: 'sesuo → Ką?', a: 'seserį', why: `Irregular: sesuo → accusative <b>seserį</b>.`, topic: 'accusative' },
      { q: 'Fabijoniškės → Ką?', a: 'Fabijoniškes', why: `Accusative plural: -ės → <b>-es</b> (į Fabijoniškes).` },
      { q: 'mergaitė → Kas? (plural)', a: 'mergaitės', why: `Nominative plural: -ė → <b>-ės</b>.`, topic: 'plural' }
    ]
  });

  /* ---------- agreement and plurals ---------- */
  ex({
    id: 'g-agr-1', group: G, area: 'agreement', topic: 'adjectives', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą būdvardžio formą.', gloss: 'Choose the adjective form that agrees with the noun.',
    items: [
      { q: 'Šis filmas yra ___.', a: 'įdomus', opts: ['įdomi', 'įdomūs'], why: `Filmas is masculine singular → <b>įdomus</b>.` },
      { q: 'Šie vaikai yra ___.', a: 'linksmi', opts: ['linksmas', 'linksmos'], why: `Masculine plural: -as → <b>-i</b>: linksmi.` },
      { q: 'Ta moteris yra ___.', a: 'aukšta', opts: ['aukštas', 'aukštos'], why: `Moteris is feminine singular → <b>aukšta</b>.` },
      { q: 'Mūsų dėstytojai yra ___.', a: 'malonūs', opts: ['malonus', 'malonios'], why: `Masculine plural: -us → <b>-ūs</b>: malonūs.` },
      { q: 'Tos mergaitės yra ___.', a: 'protingos', opts: ['protingi', 'protinga'], why: `Feminine plural: -a → <b>-os</b>: protingos.` },
      { q: 'Mano brolis yra ___.', a: 'didelis', opts: ['didelė', 'dideli'], why: `Brolis is masculine singular → <b>didelis</b> (feminine didelė).` }
    ]
  });

  ex({
    id: 'g-agr-2', group: G, area: 'agreement', topic: 'plural', type: 'fill',
    instr: 'Parašykite daugiskaitą.', gloss: 'Write the noun in the plural.',
    items: [
      { q: 'Čia yra trys ___. (studentas)', a: 'studentai', why: `-as → <b>-ai</b>. After 2–9 the noun is plural.` },
      { q: 'Čia yra dvi ___. (katė)', a: 'katės', why: `-ė → <b>-ės</b>.` },
      { q: 'Mano ___ gyvena Kaune. (brolis)', a: 'broliai', why: `-is → <b>-iai</b>.` },
      { q: 'Šios ___ yra lietuvės. (moteris)', a: 'moterys', why: `Feminine -is → <b>-ys</b>.` },
      { q: 'Mūsų ___ yra dideli. (sūnus)', a: 'sūnūs', why: `-us → <b>-ūs</b>.` },
      { q: 'Tie ___ yra tylūs. (mokinys)', a: 'mokiniai', why: `-ys → <b>-iai</b>.` },
      { q: 'Mano ___ yra mažos. (duktė)', a: 'dukterys', why: `Exception: duktė → <b>dukterys</b> (like seserys).` }
    ]
  });

  ex({
    id: 'g-agr-3', group: G, area: 'agreement', topic: 'plural', type: 'fill',
    instr: 'Parašykite skaitvardžius žodžiais.', gloss: 'Write the number in words, in the form that matches the gender of the noun.',
    items: [
      { q: 'Čia yra ___ (2) kavinės.', a: 'dvi', why: `Kavinė is feminine → <b>dvi</b> (masculine: du).` },
      { q: 'Ten stovi ___ (4) studentai.', a: 'keturi', why: `Studentai is masculine → <b>keturi</b> (feminine: keturios).` },
      { q: 'Čia yra ___ (5) mergaitės.', a: 'penkios', why: `Mergaitė is feminine → <b>penkios</b> (masculine: penki).` },
      { q: 'Parke yra ___ (6) berniukai.', a: 'šeši', why: `Berniukas is masculine → <b>šeši</b> (feminine: šešios).` },
      { q: 'Ten sėdi ___ (8) moterys.', a: 'aštuonios', why: `Moteris is feminine → <b>aštuonios</b> (masculine: aštuoni).` },
      { q: 'Šeimoje yra ___ (7) seserys.', a: 'septynios', why: `Sesuo is feminine → <b>septynios</b> (masculine: septyni).` }
    ]
  });

  ex({
    id: 'g-agr-4', group: G, area: 'agreement', topic: 'adjectives', type: 'fill',
    instr: 'Parašykite aukštesniojo arba aukščiausiojo laipsnio formą.', gloss: 'Write the comparative (-esnis / -esnė) or superlative (-iausias / -iausia).',
    items: [
      { q: 'Tomas yra ___ už Joną. (aukštas — taller)', a: 'aukštesnis', why: `aukšt-as + <b>-esnis</b> → aukštesnis. Then <i>už</i> + accusative (Joną).` },
      { q: 'Rūta yra ___ už Liną. (jauna — younger)', a: 'jaunesnė', why: `Rūta is a woman → feminine <b>-esnė</b>: jaunesnė.` },
      { q: 'Kaunas yra ___ už Vilnių. (mažas — smaller)', a: 'mažesnis', why: `maž-as + <b>-esnis</b> → mažesnis (Kaunas is masculine).` },
      { q: 'Antanas yra ___ už Tomą. (linksmas — more cheerful)', a: 'linksmesnis', why: `linksm-as + <b>-esnis</b> → linksmesnis.` },
      { q: 'Lina yra ___ šeimoje. (jauna — the youngest)', a: 'jauniausia', why: `Superlative, feminine: jaun- + <b>-iausia</b> → jauniausia.` },
      { q: 'Petras yra ___ brolis. (the oldest)', a: 'vyriausias', why: `For age: vyresnis (older), <b>vyriausias</b> (oldest).` }
    ]
  });

  /* ---------- pronouns and questions ---------- */
  ex({
    id: 'g-pro-1', group: G, area: 'pronouns', topic: 'possessives', type: 'choose',
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose the right possessive (whose?).',
    items: [
      { q: 'Čia yra Jonas. ___ sesuo gyvena Vilniuje.', a: 'Jo', opts: ['Jos', 'Jų'], why: `Jonas is "he" → <b>jo</b> (his). It does not change for sesuo.` },
      { q: 'Čia yra Lina ir Rūta. ___ tėvai yra lietuviai.', a: 'Jų', opts: ['Jos', 'Jo'], why: `Two people (they) → <b>jų</b> (their).` },
      { q: '— Kur ___ brolis? — Mano brolis yra namie.', a: 'tavo', opts: ['tu', 'tau'], typeAlts: ['jūsų'], why: `"Your" (informal) = <b>tavo</b>. Tau = to you (man patinka type).` },
      { q: 'Mes gyvename Kaune. ___ namas yra prie parko.', a: 'Mūsų', opts: ['Jūsų', 'Jų'], why: `mes → <b>mūsų</b> (our).` },
      { q: 'Ponia, ar čia ___ telefonas?', a: 'jūsų', opts: ['tavo', 'mūsų'], why: `Polite "your" to ponia → <b>jūsų</b>.` },
      { q: 'Marija turi šunį. ___ šuo yra mažas.', a: 'Jos', opts: ['Jo', 'Jų'], why: `Marija is "she" → <b>jos</b> (her), even though šuo is masculine.` }
    ]
  });

  ex({
    id: 'g-pro-2', group: G, area: 'pronouns', topic: 'likes', type: 'fill',
    instr: 'Parašykite tinkamą įvardį.', gloss: 'Write the pronoun that goes with patinka (to me, to you…).',
    items: [
      { q: '___ patinka šokoladas. (aš)', a: 'Man', why: `aš → <b>man</b> patinka.` },
      { q: 'Ar ___ patinka kava? (tu)', a: 'tau', why: `tu → <b>tau</b> patinka.` },
      { q: '___ patinka muzika. (ji)', a: 'Jai', why: `ji → <b>jai</b>.` },
      { q: '___ patinka teatras. (jie)', a: 'Jiems', why: `jie → <b>jiems</b>.` },
      { q: 'Ar ___ patinka Vilnius? (jūs)', a: 'jums', why: `jūs → <b>jums</b>.` },
      { q: '___ patinka sportas. (jos)', a: 'Joms', why: `jos (they, women) → <b>joms</b>.` }
    ]
  });

  ex({
    id: 'g-pro-3', group: G, area: 'pronouns', topic: 'questions', type: 'choose', noType: true,
    instr: 'Pasirinkite tinkamą žodį.', gloss: 'Choose koks / kokia / kokie or šis / tas in the right form.',
    items: [
      { q: '___ tavo telefono numeris?', a: 'Koks', opts: ['Kokia', 'Kokie'], why: `Numeris is masculine singular → <b>koks</b>.` },
      { q: '___ šiandien diena?', a: 'Kokia', opts: ['Koks', 'Kokios'], why: `Diena is feminine singular → <b>kokia</b>.` },
      { q: '___ tavo tėvai?', a: 'Kokie', opts: ['Kokios', 'Koks'], why: `Tėvai is masculine plural → <b>kokie</b>.` },
      { q: '___ kavinė yra prie banko.', a: 'Ši', opts: ['Šis', 'Šios'], why: `Kavinė is feminine singular → <b>ši</b> (this).`, topic: 'possessives' },
      { q: '___ berniukai yra broliai.', a: 'Tie', opts: ['Tos', 'Tas'], why: `Berniukai is masculine plural → <b>tie</b> (those).`, topic: 'possessives' },
      { q: '___ moteris yra mano teta.', a: 'Ta', opts: ['Tas', 'Tos'], why: `Moteris is feminine singular → <b>ta</b> (that).`, topic: 'possessives' },
      { q: '___ mergaitės yra lietuvės.', a: 'Šios', opts: ['Šie', 'Ši'], why: `Mergaitės is feminine plural → <b>šios</b> (these).`, topic: 'possessives' }
    ]
  });

  ex({
    id: 'g-pro-4', group: G, area: 'pronouns', topic: 'pronouns', type: 'fill',
    instr: 'Pakeiskite įvardžiu.', gloss: 'Replace the people with a pronoun.',
    items: [
      { q: 'Tomas ir Rūta gyvena Kaune. → ___ gyvena Kaune.', a: 'Jie', why: `A man and a woman together → <b>jie</b>.` },
      { q: 'Ona ir Lina yra seserys. → ___ yra seserys.', a: 'Jos', why: `Only women → <b>jos</b>.` },
      { q: 'Mano tėtis dirba banke. → ___ dirba banke.', a: 'Jis', why: `One man → <b>jis</b>.` },
      { q: 'Tu ir aš esame draugai. → ___ esame draugai.', a: 'Mes', why: `You and I → <b>mes</b> (and the verb is esame).` },
      { q: 'Rūta ir tu esate studentės. → ___ esate studentės.', a: 'Jūs', why: `"You" plural → <b>jūs</b> (verb: esate).` }
    ]
  });

  /* ---------- sentence building ---------- */
  ex({
    id: 'g-sen-1', group: G, area: 'sentence', topic: 'verbs', type: 'order',
    instr: 'Sudėkite žodžius į sakinį.', gloss: 'Put the words in order to make the sentence.',
    items: [
      { q: 'My sister lives in Kaunas.', a: ['Mano sesuo gyvena Kaune', 'Kaune gyvena mano sesuo', 'Mano sesuo Kaune gyvena'], why: `Possessive before the noun (<i>mano sesuo</i>), then the verb and the place (locative, no preposition).`, topic: 'locative' },
      { q: 'Do you speak Lithuanian?', a: ['Ar tu kalbi lietuviškai?', 'Ar tu lietuviškai kalbi?'], typeAlts: ['Ar jūs kalbate lietuviškai?', 'Ar jūs lietuviškai kalbate?'], why: `A yes/no question starts with <b>ar</b>. "You" can be <i>tu kalbi</i> (informal) or <i>jūs kalbate</i> (formal or plural).`, topic: 'questions' },
      { q: 'On Saturday we are going to Palanga (by car).', a: ['Šeštadienį mes važiuojame į Palangą', 'Mes šeštadienį važiuojame į Palangą', 'Mes važiuojame į Palangą šeštadienį', 'Šeštadienį į Palangą mes važiuojame'], why: `<b>Šeštadienį</b> (on Saturday) can start the sentence; <b>į</b> stays right before <i>Palangą</i>. By car → <b>važiuoti</b> (mes važiuojame).`, topic: 'days' },
      { q: 'I do not have a brother.', a: ['Aš neturiu brolio', 'Aš brolio neturiu', 'Brolio aš neturiu'], why: `A negative verb takes the genitive: <i>neturiu brolio</i>.`, topic: 'svo' },
      { q: 'I like coffee a lot.', a: ['Man labai patinka kava', 'Man kava labai patinka', 'Kava man labai patinka'], why: `<b>Man patinka</b> + the thing in the nominative (<i>kava</i>). <i>Labai</i> goes before patinka.`, topic: 'likes' }
    ]
  });

  ex({
    id: 'g-sen-3', group: G, area: 'sentence', topic: 'motion', type: 'pair',
    instr: 'Sujunkite sakinio dalis.', gloss: 'Match the two halves of each sentence.',
    items: [
      { l: 'Aš gyvenu', r: 'Vilniuje.', why: `<i>Gyventi</i> + where → locative: <b>Vilniuje</b>.`, topic: 'locative' },
      { l: 'Mes einame', r: 'į parką.', why: `A motion verb + a place → <b>į</b> + accusative: <i>į parką</i>.` },
      { l: 'Jis važiuoja pas', r: 'draugą.', why: `<b>Pas</b> needs a person in the accusative: <i>draugą</i>.` },
      { l: 'Aš neturiu', r: 'telefono.', why: `A negative verb → genitive: <b>telefono</b>.`, topic: 'svo' },
      { l: 'Man patinka', r: 'šis pyragas.', why: `<i>Man patinka</i> + the nominative: <b>šis pyragas</b>.`, topic: 'likes' },
      { l: 'Ar tu kalbi', r: 'lietuviškai?', why: `<i>Kalbėti</i> + the language adverb: <b>lietuviškai</b>.`, topic: 'nationalities' }
    ]
  });

  ex({
    id: 'g-sen-4', group: G, area: 'sentence', topic: 'questions', type: 'order',
    instr: 'Sudėkite žodžius į klausimą.', gloss: 'Put the words in order to make the question.',
    items: [
      { q: 'Where are you from?', a: ['Iš kur tu esi?', 'Iš kur esi tu?'], typeAlts: ['Iš kur jūs esate?', 'Iš kur esate jūs?'], why: `The question word comes first, and <b>iš kur</b> stays together. Formal or plural: <i>Iš kur jūs esate?</i>` },
      { q: 'Where do you live?', a: ['Kur tu gyveni?', 'Kur gyveni tu?'], typeAlts: ['Kur jūs gyvenate?', 'Kur gyvenate jūs?'], why: `<b>Kur</b> first, then the subject and verb. Formal or plural: <i>Kur jūs gyvenate?</i>` },
      { q: 'At what time are we meeting?', a: ['Kelintą valandą mes susitinkame?', 'Kelintą valandą susitinkame mes?'], why: `<b>Kelintą valandą</b> (at what time) starts the question and stays together.`, topic: 'clock' },
      { q: 'What is your name?', a: ['Koks tavo vardas?'], typeAlts: ['Koks jūsų vardas?'], why: `<b>Koks</b> (vardas is masculine) + <i>tavo vardas</i> (informal) or <i>jūsų vardas</i> (formal or plural).` }
    ]
  });
})();
