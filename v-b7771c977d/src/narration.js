// Everything the game says. One list: the game, the voice tools and docs/narration.md use it.
// A letter name is never spoken alone: the voice gets it right only inside a sentence.

// Words the voice reader gets wrong, given as the sounds it must say (IPA, ˈ before the
// stressed syllable). tools/voice.py swaps them in. Checked by ear by the owner.
export const SOUNDS = {
  'אלף': 'ʔˈalef', // not "elef", a thousand
  'בית': 'bˈet', // the letter, not "bayit", a house
  'הא': 'hˈe',
  'וו': 'vˈav',
  'חית': 'χˈet',
  'טית': 'tˈet',
  'יוד': 'jˈud',
  'למד': 'lˈamed', // not "lamad", he learned
  'מם': 'mˈem',
  'נון': 'nˈun',
  'סמך': 'sˈameχ',
  'פא': 'pˈe',
  'צדי': 'tsˈadi',
  'קוף': 'kˈuf',
  'ריש': 'ʁˈejʃ',
  'תו': 'tˈav',
  'זברה': 'zˈebʁa', // the reader guesses a different stress each time
};

// Letter, its name, and a word that starts with it.
export const LETTERS = [
  ['א', 'אלף', 'אריה'], ['ב', 'בית', 'בננה'], ['ג', 'גימל', 'גמל'], ['ד', 'דלת', 'דג'],
  ['ה', 'הא', 'הר'], ['ו', 'וו', 'ורד'], ['ז', 'זין', 'זברה'], ['ח', 'חית', 'חתול'],
  ['ט', 'טית', 'טרקטור'], ['י', 'יוד', 'יונה'], ['כ', 'כף', 'כלב'], ['ל', 'למד', 'לימון'],
  ['מ', 'מם', 'מים'], ['נ', 'נון', 'נר'], ['ס', 'סמך', 'סוס'], ['ע', 'עין', 'ענן'],
  ['פ', 'פא', 'פיל'], ['צ', 'צדי', 'ציפור'], ['ק', 'קוף', 'קשת'], ['ר', 'ריש', 'רכבת'],
  ['ש', 'שין', 'שמש'], ['ת', 'תו', 'תות'],
].map(([letter, name, word], i) => ({ letter, name, word, say: name, id: String(i + 1).padStart(2, '0') }));

export const letterInfo = (letter) => LETTERS.find((l) => l.letter === letter);

const NUMBERS = ['אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר'];

// id: [what is said, which voice]
const calm = (text) => ({ text, voice: 'calm' });
const teacher = (text) => ({ text, voice: 'teacher' });

export const CLIPS = {
  welcome: calm('ברוכים הבאים למשחקים עם חשבון ואותיות.'),
  choose: calm('במה נשחק היום?'),
  math: calm('חשבון.'),
  letters: calm('אותיות.'),
  book: calm('החוברת שלי.'),
  ...Object.fromEntries(NUMBERS.map((t, i) => [`n${i + 1}`, calm(`${t}.`)])),
  count: calm('כמה יש כאן? בואו נספור ביחד.'),
  matchNumber: calm('מתחו קו בין הקבוצה לבין המספר המתאים.'),
  more: calm('איפה יש יותר?'),
  sum: calm('כמה יש ביחד?'),
  matchLetter: calm('מתחו קו בין אותיות זהות.'),
  matchPicture: calm('מתחו קו בין האות לבין התמונה.'),
  ...Object.fromEntries(LETTERS.flatMap(({ id, say, word }) => [
    [`find${id}`, calm(`איפה האות ${say}? ${say}, כמו ${word}.`)],
    [`letter${id}`, calm(`${say}, כמו ${word}.`)],
    [`word${id}`, calm(`${word}.`)],
    [`first${id}`, calm(`באיזו אות מתחילה המילה ${word}?`)],
  ])),
  praise1: teacher('כל הכבוד!'),
  praise2: teacher('איזה יופי!'),
  praise3: teacher('נכון מאוד!'),
  praise4: teacher('הצלחתם!'),
  almost: calm('כמעט, בואו ננסה שוב.'),
  lookAgain: calm('בואו נסתכל שוב, לאט לאט.'),
  hint: calm('הנה רמז קטן.'),
  pageDone: teacher('סיימתם דף שלם! קיבלתם מדבקה!'),
  another: calm('רוצים עוד דף?'),
  bye: calm('להתראות, היה כיף לשחק ביחד.'),
};
