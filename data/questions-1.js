/* Questions, part 1: chapters 1-4 (basics, cases, people and verbs). */
(function () {
  let m, f, o, x;
  const tag = (group, area) => ({ m, f, o, x } = window.LT.at(group, area));

  /* ---------- greetings ---------- */
  tag('zodynas', 'phrases');
  m('greetings', 'Which greeting do you use at about 13:00?', 'Laba diena', ['Labas rytas', 'Labas vakaras', 'Labanakt'],
    `<b>Laba diena</b> is the daytime greeting. Labas rytas is for the morning, Labas vakaras for the evening, and Labanakt means "good night".`);
  m('greetings', 'Which greeting do you use at about 21:00?', 'Labas vakaras', ['Laba diena', 'Labas rytas', 'Iki pasimatymo'],
    `<b>Labas vakaras</b> = good evening. "Labas" goes with masculine nouns (rytas, vakaras); "laba" goes with the feminine <i>diena</i>.`);
  m('greetings', 'Which goodbye is informal, for a friend?', 'Ate', ['Viso gero', 'Sudie', 'Iki pasimatymo'],
    `<b>Ate</b> and <b>iki</b> are informal. Viso gero, sudie and iki pasimatymo are formal.`);
  m('greetings', 'Which of these goodbyes is formal?', 'Viso gero', ['Ate', 'Iki', 'Viso'],
    `<b>Viso gero</b> is the formal goodbye. The short <i>viso</i> is informal, like iki and ate.`);
  m('greetings', 'Someone says "Ačiū." What can you answer?', 'Prašom', ['Atsiprašau', 'Labanakt', 'Iki'],
    `<b>Prašom</b> (or <i>nėra už ką</i>) means "you're welcome".`);
  m('greetings', 'What does "Nieko tokio" mean?', 'No problem', ['Nice to meet you', 'See you tomorrow', 'Thank you very much'],
    `<b>Nieko tokio</b> = no problem, said after an apology (formal). The informal version is just <i>nieko</i>.`);
  m('greetings', 'How do you ask "How are you?"', 'Kaip sekasi?', ['Kas atsitiko?', 'Koks tavo vardas?', 'Iš kur tu esi?'],
    `<b>Kaip sekasi?</b> asks how things are going. <i>Kas atsitiko?</i> means "What happened?".`);
  m('greetings', 'Which answer to "Kaip sekasi?" means "not good"?', 'Negerai', ['Gerai', 'Puikiai', 'Normaliai'],
    `<b>Negerai</b> = not good (blogai = bad). Gerai = good, puikiai = great, normaliai = normal, šiaip sau = so-so.`);
  m('greetings', 'What does "Malonu susipažinti" mean?', 'Nice to meet you', ['Excuse me', 'Good night', 'What is your name?'],
    `<b>Malonu susipažinti</b> = nice to meet you. The reply is <i>Man taip pat malonu</i> (nice to meet you too).`);
  x('greetings', 'Match each phrase to its meaning.',
    [['Labas rytas', 'Good morning'], ['Laba diena', 'Good day'], ['Labas vakaras', 'Good evening'], ['Labanakt', 'Good night']],
    `Labas/laba agrees with the gender of the noun: rytas and vakaras are masculine, diena is feminine.`);

  /* ---------- pronunciation ---------- */
  tag('gramatika', 'sounds');
  m('pronunciation', 'Which letter is a long "ee", as in "see"?', 'y', ['i', 'į', 'ė'],
    `<b>y</b> is a long "ee". The plain <i>i</i> is short (as in "bit"), <i>į</i> is a nasalised long "ee" and <i>ė</i> is a long "ay".`);
  m('pronunciation', 'Which letter sounds like the "oo" in "moon"?', 'ū', ['u', 'ų', 'o'],
    `<b>ū</b> = "moon". The plain <i>u</i> is short ("put") and <i>ų</i> is a nasalised long "oo".`);
  m('pronunciation', 'How is the letter ė pronounced?', 'A long "ay", as in "day", but longer', ['Like the "a" in "cat"', 'Like the "ee" in "see"', 'Like the "i" in "bit"'],
    `<b>ė</b> is a distinctive, prolonged "ay". The plain <i>e</i> is the "a" in "cat".`);
  m('pronunciation', 'Which letters are the nasalised vowels, written with a "tail"?', 'ą, ę, į, ų', ['a, e, i, u', 'ė, y, ū, o', 'č, š, ž, dž'],
    `The tail (ogonek) marks the nasalised long vowels <b>ą ę į ų</b>.`);
  m('pronunciation', 'Which of these is NOT a vowel?', 'č', ['ą', 'ę', 'ų'],
    `<b>č</b> is a consonant ("ch" as in "church"). ą, ę and ų are nasal vowels.`);
  m('pronunciation', 'How is "ch" pronounced in Lithuanian?', 'Like a hard H', ['Like "ch" in "church"', 'Like "sh"', 'Like "k"'],
    `Lithuanian <b>ch</b> is a hard H. The "church" sound is written <b>č</b>.`);
  m('pronunciation', 'Which word contains the diphthong "uo"?', 'duona', ['puiku', 'laimė', 'Kaunas'],
    `<b>uo</b> is in duona, vanduo and suomė. <i>puiku</i> has ui, <i>laimė</i> has ai and <i>Kaunas</i> has au.`);

  /* ---------- pronouns & gender ---------- */
  tag('gramatika', 'pronouns');
  m('pronouns', 'Which pronoun replaces "Viktorija"?', 'ji', ['jis', 'jos', 'jie'],
    `Viktorija is one woman → <b>ji</b> (she).`);
  m('pronouns', 'Which pronoun replaces "Marija ir Lina"?', 'jos', ['jie', 'ji', 'mes'],
    `Two women → <b>jos</b> (they, feminine).`);
  m('pronouns', 'Which pronoun replaces "Andrius ir Inga"?', 'jie', ['jos', 'jis', 'mes'],
    `A man and a woman together use the masculine plural <b>jie</b>.`);
  m('pronouns', 'Which pronoun replaces "studentas ir studentė"?', 'jie', ['jos', 'jis', 'ji'],
    `A mixed group takes the masculine plural <b>jie</b>.`);
  m('pronouns', 'Which pronoun replaces "Aš ir tu"?', 'mes', ['jūs', 'jie', 'tu'],
    `You and I = we → <b>mes</b>.`);
  m('pronouns', 'Which pronoun means both plural "you" and formal "you"?', 'jūs', ['tu', 'jie', 'mes'],
    `<b>Jūs</b> is plural "you" and also the polite form for one person. <i>Tu</i> is informal singular.`);
  tag('gramatika', 'agreement');
  m('pronouns', 'Which of these names is feminine?', 'Lina', ['Tomas', 'Paulius', 'Balys'],
    `Feminine nouns end in -a or -ė (Lina, Elzė). Masculine ones end in -as, -is, -ys, -us.`);
  m('pronouns', 'Which of these nouns is masculine?', 'Naglis', ['Elzė', 'dėstytoja', 'studentė'],
    `<b>Naglis</b> ends in -is, a masculine ending. Elzė, dėstytoja and studentė are feminine.`);
  tag('gramatika', 'pronouns');
  f('pronouns', 'Kristina yra lietuvė. ___ kalba lietuviškai. (she)', 'ji',
    `One woman → <b>ji</b>.`);
  x('pronouns', 'Match the pronoun to its meaning.',
    [['aš', 'I'], ['tu', 'you (informal)'], ['jis', 'he'], ['ji', 'she'], ['mes', 'we'], ['jie', 'they (masc./mixed)']],
    `Check the table on the revision card for all eight pronouns.`);

  /* ---------- būti / nebūti ---------- */
  tag('gramatika', 'verbs');
  f('buti', 'Aš ___ studentas. (to be)', 'esu', `<b>Būti</b> is irregular: esu, esi, yra, esame, esate, yra.`);
  f('buti', 'Tu ___ iš Londono. (to be)', 'esi', `Tu → <b>esi</b>.`);
  f('buti', 'Jis ___ lietuvis. (to be)', 'yra', `Jis, ji, jie and jos all use <b>yra</b>.`);
  f('buti', 'Mes ___ draugai. (to be)', 'esame', `Mes → <b>esame</b>.`);
  f('buti', 'Ar jūs ___ ponia Viktorija? (to be)', 'esate', `Jūs → <b>esate</b>.`);
  f('buti', 'Aš ___ lietuvis. (I am not)', 'nesu', `Negative of esu → <b>nesu</b>. Nesu, nesi, nėra, nesame, nesate, nėra.`);
  f('buti', 'Ana ___ namie. (she is not)', 'nėra', `Third person negative of būti is <b>nėra</b> (for jis, ji, jie and jos).`);
  m('buti', 'Which form means "we are not"?', 'nesame', ['nesu', 'nesate', 'nėra'],
    `Mes nesame. The pattern is ne- + the normal form for būti, except he/she/they, which is <i>nėra</i>.`);
  m('buti', 'How do you negate most Lithuanian verbs?', 'Add the prefix ne- to the verb', ['Add "ne" after the verb', 'Use "nėra" before the verb', 'Change the ending to -o'],
    `Negation is a prefix on the verb: <i>dirbu → nedirbu</i>.`);
  tag('gramatika', 'sentence');
  f('buti', 'Aš esu lietuvė. ___ jūs? (and you? — contrast)', 'o',
    `<b>O</b> = and/but with a contrast. <i>Ir</i> simply joins things, <i>bet</i> = but.`);
  m('buti', 'Which word means "or" in a statement?', 'arba', ['ar', 'o', 'bet'],
    `<b>arba</b> = or in statements; <b>ar</b> = or in questions (and it starts yes/no questions).`);

  /* ---------- question words ---------- */
  tag('gramatika', 'pronouns');
  f('questions', '___ tavo vardas? (what — vardas is masculine)', 'koks', `Vardas is masculine → <b>koks</b>.`);
  f('questions', '___ tavo pavardė? (what — pavardė is feminine)', 'kokia', `Pavardė is feminine → <b>kokia</b>.`);
  m('questions', 'Which question means "Where are you from?"', 'Iš kur tu esi?', ['Kur tu esi?', 'Kaip tu esi?', 'Kada tu esi?'],
    `<b>Iš kur</b> = from where. <i>Kur</i> only means "where" (location).`);
  m('questions', 'Which little word starts a yes/no question?', 'Ar', ['Kas', 'Koks', 'Kaip'],
    `<b>Ar</b> introduces yes/no questions: <i>Ar jūs esate lietuvis?</i>`);
  m('questions', 'Which question word means "When?"', 'Kada', ['Kur', 'Kaip', 'Kas'],
    `<b>Kada</b> = when. Kur = where, Kaip = how, Kas = who/what.`);
  tag('zodynas', 'people');
  m('questions', 'What does "Kokia tavo tautybė?" ask for?', 'Your nationality', ['Your last name', 'Your address', 'Your phone number'],
    `<b>Tautybė</b> = nationality. Answer: <i>Aš esu vokietis</i> (nationalities are not capitalised).`);
  m('questions', 'Which answer fits "Kokia tavo tautybė?"', 'Aš esu vokietis.', ['Mano vardas yra Karstenas.', 'Aš gyvenu Vilniuje.', 'Aš studijuoju lietuvių kalbą.'],
    `The question asks about nationality, so the answer names one: <i>Aš esu vokietis</i>.`);
  tag('gramatika', 'pronouns');
  x('questions', 'Match the question word to its meaning.',
    [['Kas', 'who / what'], ['Kaip', 'how'], ['Kur', 'where'], ['Kada', 'when'], ['Iš kur', 'from where'], ['Kelintą valandą', 'at what time']],
    `These are the questions covered so far. Koks/kokia/kokie/kokios = "what kind of", agreeing with the noun.`);

  /* ---------- vocative, genitive, locative, accusative ---------- */
  tag('gramatika', 'cases');
  f('vocative', 'Labas, ___! (Mantas)', 'Mantai', `Vocative: -as → <b>-ai</b>.`);
  f('vocative', 'Laba diena, ___! (Jonas)', 'Jonai', `Vocative: -as → <b>-ai</b>.`);
  f('vocative', 'Ačiū, ___! (Marija)', 'Marija', `Words in -a keep <b>-a</b> in the vocative.`);
  f('vocative', 'Labas, ___! (Naglis)', 'Nagli', `Vocative: -is → <b>-i</b>.`);
  f('vocative', 'Labas, ___! (Balys)', 'Baly', `Vocative: -ys → <b>-y</b>.`);
  f('vocative', 'Labas, ___! (Darius)', 'Dariau', `Vocative: -us → <b>-au</b>, so Darius → Dariau (also Andrius → Andriau).`);
  f('vocative', 'Labas, ___! (Živilė)', 'Živile', `Vocative: -ė → <b>-e</b>.`);
  m('vocative', 'What is the vocative of "ponas"?', 'pone', ['ponai', 'ponas', 'ponau'],
    `<b>Ponas → pone</b> is the exception to the normal -as → -ai rule.`);
  m('vocative', 'How is the vocative marked in writing?', 'It is separated by commas', ['It is written with a capital letter', 'It follows "iš"', 'It is underlined'],
    `The name you call or address is set off by commas: <i>Labas, Mantai!</i>`);

  /* ---------- genitive ---------- */
  f('genitive', 'Aš esu iš ___. (Vilnius)', 'Vilniaus', `<b>Iš</b> takes the genitive. -us → <b>-aus</b>.`);
  f('genitive', 'Ji yra iš ___. (Lietuva)', 'Lietuvos', `Genitive: -a → <b>-os</b>.`);
  f('genitive', 'Aš esu iš ___. (Panevėžys)', 'Panevėžio', `Genitive: -ys → <b>-io</b>.`);
  f('genitive', 'Bankas yra prie ___. (universitetas)', 'universiteto', `<b>Prie</b> takes the genitive. -as → <b>-o</b>.`);
  f('genitive', 'Restoranas yra prie ___. (tiltas)', 'tilto', `Genitive: -as → <b>-o</b>.`);
  f('genitive', 'Mes susitinkame prie ___. (kavinė)', 'kavinės', `Genitive: -ė → <b>-ės</b>.`);
  f('genitive', 'Viešbutis yra prie ___. (pilis)', 'pilies', `Feminine nouns in -is (pilis, stotis, naktis) take <b>-ies</b>.`);
  f('genitive', 'Mes esame prie ___. (viešbutis)', 'viešbučio', `Exception: viešbutis → <b>viešbučio</b> (not viešbutio).`);
  f('genitive', 'Stalas yra iš ___. (medis — made of wood)', 'medžio', `Exception: medis → <b>medžio</b>.`);
  m('genitive', 'Which of these prepositions is followed by the genitive?', 'iš', ['į', 'pas', 'aplink'],
    `<b>iš</b>, prie, nuo, be and iki take the genitive. į, pas and aplink take the accusative.`);
  m('genitive', 'Which question does the genitive answer?', 'Ko?', ['Kur?', 'Ką?', 'Kas?'],
    `<b>Ko?</b> = genitive ("of whom/what"). Kur? = locative, Ką? = accusative, Kas? = nominative.`);

  /* ---------- locative ---------- */
  f('locative', 'Aš gyvenu ___. (Vilnius)', 'Vilniuje', `Locative: -us → <b>-(i)uje</b>. No preposition is needed.`);
  f('locative', 'Jis dirba ___. (Kaunas)', 'Kaune', `Locative: -as → <b>-e</b>.`);
  f('locative', 'Mes gyvename ___. (Palanga)', 'Palangoje', `Locative: -a → <b>-oje</b>.`);
  f('locative', 'Aš esu ___. (kavinė)', 'kavinėje', `Locative: -ė → <b>-ėje</b>.`);
  f('locative', 'Jie gyvena ___. (Trakai)', 'Trakuose', `Plural -ai places take <b>-uose</b>.`);
  f('locative', 'Mes susitinkame ___. (parkas)', 'parke', `Locative: -as → <b>-e</b>.`);
  f('locative', 'Mes susitinkame ___. (muziejus)', 'muziejuje', `Locative: -us → <b>-uje</b>.`);
  f('locative', 'Aš esu ___. (viešbutis)', 'viešbutyje', `Locative: -is → <b>-yje</b>.`);
  f('locative', 'Ji yra ___. (pilis)', 'pilyje', `Feminine -is nouns also take <b>-yje</b>.`);
  f('locative', 'Mes susitinkame ___. (baras)', 'bare', `Locative: -as → <b>-e</b>. "At the bar" with no preposition = <i>bare</i>; "next to the bar" = <i>prie baro</i>.`);
  m('locative', 'Which question does the locative answer?', 'Kur?', ['Ką?', 'Ko?', 'Kada?'],
    `<b>Kur?</b> = where (static location) → locative.`);
  m('locative', 'Which sentence means "I live in Palanga"?', 'Gyvenu Palangoje', ['Gyvenu Palangą', 'Gyvenu Palangos', 'Gyvenu į Palangoje'],
    `Static location = locative, no preposition: <i>Palangoje</i>.`);

  /* ---------- accusative ---------- */
  m('accusative', 'A noun ending in -as ends in what in the accusative?', '-ą', ['-į', '-ę', '-ų'],
    `Accusative: -as → <b>-ą</b> (bankas → banką).`);
  m('accusative', 'A noun ending in -is ends in what in the accusative?', '-į', ['-ą', '-ę', '-ų'],
    `Accusative: -is → <b>-į</b> (viešbutis → viešbutį). Same for -ys.`);
  m('accusative', 'A noun ending in -ė ends in what in the accusative?', '-ę', ['-ą', '-į', '-ų'],
    `Accusative: -ė → <b>-ę</b> (kavinė → kavinę).`);
  m('accusative', 'A noun ending in -us ends in what in the accusative?', '-ų', ['-ą', '-į', '-ę'],
    `Accusative: -us → <b>-ų</b> (Vilnius → Vilnių).`);
  f('accusative', 'Važiuoju į ___. (Vilnius)', 'Vilnių', `<b>Į</b> + accusative. -us → <b>-ų</b>.`);
  f('accusative', 'Einu į ___. (parkas)', 'parką', `<b>Į</b> + accusative. -as → <b>-ą</b>.`);
  f('accusative', 'Važiuoju į ___. (kavinė)', 'kavinę', `Accusative: -ė → <b>-ę</b>.`);
  f('accusative', 'Važiuoju į ___. (viešbutis)', 'viešbutį', `Accusative: -is → <b>-į</b>.`);
  f('accusative', 'Važiuoju į ___. (Palanga)', 'Palangą', `Accusative: -a → <b>-ą</b>.`);
  f('accusative', 'Einu į ___. (pilis)', 'pilį', `Feminine -is nouns also take <b>-į</b>.`);
  f('accusative', 'Aš geriu ___. (arbata)', 'arbatą', `A direct object (ką?) takes the accusative: -a → <b>-ą</b>.`);
  m('accusative', 'Which question does the accusative answer?', 'Ką?', ['Ko?', 'Kur?', 'Kas?'],
    `<b>Ką?</b> = accusative: direct objects, and destinations after į.`);

  /* ---------- motion verbs, į / pas ---------- */
  tag('zodynas', 'verbmeaning');
  x('motion', 'Match each verb to its meaning.',
    [['eiti', 'to go on foot'], ['važiuoti', 'to go by vehicle'], ['skubėti', 'to hurry'], ['vėluoti', 'to be late'], ['susitikti', 'to meet']],
    `Lithuanian chooses the verb by how you travel: <i>eiti</i> on foot, <i>važiuoti</i> by transport.`);
  tag('gramatika', 'verbs');
  f('motion', 'Aš ___ į parką. (eiti)', 'einu', `Eiti: einu, eini, eina, einame, einate, eina.`);
  f('motion', 'Tu ___ į banką. (eiti)', 'eini', `Eiti: tu <b>eini</b>.`);
  f('motion', 'Mes ___ į teatrą. (važiuoti)', 'važiuojame', `Važiuoti: važiuoju, važiuoji, važiuoja, <b>važiuojame</b>, važiuojate, važiuoja.`);
  f('motion', 'Jie ___ į universitetą. (skubėti)', 'skuba', `Skubėti: skubu, skubi, skuba, skubame, skubate, <b>skuba</b>.`);
  f('motion', 'Mes ___ prie baro. (susitikti)', 'susitinkame', `Susitikti: susitinku, susitinki, susitinka, <b>susitinkame</b>, susitinkate, susitinka.`);
  tag('gramatika', 'cases');
  m('motion', 'Which preposition fits? Aš einu ___ banką.', 'į', ['pas', 'prie', 'iš'],
    `Places and things → <b>į</b> + accusative.`);
  m('motion', 'Which preposition fits? Tu važiuoji ___ gydytoją.', 'pas', ['į', 'prie', 'iš'],
    `People (and their places) → <b>pas</b> + accusative.`);
  f('motion', 'Važiuoju ___ draugą. (to a friend — preposition)', 'pas', `A friend is a person → <b>pas</b>.`);
  m('motion', 'How do you say "I am going home" (on foot)?', 'Einu namo', ['Einu į namą', 'Einu namą', 'Einu pas namą'],
    `<b>Namo</b> is an adverb of direction; it already means "homeward", so no <i>į</i>. "Į namą" would mean into the building.`);
  m('motion', 'Which sentence means "I am in the park" (not moving)?', 'Aš esu parke', ['Aš einu į parką', 'Aš esu į parką', 'Aš einu parke'],
    `Location → locative with no preposition (<i>parke</i>). Direction → į + accusative (<i>į parką</i>).`);
  tag('gramatika', 'sentence');
  o('motion', 'Build the sentence: I am going to the bank.', ['Aš einu į banką', 'Į banką aš einu'],
    `Motion verbs take <b>į</b> + accusative for places: <i>į banką</i>.`);
  o('motion', 'Build the sentence: I am going to (see) my mum.', ['Aš važiuoju pas mamą', 'Pas mamą aš važiuoju'],
    `<b>Pas</b> + accusative for people: <i>pas mamą</i>.`);

  /* ---------- nationalities & languages ---------- */
  tag('zodynas', 'people');
  x('nationalities', 'Match the nationality to "he speaks …".',
    [['lenkas', 'lenkiškai'], ['prancūzas', 'prancūziškai'], ['ispanas', 'ispaniškai'], ['vokietis', 'vokiškai'], ['portugalas', 'portugališkai'], ['anglas', 'angliškai']],
    `The language adverb ends in <b>-iškai</b> (or -ai/-iai). Memorise vokietis → vokiškai, it is irregular.`);
  f('nationalities', 'Jis yra italas. Jis kalba ___.', 'itališkai', `italas → <b>itališkai</b>.`);
  f('nationalities', 'Jis yra rusas. Jis kalba ___.', 'rusiškai', `rusas → <b>rusiškai</b>.`);
  f('nationalities', 'Jis yra lietuvis. Jis kalba ___.', 'lietuviškai', `lietuvis → <b>lietuviškai</b>.`);
  f('nationalities', 'Jis yra suomis. Jis kalba ___.', 'suomiškai', `suomis → <b>suomiškai</b>.`);
  f('nationalities', 'Jis yra švedas. Jis kalba ___.', 'švediškai', `švedas → <b>švediškai</b>.`);
  f('nationalities', 'Ji yra iš Amerikos. Ji yra ___. (American, feminine)', 'amerikietė', `Amerika → <b>amerikietė</b> (feminine). The masculine is amerikietis.`);
  f('nationalities', 'Viktorija yra iš Belgijos. Ji yra ___. (Belgian, feminine)', 'belgė', `Belgija → <b>belgė</b>. The masculine is belgas.`);
  tag('gramatika', 'sounds');
  m('nationalities', 'Are nationalities capitalised in Lithuanian?', 'No, they use a small letter', ['Yes, always', 'Only for women', 'Only for men'],
    `Nationalities are not capitalised: <i>Aš esu vokietis</i>.`);
  tag('gramatika', 'sentence');
  m('nationalities', 'Which sentence is correct?', 'Ji kalba angliškai', ['Ji kalba anglas', 'Ji yra angliškai', 'Ji kalba angliška'],
    `After <i>kalbėti</i> you need the language adverb (-iškai), not the person word.`);
  o('nationalities', 'Build the sentence: Karstenas is German.', ['Karstenas yra vokietis', 'Karstenas vokietis yra'],
    `<b>Būti</b> + nationality (not capitalised): <i>Karstenas yra vokietis</i>.`);

  /* ---------- present-tense verbs ---------- */
  tag('gramatika', 'verbs');
  f('verbs', 'Aš ___ angliškai. (kalbėti)', 'kalbu', `Kalbėti: kalbu, kalbi, kalba, kalbame, kalbate, kalba.`);
  f('verbs', 'Ar tu ___ lietuviškai? (kalbėti)', 'kalbi', `Tu → <b>kalbi</b>.`);
  f('verbs', 'Mes ___ lietuviškai. (kalbėti)', 'kalbame', `Mes → <b>kalbame</b>.`);
  f('verbs', 'Ar jūs ___ prancūziškai? (suprasti)', 'suprantate', `Suprasti: suprantu, supranti, supranta, suprantame, <b>suprantate</b>, supranta.`);
  f('verbs', 'Lina ___ itališkai. (suprasti — she does not)', 'nesupranta', `Add <b>ne-</b> to the verb: nesupranta.`);
  f('verbs', 'Aš ___ Vilniuje. (gyventi)', 'gyvenu', `Gyventi: gyvenu, gyveni, gyvena, gyvename, gyvenate, gyvena.`);
  f('verbs', 'Mes ___ Kaune. (dirbti)', 'dirbame', `Dirbti: dirbu, dirbi, dirba, <b>dirbame</b>, dirbate, dirba.`);
  f('verbs', 'Tu ___ universitete. (studijuoti)', 'studijuoji', `Verbs in -uoti: studijuoju, <b>studijuoji</b>, studijuoja, studijuojame, studijuojate, studijuoja.`);
  f('verbs', 'Aš ___ kiekvieną dieną. (sportuoti)', 'sportuoju', `Sportuoti behaves like studijuoti: <b>sportuoju</b>.`);
  f('verbs', 'Jūs ___ parke. (vaikščioti)', 'vaikščiojate', `Vaikščioti: vaikščioju, vaikščioji, vaikščioja, vaikščiojame, <b>vaikščiojate</b>, vaikščioja.`);
  f('verbs', 'Senelis ___ prie berniuko. (sėdėti)', 'sėdi', `Sėdėti: sėdžiu, sėdi, <b>sėdi</b>, sėdime, sėdite, sėdi.`);
  f('verbs', 'Mes ___. (atostogauti — we are on holiday)', 'atostogaujame', `Atostogauti: atostogauju, atostogauji, atostogauja, <b>atostogaujame</b>…`);
  m('verbs', 'Which form means "he/she" for the verb gyventi?', 'gyvena', ['gyvenu', 'gyveni', 'gyvename'],
    `Jis/ji <b>gyvena</b>.`);
  m('verbs', 'What is special about the he/she and they forms in the present tense?', 'They are identical (jis dirba, jie dirba)', ['They always end in -u', 'They need ne-', 'They change with gender'],
    `The third person is the same in singular and plural: <i>jis dirba, jie dirba</i>.`);
})();
