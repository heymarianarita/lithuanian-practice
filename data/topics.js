/* Revision cards. One per topic; ids match the "topic" field of each question.
   "chapter" is the textbook chapter where the topic is first taught (it orders the Revise page); the Žodynas / Gramatika tags live on each question (see areas.js).
   Content comes from your lessons and the two cheatsheets. */
window.LT_CHAPTERS = [
  { id: 'c1', no: 1, lt: 'Koks jūsų vardas?', en: "What's your name?", lessons: 'Lessons 1–2' },
  { id: 'c2', no: 2, lt: 'Čia mano draugas', en: 'This is my friend', lessons: 'Lessons 3–4' },
  { id: 'c3', no: 3, lt: null, en: 'Where we live, numbers and email', lessons: 'Lessons 5–7' },
  { id: 'c4', no: 4, lt: 'Kada ir kur susitinkame?', en: 'When and where do we meet?', lessons: 'Lessons 8–10' },
  { id: 'c5', no: 5, lt: 'Čia mano šeima', en: 'This is my family', lessons: 'Lessons 12–15' },
  { id: 'c6', no: 6, lt: null, en: 'Describing people and things', lessons: 'Lessons 16–18' },
  { id: 'c7', no: 7, lt: null, en: 'Food', lessons: 'Lessons 19–22' },
  { id: 'c8', no: 8, lt: null, en: 'Future tense', lessons: 'Lesson 22' }
];

window.LT_TOPICS = [
  {
    id: 'greetings', chapter: 'c1', title: 'Greetings and polite phrases', lessons: 'Lessons 1–3',
    html: `
<table class="tbl"><thead><tr><th></th><th>Formal</th><th>Informal</th></tr></thead><tbody>
<tr><th>Hello</th><td>Labas rytas, Laba diena, Labas vakaras</td><td>the same, plus Laba, Labukas</td></tr>
<tr><th>Goodbye</th><td>Viso gero, Sudie, Iki pasimatymo, Iki rytojaus</td><td>Viso, Iki, Ate</td></tr>
<tr><th>Good night</th><td colspan="2">Labanakt (both)</td></tr>
<tr><th>Sorry</th><td colspan="2">Atsiprašau (both)</td></tr>
<tr><th>Reply to sorry</th><td>Nieko tokio</td><td>Nieko</td></tr>
<tr><th>Thanks</th><td colspan="2">Ačiū → Prašom / Nėra už ką</td></tr>
</tbody></table>
<ul>
<li><b>Labas</b> goes with masculine nouns (rytas, vakaras); <b>laba</b> with feminine (diena).</li>
<li>Kaip sekasi? → gerai, puikiai, normaliai, šiaip sau, negerai, blogai. Follow-up: <i>Kas atsitiko?</i> (what happened?)</li>
<li>Malonu susipažinti → Man taip pat malonu.</li>
<li>Asking back: O jums? (formal) / O tau? (informal)</li>
</ul>`
  },
  {
    id: 'pronunciation', chapter: 'c1', title: 'Alphabet and pronunciation', lessons: 'Lessons 1–2',
    html: `
<table class="tbl"><tbody>
<tr><th>a</th><td>father</td><th>ą</th><td>long "aa"</td></tr>
<tr><th>e</th><td>cat</td><th>ę</th><td>long open "e"</td></tr>
<tr><th>ė</th><td>long "ay", as in day</td><th>i</th><td>bit</td></tr>
<tr><th>į</th><td>long "ee" (same as y)</td><th>y</th><td>long "ee", as in see</td></tr>
<tr><th>o</th><td>more</td><th>u</th><td>put</td></tr>
<tr><th>ų</th><td>long "oo" (same as ū)</td><th>ū</th><td>moon</td></tr>
</tbody></table>
<ul>
<li><b>ch</b> = hard H. <b>č</b> = "ch" as in church. <b>dz / dž</b> are single sounds.</li>
<li>Diphthongs: ai (laimė, laba<b>i</b>), au (Kaunas), ie (diena), ei (meilė), uo (duona, vanduo), ui (puiku).</li>
<li>A soft <b>i</b> only softens the consonant before it: kokia, čia, Andrius, broliai.</li>
</ul>`
  },
  {
    id: 'pronouns', chapter: 'c1', title: 'Pronouns and gender', lessons: 'Lessons 1–2',
    html: `
<table class="tbl"><tbody>
<tr><th>aš</th><td>I</td><th>mes</th><td>we</td></tr>
<tr><th>tu</th><td>you (informal)</td><th>jūs</th><td>you (plural, or formal)</td></tr>
<tr><th>jis</th><td>he</td><th>jie</th><td>they (men, or mixed)</td></tr>
<tr><th>ji</th><td>she</td><th>jos</th><td>they (women)</td></tr>
</tbody></table>
<table class="tbl"><thead><tr><th>Masculine (jis)</th><th>Feminine (ji)</th></tr></thead><tbody>
<tr><td>-as: Tomas, studentas</td><td>-a: Lina, dėstytoja</td></tr>
<tr><td>-is: Naglis, lietuvis</td><td>-ė: Elzė, studentė</td></tr>
<tr><td>-ys: Balys</td><td></td></tr>
<tr><td>-us: Paulius</td><td></td></tr>
</tbody></table>`
  },
  {
    id: 'buti', chapter: 'c1', title: 'Būti and nebūti (to be)', lessons: 'Lessons 2 and 4',
    html: `
<table class="tbl"><thead><tr><th></th><th>būti (to be)</th><th>nebūti (not to be)</th></tr></thead><tbody>
<tr><th>aš</th><td>esu</td><td>nesu</td></tr>
<tr><th>tu</th><td>esi</td><td>nesi</td></tr>
<tr><th>jis, ji</th><td>yra</td><td>nėra</td></tr>
<tr><th>mes</th><td>esame</td><td>nesame</td></tr>
<tr><th>jūs</th><td>esate</td><td>nesate</td></tr>
<tr><th>jie, jos</th><td>yra</td><td>nėra</td></tr>
</tbody></table>
<ul>
<li>Other verbs are negated by adding <b>ne-</b>: dirbu → nedirbu.</li>
<li><b>ar</b> starts yes/no questions and means "or" in questions; <b>arba</b> = or in statements.</li>
<li><b>ir</b> = and; <b>o</b> = and/but with contrast; <b>bet</b> = but.</li>
</ul>`
  },
  {
    id: 'questions', chapter: 'c1', title: 'Question words', lessons: 'Lessons 2, 3 and 17',
    html: `
<table class="tbl"><tbody>
<tr><th>Kas?</th><td>who / what</td><th>Kur?</th><td>where (static)</td></tr>
<tr><th>Ką?</th><td>whom / what (object)</td><th>Iš kur?</th><td>from where</td></tr>
<tr><th>Ko?</th><td>of whom / what</td><th>Kada?</th><td>when</td></tr>
<tr><th>Kaip?</th><td>how</td><th>Ar?</th><td>yes/no question</td></tr>
<tr><th>Kelinta valanda?</th><td>what time (now)</td><th>Kelintą valandą?</th><td>at what time</td></tr>
<tr><th>Kieno?</th><td>whose</td><th>Kodėl?</th><td>why (answer: Todėl, kad… = because…)</td></tr>
</tbody></table>
<table class="tbl"><thead><tr><th></th><th>Masc.</th><th>Fem.</th></tr></thead><tbody>
<tr><th>Singular</th><td>Koks?</td><td>Kokia?</td></tr>
<tr><th>Plural</th><td>Kokie?</td><td>Kokios?</td></tr>
</tbody></table>
<p>Koks tavo vardas? (vardas is masculine) · Kokia tavo pavardė? (pavardė is feminine)</p>
<p>Giving a reason or an opinion (lesson 23): <i>Kodėl? Todėl, kad…</i> (Why? Because…) · <i>Aš manau, kad…</i> (I think that…)</p>`
  },

  {
    id: 'vocative', chapter: 'c2', title: 'Vocative (šauksmininkas)', lessons: 'Lesson 3',
    html: `
<p>Used to call or address someone. Set it off with commas: <i>Labas, Mantai!</i></p>
<table class="tbl"><thead><tr><th>Nominative</th><th>Vocative</th><th>Example</th></tr></thead><tbody>
<tr><td>-as</td><td>-ai</td><td>Petras → Petrai</td></tr>
<tr><td>-is</td><td>-i</td><td>Naglis → Nagli</td></tr>
<tr><td>-ys</td><td>-y</td><td>Balys → Baly</td></tr>
<tr><td>-a</td><td>-a</td><td>Marija → Marija</td></tr>
<tr><td>-ė</td><td>-e</td><td>Živilė → Živile</td></tr>
<tr><td>-us</td><td>-au</td><td>Darius → Dariau</td></tr>
<tr><td>ponas</td><td>pone</td><td>exception</td></tr>
</tbody></table>`
  },
  {
    id: 'genitive', chapter: 'c2', title: 'Genitive (kilmininkas): ko?', lessons: 'Lessons 3, 7 and 13',
    html: `
<p>Use it for origin and possession, after certain prepositions, for negated objects, and for "some".</p>
<table class="tbl"><thead><tr><th>Nominative</th><th>Genitive</th><th>Example</th></tr></thead><tbody>
<tr><td>-as</td><td>-o</td><td>bankas → banko</td></tr>
<tr><td>-is</td><td>-io</td><td>sumuštinis → sumuštinio</td></tr>
<tr><td>-ys</td><td>-io</td><td>Panevėžys → Panevėžio</td></tr>
<tr><td>-a</td><td>-os</td><td>Palanga → Palangos</td></tr>
<tr><td>-ė</td><td>-ės</td><td>kavinė → kavinės</td></tr>
<tr><td>-us</td><td>-aus</td><td>Vilnius → Vilniaus</td></tr>
<tr><td>-is (fem.)</td><td>-ies</td><td>pilis → pilies</td></tr>
</tbody></table>
<p><b>Exceptions:</b> viešbutis → viešbučio · bendrabutis → bendrabučio · medis → medžio · vanduo → vandens · sesuo → sesers · duktė → dukters · šuo → šuns. (Moteris is irregular too: moters.)</p>
<p><b>Prepositions with the genitive:</b> iš (from), prie (at/near), nuo, be, iki, po (after, in time). <i>Aš esu iš Vilniaus. Bankas yra prie universiteto.</i></p>`
  },
  {
    id: 'locative', chapter: 'c3', title: 'Locative (vietininkas): kur?', lessons: 'Lesson 6',
    html: `
<p>Static location. <b>No preposition</b>: <i>Gyvenu Vilniuje.</i></p>
<table class="tbl"><thead><tr><th>Nominative</th><th>Locative</th><th>Example</th></tr></thead><tbody>
<tr><td>-as</td><td>-e</td><td>Kaunas → Kaune · baras → bare</td></tr>
<tr><td>-is, -ys</td><td>-yje</td><td>viešbutis → viešbutyje</td></tr>
<tr><td>-a</td><td>-oje</td><td>Palanga → Palangoje</td></tr>
<tr><td>-ė</td><td>-ėje</td><td>kavinė → kavinėje</td></tr>
<tr><td>-us</td><td>-(i)uje</td><td>Vilnius → Vilniuje</td></tr>
<tr><td>-is (fem.)</td><td>-yje</td><td>pilis → pilyje</td></tr>
<tr><td>plural -ai</td><td>-uose</td><td>Trakai → Trakuose</td></tr>
<tr><td>plural -ės</td><td>-ėse</td><td>Fabijoniškės → Fabijoniškėse</td></tr>
</tbody></table>`
  },
  {
    id: 'accusative', chapter: 'c4', title: 'Accusative (galininkas): ką?', lessons: 'Lessons 8, 9 and 13',
    html: `
<p>Direct objects, destinations after <b>į</b> and <b>pas</b>, and "on" a day.</p>
<table class="tbl"><thead><tr><th>Nominative</th><th>Accusative</th><th>Example</th></tr></thead><tbody>
<tr><td>-as</td><td>-ą</td><td>bankas → banką</td></tr>
<tr><td>-is, -ys</td><td>-į</td><td>viešbutis → viešbutį · Panevėžys → Panevėžį</td></tr>
<tr><td>-a</td><td>-ą</td><td>Palanga → Palangą</td></tr>
<tr><td>-ė</td><td>-ę</td><td>kavinė → kavinę</td></tr>
<tr><td>-us</td><td>-ų</td><td>Vilnius → Vilnių</td></tr>
<tr><td>-is (fem.)</td><td>-į</td><td>pilis → pilį</td></tr>
</tbody></table>
<p><b>Exceptions:</b> sesuo → seserį · duktė → dukterį · šuo → šunį · vanduo → vandenį.</p>
<p><b>Plural:</b> -ai → <b>-us</b> (Trakai → Trakus, draugai → draugus) · -ės → <b>-es</b> (Fabijoniškės → Fabijoniškes).</p>
<p><b>Prepositions with the accusative:</b> į, pas, aplink, per, prieš (before/ago), po (around, one by one).</p>`
  },
  {
    id: 'motion', chapter: 'c4', title: 'Motion verbs: į and pas', lessons: 'Lessons 8 and 9',
    html: `
<table class="tbl"><thead><tr><th></th><th>aš</th><th>tu</th><th>jis/ji</th><th>mes</th><th>jūs</th></tr></thead><tbody>
<tr><th>eiti (on foot)</th><td>einu</td><td>eini</td><td>eina</td><td>einame</td><td>einate</td></tr>
<tr><th>važiuoti (by vehicle)</th><td>važiuoju</td><td>važiuoji</td><td>važiuoja</td><td>važiuojame</td><td>važiuojate</td></tr>
<tr><th>skubėti (hurry)</th><td>skubu</td><td>skubi</td><td>skuba</td><td>skubame</td><td>skubate</td></tr>
<tr><th>vėluoti (be late)</th><td>vėluoju</td><td>vėluoji</td><td>vėluoja</td><td>vėluojame</td><td>vėluojate</td></tr>
<tr><th>susitikti (meet)</th><td>susitinku</td><td>susitinki</td><td>susitinka</td><td>susitinkame</td><td>susitinkate</td></tr>
</tbody></table>
<ul>
<li><b>Direction</b> needs a preposition + accusative. <b>Location</b> uses the locative with no preposition.</li>
<li><b>Į</b> + things/places: einu į banką, važiuoju į Vilnių.</li>
<li><b>Pas</b> + people: einu pas mamą, važiuoju pas gydytoją.</li>
<li><b>Exception:</b> going home = <b>namo</b> (no preposition). Not "į namą".</li>
<li>Kur susitinkame? → <i>Prie baro</i> (next to the bar) or <i>Bare</i> (at the bar).</li>
</ul>`
  },

  {
    id: 'nationalities', chapter: 'c2', title: 'Nationalities and languages', lessons: 'Lessons 4 and 5',
    html: `
<table class="tbl"><thead><tr><th>Jis yra…</th><th>Jis kalba…</th><th>Jis yra…</th><th>Jis kalba…</th></tr></thead><tbody>
<tr><td>anglas</td><td>angliškai</td><td>lietuvis</td><td>lietuviškai</td></tr>
<tr><td>danas</td><td>daniškai</td><td>portugalas</td><td>portugališkai</td></tr>
<tr><td>estas</td><td>estiškai</td><td>prancūzas</td><td>prancūziškai</td></tr>
<tr><td>ispanas</td><td>ispaniškai</td><td>rusas</td><td>rusiškai</td></tr>
<tr><td>italas</td><td>itališkai</td><td>suomis</td><td>suomiškai</td></tr>
<tr><td>japonas</td><td>japoniškai</td><td>švedas</td><td>švediškai</td></tr>
<tr><td>kinas</td><td>kiniškai</td><td>turkas</td><td>turkiškai</td></tr>
<tr><td>latvis</td><td>latviškai</td><td>vengras</td><td>vengriškai</td></tr>
<tr><td>lenkas</td><td>lenkiškai</td><td>vokietis</td><td>vokiškai</td></tr>
</tbody></table>
<ul>
<li>Nationalities are <b>not capitalised</b>. Aš esu vokietis. Ji yra amerikietė (from Amerika). Ji yra belgė (from Belgija).</li>
<li>Kokia tavo tautybė? → Aš esu …</li>
<li>Useful: Prašom pakartoti · Prašom kalbėti lėčiau · Truputį = a little · Taip pat = also</li>
</ul>`
  },
  {
    id: 'verbs', chapter: 'c2', title: 'Present-tense verbs', lessons: 'Lessons 4, 6, 10, 12, 19',
    html: `
<table class="tbl"><thead><tr><th></th><th>aš</th><th>tu</th><th>jis/ji, jie/jos</th><th>mes</th><th>jūs</th></tr></thead><tbody>
<tr><th>kalbėti</th><td>kalbu</td><td>kalbi</td><td>kalba</td><td>kalbame</td><td>kalbate</td></tr>
<tr><th>suprasti</th><td>suprantu</td><td>supranti</td><td>supranta</td><td>suprantame</td><td>suprantate</td></tr>
<tr><th>gyventi</th><td>gyvenu</td><td>gyveni</td><td>gyvena</td><td>gyvename</td><td>gyvenate</td></tr>
<tr><th>dirbti</th><td>dirbu</td><td>dirbi</td><td>dirba</td><td>dirbame</td><td>dirbate</td></tr>
<tr><th>studijuoti</th><td>studijuoju</td><td>studijuoji</td><td>studijuoja</td><td>studijuojame</td><td>studijuojate</td></tr>
<tr><th>sportuoti</th><td>sportuoju</td><td>sportuoji</td><td>sportuoja</td><td>sportuojame</td><td>sportuojate</td></tr>
<tr><th>atostogauti</th><td>atostogauju</td><td>atostogauji</td><td>atostogauja</td><td>atostogaujame</td><td>atostogaujate</td></tr>
<tr><th>vaikščioti</th><td>vaikščioju</td><td>vaikščioji</td><td>vaikščioja</td><td>vaikščiojame</td><td>vaikščiojate</td></tr>
<tr><th>sėdėti</th><td>sėdžiu</td><td>sėdi</td><td>sėdi</td><td>sėdime</td><td>sėdite</td></tr>
<tr><th>stovėti</th><td>stoviu</td><td>stovi</td><td>stovi</td><td>stovime</td><td>stovite</td></tr>
<tr><th>mylėti</th><td>myliu</td><td>myli</td><td>myli</td><td>mylime</td><td>mylite</td></tr>
<tr><th>turėti</th><td>turiu</td><td>turi</td><td>turi</td><td>turime</td><td>turite</td></tr>
<tr><th>žiūrėti</th><td>žiūriu</td><td>žiūri</td><td>žiūri</td><td>žiūrime</td><td>žiūrite</td></tr>
<tr><th>mėgti</th><td>mėgstu</td><td>mėgsti</td><td>mėgsta</td><td>mėgstame</td><td>mėgstate</td></tr>
<tr><th>gerti</th><td>geriu</td><td>geri</td><td>geria</td><td>geriame</td><td>geriate</td></tr>
<tr><th>valgyti</th><td>valgau</td><td>valgai</td><td>valgo</td><td>valgome</td><td>valgote</td></tr>
<tr><th>norėti</th><td>noriu</td><td>nori</td><td>nori</td><td>norime</td><td>norite</td></tr>
<tr><th>žinoti</th><td>žinau</td><td>žinai</td><td>žino</td><td>žinome</td><td>žinote</td></tr>
<tr><th>daryti</th><td>darau</td><td>darai</td><td>daro</td><td>darome</td><td>darote</td></tr>
<tr><th>imti</th><td>imu</td><td>imi</td><td>ima</td><td>imame</td><td>imate</td></tr>
</tbody></table>
<p>The he/she and they forms are always identical. Negate with <b>ne-</b>.</p>`
  },

  {
    id: 'numbers', chapter: 'c3', title: 'Numbers', lessons: 'Lessons 7 and 14',
    html: `
<table class="tbl"><tbody>
<tr><td>0 nulis</td><td>1 vienas / viena</td><td>2 du / dvi</td><td>3 trys</td></tr>
<tr><td>4 keturi / keturios</td><td>5 penki / penkios</td><td>6 šeši / šešios</td><td>7 septyni / septynios</td></tr>
<tr><td>8 aštuoni / aštuonios</td><td>9 devyni / devynios</td><td>10 dešimt</td><td>11 vienuolika</td></tr>
<tr><td>12 dvylika</td><td>13 trylika</td><td>14 keturiolika</td><td>15 penkiolika</td></tr>
<tr><td>16 šešiolika</td><td>17 septyniolika</td><td>18 aštuoniolika</td><td>19 devyniolika</td></tr>
<tr><td>20 dvidešimt</td><td>30 trisdešimt</td><td>40 keturiasdešimt</td><td>50 penkiasdešimt</td></tr>
<tr><td>60 šešiasdešimt</td><td>70 septyniasdešimt</td><td>80 aštuoniasdešimt</td><td>90 devyniasdešimt</td></tr>
<tr><td>100 šimtas</td><td>200 du šimtai</td><td>300 trys šimtai</td><td>45 keturiasdešimt penki</td></tr>
<tr><td>101 šimtas vienas</td><td>116 šimtas šešiolika</td><td>205 du šimtai penki</td><td></td></tr>
</tbody></table>
<ul>
<li>The feminine forms go with feminine nouns: du broliai, dvi seserys.</li>
<li>Phone and email: Koks tavo telefono numeris? · elektroninio pašto adresas · @ = eta · . = taškas · - = brūkšnys · _ = žemas brūkšnys</li>
</ul>`
  },
  {
    id: 'days', chapter: 'c4', title: 'Days, seasons and frequency', lessons: 'Lessons 8, 9, 10 and 12',
    html: `
<table class="tbl"><thead><tr><th>Day</th><th>"On" (accusative)</th></tr></thead><tbody>
<tr><td>pirmadienis (Mon)</td><td>pirmadienį</td></tr>
<tr><td>antradienis (Tue)</td><td>antradienį</td></tr>
<tr><td>trečiadienis (Wed)</td><td>trečiadienį</td></tr>
<tr><td>ketvirtadienis (Thu)</td><td>ketvirtadienį</td></tr>
<tr><td>penktadienis (Fri)</td><td>penktadienį</td></tr>
<tr><td>šeštadienis (Sat)</td><td>šeštadienį</td></tr>
<tr><td>sekmadienis (Sun)</td><td>sekmadienį</td></tr>
<tr><td>savaitgalis (weekend)</td><td>savaitgalį</td></tr>
</tbody></table>
<ul>
<li>Times of day: rytas → <b>rytą</b>, vakaras → <b>vakare</b>, naktis → <b>naktį</b>, diena = day.</li>
<li>Seasons "in": žiema → žiemą · pavasaris → pavasarį · vasara → vasarą · ruduo → rudenį.</li>
<li>Kada? šiandien (today), rytoj (tomorrow), poryt (the day after tomorrow), užporyt (in three days), kitą savaitę (next week), kitą mėnesį (next month), visada (always), dažnai (often), kartais (sometimes), retai (rarely), niekada (never), kasdien (every day).</li>
<li><b>Niekada</b> is always followed by a negated verb: Niekada nedirbu.</li>
<li>Po to = after that · kartu = together · toli = far · arti = near · paprastai = usually · lapkritis = November · gruodis = December.</li>
</ul>`
  },
  {
    id: 'clock', chapter: 'c4', title: 'Telling the time', lessons: 'Lesson 10',
    html: `
<p><b>Kelinta dabar valanda?</b> → <i>Dabar yra penkta valanda.</i> Hours are feminine ordinals.</p>
<table class="tbl"><tbody>
<tr><td>1 pirma</td><td>2 antra</td><td>3 trečia</td><td>4 ketvirta</td></tr>
<tr><td>5 penkta</td><td>6 šešta</td><td>7 septinta</td><td>8 aštunta</td></tr>
<tr><td>9 devinta</td><td>10 dešimta</td><td>11 vienuolikta</td><td>12 dvylikta</td></tr>
<tr><td>13 trylikta</td><td>14 keturiolikta</td><td>15 penkiolikta</td><td>16 šešiolikta</td></tr>
<tr><td>17 septyniolikta</td><td>18 aštuoniolikta</td><td>19 devyniolikta</td><td>20 dvidešimta</td></tr>
<tr><td>21 dvidešimt pirma</td><td>22 dvidešimt antra</td><td>23 dvidešimt trečia</td><td>24 dvidešimt ketvirta</td></tr>
</tbody></table>
<ul>
<li><b>Kelintą valandą?</b> (at what time) uses the accusative: <i>Susitinkame trečią valandą.</i></li>
<li><b>Half hours:</b> pusė + genitive of the <i>next</i> hour. 11:30 = pusė dvyliktos · 12:30 = pusė tryliktos · 14:30 = pusė penkioliktos · 7:30 = pusė aštuntos. "At 7:30": susitinkame <b>pusę</b> aštuntos.</li>
<li>Prieš pietus = a.m. · po pietų = p.m. · valanda = hour · pusė = half.</li>
</ul>`
  },

  {
    id: 'family', chapter: 'c5', title: 'Family vocabulary', lessons: 'Lesson 12',
    html: `
<table class="tbl"><tbody>
<tr><td>šeima — family</td><td>tėvai — parents</td></tr>
<tr><td>tėvas / tėtis — father / dad</td><td>motina / mama — mother / mum</td></tr>
<tr><td>vaikas — child</td><td>duktė — daughter</td></tr>
<tr><td>sūnus — son</td><td>žmona — wife</td></tr>
<tr><td>vyras — husband, man</td><td>sesuo — sister</td></tr>
<tr><td>brolis — brother</td><td>senelis — grandfather</td></tr>
<tr><td>senelė / močiutė — grandmother</td><td>anūkas / anūkė — grandson / granddaughter</td></tr>
<tr><td>teta — aunt</td><td>dėdė — uncle</td></tr>
<tr><td>pusbrolis / pusseserė — cousin (m / f)</td><td>dukterėčia — niece</td></tr>
<tr><td>giminės — relatives</td><td>žmogus — person</td></tr>
<tr><td>moteris — woman</td><td>vaikinas / mergina — young man / woman (boyfriend / girlfriend)</td></tr>
<tr><td>berniukas / mergaitė — boy / girl</td><td>mokinys / mokinė — pupil (m / f)</td></tr>
<tr><td>katė — cat · šuo — dog</td><td>naminis gyvūnas — pet</td></tr>
</tbody></table>
<ul>
<li>Status: vedęs (married man) · ištekėjusi (married woman) · išsiskyręs / išsiskyrusi (divorced) · miręs / mirusi (deceased).</li>
<li>Šis / ši = this (m / f) · šie / šios = these (m / f).</li>
<li>Hobbies: muzika, literatūra, sportas, teatras.</li>
</ul>`
  },
  {
    id: 'svo', chapter: 'c5', title: 'Verbs with objects: accusative or genitive', lessons: 'Lessons 12, 13 and 19',
    html: `
<p>Mylėti, turėti, žiūrėti, mėgti, gerti, valgyti, žinoti and daryti need an object (<i>ką?</i>).</p>
<ul>
<li><b>Positive</b> → accusative (ką?): Aš turiu telefon<b>ą</b>.</li>
<li><b>Negative</b> → genitive (ko?): Aš neturiu telefon<b>o</b>.</li>
<li>Mylėti is only for people, your country and pets.</li>
<li>Žiūrėti + accusative for screens (filmą, televizorių). Žiūrėti <b>į</b> + accusative for looking at a person or picture.</li>
</ul>
<table class="tbl"><thead><tr><th>Nominative</th><th>Genitive (ko?)</th><th>Accusative (ką?)</th></tr></thead><tbody>
<tr><td>vyras</td><td>vyro</td><td>vyrą</td></tr>
<tr><td>brolis</td><td>brolio</td><td>brolį</td></tr>
<tr><td>mama</td><td>mamos</td><td>mamą</td></tr>
<tr><td>senelė</td><td>senelės</td><td>senelę</td></tr>
<tr><td>sūnus</td><td>sūnaus</td><td>sūnų</td></tr>
<tr><td>duktė</td><td>dukters</td><td>dukterį</td></tr>
<tr><td>sesuo</td><td>sesers</td><td>seserį</td></tr>
<tr><td>šuo</td><td>šuns</td><td>šunį</td></tr>
<tr><td>tiesa</td><td>tiesos</td><td>tiesą</td></tr>
</tbody></table>`
  },
  {
    id: 'plural', chapter: 'c5', title: 'Plural nouns and numbers', lessons: 'Lesson 14',
    html: `
<table class="tbl"><thead><tr><th>Singular</th><th>Plural</th><th>Example</th></tr></thead><tbody>
<tr><td>-as</td><td>-ai</td><td>tėvas → tėvai</td></tr>
<tr><td>-is, -ys</td><td>-iai</td><td>brolis → broliai · mokinys → mokiniai</td></tr>
<tr><td>-a</td><td>-os</td><td>mama → mamos</td></tr>
<tr><td>-ė</td><td>-ės</td><td>giminė → giminės</td></tr>
<tr><td>-is (fem.)</td><td>-ys</td><td>moteris → moterys</td></tr>
<tr><td>-us</td><td>-ūs; -ius → -iai</td><td>sūnus → sūnūs · profesorius → profesoriai</td></tr>
<tr><td>šuo, sesuo, duktė</td><td>-ys</td><td>šunys · seserys · dukterys</td></tr>
</tbody></table>
<p>After 2–9 the noun is plural: du broliai, dvi seserys. Feminine numbers: vienas/viena, du/dvi, keturi/keturios, penki/penkios, šeši/šešios, septyni/septynios, aštuoni/aštuonios, devyni/devynios.</p>`
  },
  {
    id: 'seewatch', chapter: 'c5', title: 'Matyti or žiūrėti (see or watch)', lessons: 'Lesson 15',
    html: `
<table class="tbl"><thead><tr><th></th><th>aš</th><th>tu</th><th>jis/ji, jie/jos</th><th>mes</th><th>jūs</th></tr></thead><tbody>
<tr><th>matyti — to see</th><td>matau</td><td>matai</td><td>mato</td><td>matome</td><td>matote</td></tr>
<tr><th>žiūrėti — to watch, look</th><td>žiūriu</td><td>žiūri</td><td>žiūri</td><td>žiūrime</td><td>žiūrite</td></tr>
</tbody></table>
<ul>
<li><b>Matyti</b> = to see. It just happens, or you are able to: <i>Aš matau tavo brolį. Iš čia aš matau jūrą. Senelė blogai mato. Matai? Čia mano senelė.</i></li>
<li><b>Žiūrėti</b> = to watch, to look, on purpose: <i>Senelis žiūri televizorių. Mes žiūrime filmą.</i></li>
<li>Looking at a person or a thing: <b>žiūrėti į</b> + accusative: <i>Vaikai žiūri į mamą. Aš žiūriu į nuotrauką.</i> Matyti never takes į: <i>Aš matau brolį.</i></li>
<li>Imperative: <b>Žiūrėk!</b> (tu) · <b>Žiūrėkite!</b> (jūs) = Look! <i>Žiūrėk, čia mano šeima.</i></li>
<li>English "see a film" is <b>žiūrėti filmą</b> in Lithuanian.</li>
<li>Negative → genitive: <i>nematau katės</i>, <i>nežiūri televizoriaus</i>.</li>
<li>Quick test: if you could add "on purpose" or "for an hour", use <b>žiūrėti</b>.</li>
</ul>`
  },
  {
    id: 'caseforms', chapter: 'c5', title: 'Cases in the singular and plural', lessons: 'Lessons 6, 9 and 14',
    html: `
<p>First ask the question, then check the number: <b>singular</b> (one) or <b>plural</b> (more)?</p>
<ul>
<li><b>Kas?</b> the subject; after 2–9</li>
<li><b>Ko?</b> after iš, prie, be, po; after a negative verb; after norėti</li>
<li><b>Ką?</b> after į, pas; the object of turėti, mėgti, valgyti…</li>
<li><b>Kur?</b> where it is, no preposition</li>
</ul>
<p><b>Singular</b></p>
<table class="tbl"><thead><tr><th></th><th>Kas?</th><th>Ko?</th><th>Ką?</th><th>Kur?</th></tr></thead><tbody>
<tr><th colspan="5"><small>masculine</small></th></tr>
<tr><th>-as</th><td>bank<b>as</b></td><td>bank<b>o</b></td><td>bank<b>ą</b></td><td>bank<b>e</b></td></tr>
<tr><th>-is</th><td>sūr<b>is</b></td><td>sūr<b>io</b></td><td>sūr<b>į</b></td><td>sūr<b>yje</b></td></tr>
<tr><th>-ys</th><td>mokin<b>ys</b></td><td>mokin<b>io</b></td><td>mokin<b>į</b></td><td>mokin<b>yje</b></td></tr>
<tr><th>-us</th><td>sūn<b>us</b></td><td>sūn<b>aus</b></td><td>sūn<b>ų</b></td><td>sūn<b>uje</b></td></tr>
<tr><th colspan="5"><small>feminine</small></th></tr>
<tr><th>-a</th><td>kav<b>a</b></td><td>kav<b>os</b></td><td>kav<b>ą</b></td><td>kav<b>oje</b></td></tr>
<tr><th>-ė</th><td>kavin<b>ė</b></td><td>kavin<b>ės</b></td><td>kavin<b>ę</b></td><td>kavin<b>ėje</b></td></tr>
<tr><th>-is</th><td>stot<b>is</b></td><td>stot<b>ies</b></td><td>stot<b>į</b></td><td>stot<b>yje</b></td></tr>
</tbody></table>
<p><b>Plural</b></p>
<table class="tbl"><thead><tr><th></th><th>Kas?</th><th>Ko?*</th><th>Ką?</th><th>Kur?</th></tr></thead><tbody>
<tr><th colspan="5"><small>masculine</small></th></tr>
<tr><th>-ai</th><td>bank<b>ai</b></td><td>bank<b>ų</b></td><td>bank<b>us</b></td><td>bank<b>uose</b></td></tr>
<tr><th>-iai</th><td>brol<b>iai</b></td><td>brol<b>ių</b></td><td>brol<b>ius</b></td><td>brol<b>iuose</b></td></tr>
<tr><th>-ūs</th><td>sūn<b>ūs</b></td><td>sūn<b>ų</b></td><td>sūn<b>us</b></td><td>sūn<b>uose</b></td></tr>
<tr><th colspan="5"><small>feminine</small></th></tr>
<tr><th>-os</th><td>mam<b>os</b></td><td>mam<b>ų</b></td><td>mam<b>as</b></td><td>mam<b>ose</b></td></tr>
<tr><th>-ės</th><td>kavin<b>ės</b></td><td>kavin<b>ių</b></td><td>kavin<b>es</b></td><td>kavin<b>ėse</b></td></tr>
<tr><th>-ys</th><td>žuv<b>ys</b></td><td>žuv<b>ų</b></td><td>žuv<b>is</b></td><td>žuv<b>yse</b></td></tr>
</tbody></table>
<p><small>* The plural <i>ko?</i> is chapter 8 (not in the test). A few feminine -is nouns take -ių: stotis → stočių. Masculine -is and -ys both make -iai in the plural: brolis → broliai, mokinys → mokiniai.</small></p>
<p><b>The weird ones.</b> Only the <i>kas?</i> form hides the middle; every other form shows it: vanduo → <b>vanden</b>-, šuo → <b>šun</b>-, sesuo → <b>seser</b>-, duktė → <b>dukter</b>-, mėnuo → <b>mėnes</b>-.</p>
<table class="tbl"><thead><tr><th>Kas?</th><th>Ko?</th><th>Ką?</th><th>Kas?<br>(plural)</th><th>Ką?<br>(plural)</th></tr></thead><tbody>
<tr><td>vanduo<br><small>water</small></td><td>vandens</td><td>vandenį</td><td>–</td><td>–</td></tr>
<tr><td>šuo<br><small>dog</small></td><td>šuns</td><td>šunį</td><td>šunys</td><td>šunis</td></tr>
<tr><td>sesuo<br><small>sister</small></td><td>sesers</td><td>seserį</td><td>seserys</td><td>seseris</td></tr>
<tr><td>duktė<br><small>daughter</small></td><td>dukters</td><td>dukterį</td><td>dukterys</td><td>dukteris</td></tr>
<tr><td>mėnuo<br><small>month</small></td><td>mėnesio</td><td>mėnesį</td><td>mėnesiai</td><td>mėnesius</td></tr>
<tr><td>žmogus<br><small>person</small></td><td>žmogaus</td><td>žmogų</td><td>žmonės</td><td>žmones</td></tr>
</tbody></table>
<ul>
<li>"Šuo, sesuo, vanduo, mėnuo: the -uo hides a secret: <b>n</b>, <b>er</b>, <b>en</b>, <b>es</b>."</li>
<li>After the hidden middle, šun-, seser-, dukter- and vanden- take the endings of <i>moteris</i>: <b>-s</b> (ko?), <b>-į</b> (ką?), <b>-ys</b>, <b>-is</b> (plural). <i>Mėnuo</i> takes the <i>brolis</i> endings instead.</li>
<li><i>Žmogus</i> changes word in the plural: one žmogus, many <b>žmonės</b>.</li>
</ul>
<p><b>Aš turiu / aš matau + ką?</b> The number takes the accusative too: <i>du / dvi</i> (no change), <i>tris</i>, <i>keturis / keturias</i>, <i>penkis / penkias</i>, <i>šešis / šešias</i>, <i>septynis / septynias</i>, <i>aštuonis / aštuonias</i>, <i>devynis / devynias</i>. So: <i>Turiu du brolius ir tris seseris. Matau penkias bandeles.</i></p>
<p>Some place names are always plural: <i>Trakai</i>, <i>Šiauliai</i>, <i>Fabijoniškės</i>. So: <i>Gyvenu Trakuose. Važiuoju į Trakus.</i></p>`
  },

  {
    id: 'adjectives', chapter: 'c6', title: 'Adjectives and comparison', lessons: 'Lessons 16, 17 and 18',
    html: `
<table class="tbl"><thead><tr><th></th><th>Masculine</th><th>Feminine</th></tr></thead><tbody>
<tr><td>-as / -a</td><td>geras, aukštas, jaunas</td><td>gera, aukšta, jauna</td></tr>
<tr><td>-us / -i</td><td>gražus, įdomus, tylus</td><td>graži, įdomi, tyli</td></tr>
<tr><td>-is / -ė</td><td>didelis, vidurinis</td><td>didelė, vidurinė</td></tr>
</tbody></table>
<table class="tbl"><thead><tr><th>Singular → plural</th><th>Masculine</th><th>Feminine</th></tr></thead><tbody>
<tr><td>-as → -i / -a → -os</td><td>geras → geri</td><td>gera → geros</td></tr>
<tr><td>-us → -ūs / -i → -ios</td><td>tylus → tylūs</td><td>graži → gražios</td></tr>
<tr><td>-is → -iai / -ė → -ės</td><td>vidurinis → viduriniai (but didelis → dideli)</td><td>vidurinė → vidurinės</td></tr>
</tbody></table>
<ul>
<li><b>Comparative:</b> jaun-as → jaun<b>esnis</b> / jaun<b>esnė</b> (younger); vyresnis / vyresnė (older). Pattern: jaunesnis <b>už</b> + accusative.</li>
<li><b>Superlative:</b> jauniausias / jauniausia (youngest); vyriausias / vyriausia (oldest).</li>
<li>Vocabulary: aukštas tall · žemas short · draugiškas friendly · geras kind/good · jaunas young · senas old · linksmas cheerful · liūdnas sad · mažas small · mielas cute · protingas smart · gražus beautiful · įdomus interesting · malonus nice · puikus excellent · šviesus blond/light · tamsus dark · didelis big · tylus quiet · triukšmingas noisy · piktas angry · rimtas serious · laimingas happy.</li>
</ul>`
  },
  {
    id: 'possessives', chapter: 'c5', title: 'Possessives and "this / that"', lessons: 'Lessons 12 and 16',
    html: `
<table class="tbl"><tbody>
<tr><th>aš</th><td>mano</td><th>mes</th><td>mūsų</td></tr>
<tr><th>tu</th><td>tavo</td><th>jūs</th><td>jūsų</td></tr>
<tr><th>jis</th><td>jo</td><th>jie</th><td>jų</td></tr>
<tr><th>ji</th><td>jos</td><th>jos (pl.)</th><td>jų</td></tr>
</tbody></table>
<p>Possessives <b>never change</b>: Mano brolis, mano sesuo, mano tėvai.</p>
<table class="tbl"><thead><tr><th></th><th>Masc.</th><th>Fem.</th></tr></thead><tbody>
<tr><td>this</td><td>šis</td><td>ši</td></tr>
<tr><td>these</td><td>šie</td><td>šios</td></tr>
<tr><td>that</td><td>tas</td><td>ta</td></tr>
<tr><td>those</td><td>tie</td><td>tos</td></tr>
</tbody></table>`
  },

  {
    id: 'likes', chapter: 'c7', title: 'Patikti, mėgti, norėti', lessons: 'Lessons 19, 20 and 21',
    html: `
<p><b>Patikti</b> (to like): <i>Kam? patinka kas?</i></p>
<table class="tbl"><tbody>
<tr><th>aš → man</th><td>mes → mums</td><th>tu → tau</th><td>jūs → jums</td></tr>
<tr><th>jis → jam</th><td>jie → jiems</td><th>ji → jai</th><td>jos → joms</td></tr>
</tbody></table>
<ul>
<li>Man patinka duona. Ar jums patinka arbata?</li>
<li><b>Mėgti</b> + accusative: Aš mėgstu žuvį, kavą, medų, arbatą, pyragą, sūrį. Negative → genitive: Aš nemėgstu grietinės.</li>
<li>Patinka can be a first impression; <b>mėgti</b> means you consistently like it.</li>
<li><b>Norėti</b> + genitive: Aš noriu kavos, vandens, torto. Tomas nori sumuštinio ir arbatos.</li>
<li>Gerti / valgyti: positive → accusative (geriu kavą, valgau duoną); negative → genitive (negeriu kavos, nevalgau duonos). Vanduo: vandens (gen.), vandenį (acc.).</li>
<li>Meals: pusryčiauti (breakfast), pietauti (dinner), vakarieniauti (supper). Rytą mes valgome košę.</li>
</ul>`
  },
  {
    id: 'imperative', chapter: 'c7', title: 'Imperative and "some / one"', lessons: 'Lessons 20, 21 and 22',
    html: `
<table class="tbl"><thead><tr><th>Verb</th><th>tu</th><th>mes (let's)</th><th>jūs</th></tr></thead><tbody>
<tr><td>paduoti</td><td>paduok</td><td>paduokime</td><td>paduokite</td></tr>
<tr><td>ragauti</td><td>ragauk</td><td>ragaukime</td><td>ragaukite</td></tr>
<tr><td>imti</td><td>imk</td><td>imkime</td><td>imkite</td></tr>
<tr><td>įdėti</td><td>įdėk</td><td>įdėkime</td><td>įdėkite</td></tr>
<tr><td>įpilti</td><td>įpilk</td><td>įpilkime</td><td>įpilkite</td></tr>
<tr><td>gerti</td><td>gerk</td><td>gerkime</td><td>gerkite</td></tr>
<tr><td>valgyti</td><td>valgyk</td><td>valgykime</td><td>valgykite</td></tr>
<tr><td>eiti</td><td>eik</td><td>eikime</td><td>eikite</td></tr>
<tr><td>važiuoti</td><td>važiuok</td><td>važiuokime</td><td>važiuokite</td></tr>
<tr><td>studijuoti</td><td>studijuok</td><td>studijuokime</td><td>studijuokite</td></tr>
<tr><td>būti</td><td>būk</td><td>būkime</td><td>būkite</td></tr>
</tbody></table>
<p>Pattern: drop <b>-ti</b>, add <b>-k</b> (tu), <b>-kime</b> (mes), <b>-kite</b> (jūs). Start with a vocative: <i>Andriau, imk pyrago!</i></p>
<p><b>Genitive or accusative?</b></p>
<ul>
<li><b>Genitive</b> = an indefinite amount, "some", of something you can divide (food, drink): Andriau, paduok <b>pyrago</b>. Imk <b>picos</b>.</li>
<li><b>Accusative</b> = the whole thing or a precise number: Marija, imk <b>bandelę</b> (one). Imkite dar <b>vieną</b> sumuštinį.</li>
<li>You would not use the "some" genitive with something you cannot divide, like a book.</li>
</ul>
<p>The prefix <b>į-</b> adds "in": deda (puts) → įdeda (puts in); pila (pours) → įpila (pours in).</p>
<p><b>Prašom</b> when you offer something:</p>
<ul>
<li><b>Prašom + ko?</b> (genitive): <i>Prašom torto! Prašom arbatos!</i> The genitive leaves the amount open, so the guest takes as much as they like.</li>
<li><b>Prašom + infinitive</b>: <i>Prašom valgyti! Prašom gerti!</i></li>
</ul>`
  },
  {
    id: 'foodvocab', chapter: 'c7', title: 'Food, meals and market words', lessons: 'Lessons 20, 21 and 22',
    html: `
<table class="tbl"><tbody>
<tr><td>duona — bread</td><td>kumpis — ham</td><td>mėsa — meat</td></tr>
<tr><td>vanduo — water</td><td>kiauliena — pork</td><td>vištiena — chicken</td></tr>
<tr><td>medus — honey</td><td>žuvis — fish</td><td>kava — coffee</td></tr>
<tr><td>arbata — tea</td><td>pyragas — cake, pie</td><td>sūris — cheese</td></tr>
<tr><td>tortas — cake (torte)</td><td>pienas — milk</td><td>varškė — cottage cheese</td></tr>
<tr><td>košė — porridge</td><td>grietinė — sour cream</td><td>spurga — doughnut</td></tr>
<tr><td>sumuštinis — sandwich</td><td>bandelė — bun</td><td>kiaušinis — egg</td></tr>
<tr><td>sultys — juice</td><td>šokoladas — chocolate</td><td>saldainiai — sweets</td></tr>
</tbody></table>
<ul>
<li>virtas boiled · keptas roast/baked · sotus full (not hungry) · alkanas hungry.</li>
<li>Verbs: valgyti eat · gerti drink · ragauti taste · imti take · paduoti pass · įdėti put in · įpilti pour in.</li>
<li>Market: turgus · pardavėjas / pardavėja seller · gabaliukas, gabalėlis piece · kilogramas · maišelis bag · kaina price · euras · centas · sriuba soup · salotos salad.</li>
<li><b>Daržovės</b> (vegetables): agurkas cucumber · baklažanas aubergine · burokėlis beetroot · bulvė potato · cukinija courgette · česnakas garlic · kopūstas cabbage · moliūgas pumpkin · morka carrot · pomidoras tomato · pupelės beans · svogūnas onion · žirniai peas.</li>
<li><b>Vaisiai</b> (fruit): apelsinas orange · bananas · citrina lemon · kriaušė pear · obuolys apple. <b>Uogos</b> (berries): avietės raspberries · braškės strawberries · serbentai currants · vynuogės grapes · vyšnios cherries. Riešutai nuts.</li>
<li><b>Prieskoniai</b> (spices and herbs, usually plural): bazilikai basil · kmynai caraway · krapai dill · lauro lapai bay leaves · mėtos mint · petražolės parsley · pipirai pepper · raudonėliai oregano.</li>
<li>Flavours: saldus / saldi sweet · rūgštus / rūgšti sour · šviežias fresh · senas stale · riebus / riebi fatty · rūkytas smoked · žalias raw.</li>
<li>Colours: baltas white · geltonas yellow · mėlynas blue · raudonas red · žalias green (žalias is also "raw").</li>
<li>Verbs: daryti, daro <i>ką?</i> do, make · kepti, kepa <i>ką?</i> fry, bake · virti, <b>verda</b> <i>ką?</i> boil, cook · duoti, duoda <i>ką? ko?</i> give · pirkti, <b>perka</b> <i>ką? ko?</i> buy. With <i>ko?</i> it means "some": <i>Perku sūrio.</i> A piece of: <i>gabaliukas pyrago</i>.</li>
<li>More words: skanus / skani tasty · valgykla canteen · miškas forest · darbo diena working day · girdėti to hear.</li>
</ul>
<p><b>At the table</b></p>
<table class="tbl"><tbody>
<tr><td>Skanaus! (enjoy your meal)</td><td>Ačiū, ir tau! / Ačiū, ir jums!</td></tr>
<tr><td>Ar skanu? (is it tasty?)</td><td>Labai skanu!</td></tr>
<tr><td>Ačiū, buvo labai skanu!</td><td>Į sveikatą! (you're welcome)</td></tr>
<tr><td>Gal įpilti arbatos?</td><td>Įpilk! / Ačiū, ne.</td></tr>
<tr><td>Imk sumuštinį!</td><td>Ačiū, aš nealkanas / nealkana.</td></tr>
<tr><td>Tavo pyragas labai skanus.</td><td>Ačiū, malonu girdėti!</td></tr>
</tbody></table>
<p><i>Skanu</i> (with no noun) means "it is tasty"; with a noun the adjective agrees: <i>pyragas skanus</i>, <i>sriuba skani</i>.</p>`
  },
  {
    id: 'future', chapter: 'c8', title: 'Future tense', lessons: 'Lesson 22',
    html: `
<p>Take the stem, add <b>-s-</b>, then the ending: <b>-iu, -i, -(nothing), -ime, -ite</b>. Eiti:</p>
<table class="tbl"><tbody>
<tr><th>aš</th><td>ei<b>siu</b></td><th>mes</th><td>ei<b>sime</b></td></tr>
<tr><th>tu</th><td>ei<b>si</b></td><th>jūs</th><td>ei<b>site</b></td></tr>
<tr><th>jis, ji</th><td>ei<b>s</b></td><th>jie, jos</th><td>ei<b>s</b></td></tr>
</tbody></table>
<table class="tbl"><thead><tr><th>Verb</th><th>aš</th><th>jis / jie</th></tr></thead><tbody>
<tr><td>eiti</td><td>eisiu</td><td>eis</td></tr>
<tr><td>daryti</td><td>darysiu</td><td>darys</td></tr>
<tr><td>valgyti</td><td>valgysiu</td><td>valgys</td></tr>
<tr><td>kepti</td><td>kepsiu</td><td>keps</td></tr>
<tr><td>virti</td><td>virsiu</td><td>virs</td></tr>
<tr><td>duoti</td><td>duosiu</td><td>duos</td></tr>
<tr><td>imti</td><td>imsiu</td><td>ims</td></tr>
<tr><td>pirkti</td><td>pirksiu</td><td>pirks</td></tr>
<tr><td>studijuoti</td><td>studijuosiu</td><td>studijuos</td></tr>
<tr><td>važiuoti</td><td>važiuosiu</td><td>važiuos</td></tr>
<tr><td>būti</td><td>būsiu</td><td><b>bus</b></td></tr>
</tbody></table>
<ul>
<li>The stem is the infinitive without <b>-ti</b>: ei-ti → <b>eis</b>iu, kep-ti → <b>keps</b>iu. Verbs in <b>-yti</b> keep the y (valgy<b>s</b>iu); verbs in <b>-uoti</b> keep uo (važiuo<b>s</b>iu).</li>
<li>Jis, ji, jie and jos share one form, ending in <b>-s</b>: <i>Rytoj jis eis, jie eis.</i></li>
<li><b>Būti</b> is irregular: jis / jie <b>bus</b> (not "būs").</li>
<li>Virti and pirkti keep their infinitive stem in the future (virsiu, pirksiu), unlike the present (verdu, perku).</li>
</ul>
<p><b>When?</b> <i>rytoj</i> (tomorrow), <i>poryt</i> (the day after tomorrow), <i>užporyt</i> (in three days) never change. <b>Kitą</b> + accusative: <i>kitą sekmadienį</i> (next Sunday), <i>kitą savaitę</i> (next week), <i>kitą mėnesį</i> (next month).</p>`
  }
];
