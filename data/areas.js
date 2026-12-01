/* The two exam groups and their areas. Every question and exercise item carries one group id and one area id.
   Pronunciation and spelling live under Gramatika as "Sounds and spelling". */
window.LT_GROUP_DEFS = [
  { id: 'zodynas', title: 'Žodynas', en: 'vocabulary' },
  { id: 'gramatika', title: 'Gramatika', en: 'grammar' }
];

window.LT_AREAS = [
  { id: 'phrases', group: 'zodynas', title: 'Phrases and greetings', desc: 'greetings, polite phrases, small talk' },
  { id: 'numbers', group: 'zodynas', title: 'Numbers', desc: 'counting, tens and hundreds, the hour' },
  { id: 'time', group: 'zodynas', title: 'Time words', desc: 'days, seasons, months, how often' },
  { id: 'people', group: 'zodynas', title: 'Family and people', desc: 'family, people, nationalities and languages' },
  { id: 'adjectives', group: 'zodynas', title: 'Describing words', desc: 'adjectives and their opposites' },
  { id: 'food', group: 'zodynas', title: 'Food and market', desc: 'food, drinks, meals, the market' },
  { id: 'verbmeaning', group: 'zodynas', title: 'Verb meanings', desc: 'what common verbs mean' },

  { id: 'verbs', group: 'gramatika', title: 'Verbs', desc: 'būti / nebūti, present-tense endings, ne-, imperative' },
  { id: 'cases', group: 'gramatika', title: 'Cases', desc: 'vocative, genitive, locative, accusative, į or pas, after negatives' },
  { id: 'agreement', group: 'gramatika', title: 'Agreement and plurals', desc: 'gender, plural nouns and adjectives, numbers by gender, comparatives' },
  { id: 'pronouns', group: 'gramatika', title: 'Pronouns and questions', desc: 'personal and possessive pronouns, šis / tas, man patinka, koks / kokia' },
  { id: 'sentence', group: 'gramatika', title: 'Sentence building', desc: 'word order, ir / o / bet / arba / ar' },
  { id: 'sounds', group: 'gramatika', title: 'Sounds and spelling', desc: 'letters, sounds, marks on letters, capitals' }
];
