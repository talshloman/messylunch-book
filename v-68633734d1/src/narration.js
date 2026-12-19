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
  'בנו': 'bnˈu', // build! not "banu", they built
  'גררו': 'ɡiʁʁˈu', // drag!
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

const NUMBERS = ['אחת', 'שתיים', 'שלוש', 'ארבע', 'חמש', 'שש', 'שבע', 'שמונה', 'תשע', 'עשר',
  'אחת עשרה', 'שתים עשרה', 'שלוש עשרה', 'ארבע עשרה', 'חמש עשרה', 'שש עשרה', 'שבע עשרה', 'שמונה עשרה', 'תשע עשרה', 'עשרים'];
// 21 to 29: "twenty and one", and so on.
for (const one of NUMBERS.slice(0, 9)) NUMBERS.push(`עשרים ו${one}`);
const TENS = ['שלושים', 'ארבעים', 'חמישים', 'שישים', 'שבעים', 'שמונים', 'תשעים', 'מאה'];
// Numbers that have a clip: 1 to 29, and the tens up to 100.
export const hasNumber = (n) => (n >= 1 && n <= 29) || (n >= 30 && n <= 100 && n % 10 === 0);
// A number as it is said in a sum: feminine, as in "five and three".
export const numberWord = (n) => (n <= 29 ? NUMBERS[n - 1] : TENS[n / 10 - 3]);

// The two lessons: through the ten, and through the twenty. Each shows one plus and one minus.
// The sentences are made from the example numbers, so the clips and the pictures always agree.
export const LESSON_EXAMPLES = { ten: { base: 10, plus: [8, 5], minus: [13, 5] }, twenty: { base: 20, plus: [17, 5], minus: [23, 5] } };

// id: [what is said, which voice]
const calm = (text) => ({ text, voice: 'calm' });
const teacher = (text) => ({ text, voice: 'teacher' });

export const CLIPS = {
  welcome: calm('ברוכים הבאים למשחקים עם חשבון, אותיות, מבוכים ופאזלים.'),
  choose: calm('במה נשחק היום?'),
  math: calm('חשבון.'),
  letters: calm('אותיות.'),
  book: calm('החוברת שלי.'),
  mazes: calm('מבוכים.'),
  puzzles: calm('פאזלים.'),
  hello: calm('ברוכים הבאים!'),
  opsAsk: calm('מה נעשה היום?'),
  plus: calm('חיבור.'),
  minus: calm('חיסור.'),
  bothOps: calm('או שניהם.'),
  play: calm('משחקים.'),
  lessons: calm('שיעורים.'),
  lessonsAsk: calm('איזה שיעור נלמד?'),
  ...Object.fromEntries(NUMBERS.map((t, i) => [`n${i + 1}`, calm(`${t}.`)])),
  ...Object.fromEntries(TENS.map((t, i) => [`n${30 + i * 10}`, calm(`${t}.`)])),
  count: calm('כמה יש כאן? בואו נספור ביחד.'),
  matchNumber: calm('מתחו קו בין הקבוצה לבין המספר המתאים.'),
  more: calm('איפה יש יותר?'),
  sum: calm('כמה יש ביחד?'),
  take: calm('כמה נשארו?'),
  howMuch: calm('כמה זה?'),
  missing: calm('איזה מספר חסר?'),
  matchLetter: calm('מתחו קו בין אותיות זהות.'),
  matchFinal: calm('מתחו קו בין כל אות לבין האות הסופית שלה.'),
  build: calm('בנו את המילה'),
  readWord: calm('איזו תמונה מתאימה למילה?'),
  pictureWord: calm('איזו מילה מתאימה לתמונה?'),
  maze1: calm('עזרו לחתול להגיע לדג.'),
  maze2: calm('עזרו לגמל להגיע למים.'),
  maze3: calm('עזרו לפיל להגיע לבננה.'),
  maze4: calm('עזרו לציפור להגיע לתות.'),
  maze5: calm('עזרו לרכבת להגיע להר.'),
  puzzle: calm('גררו כל חלק למקום שלו.'),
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
  ...lessonClips(),
};

function lessonClips() {
  const w = numberWord;
  const clips = {
    offerten: teacher('כל הכבוד! רוצים ללמוד טריק לתרגילים שעוברים את העשר?'),
    offertwenty: teacher('כל הכבוד! רוצים ללמוד תרגילים עד שלושים?'),
    minusNow: calm('ועכשיו חיסור.'),
    yourTurn: teacher('עכשיו תורכם!'),
    moreDown: calm('כמה עוד צריך להוריד?'),
    lessonDone: teacher('מעולה! עכשיו אתם יודעים את הטריק.'),
  };
  for (const [id, { base, plus: [a, b], minus: [c, d] }] of Object.entries(LESSON_EXAMPLES)) {
    const B = w(base);
    Object.assign(clips, {
      [`${id}Title`]: calm(`עוברים את ה${B}.`),
      [`${id}Intro`]: calm(`בואו נלמד טריק: קודם משלימים ל${B}.`),
      [`${id}P1`]: calm(`יש ${w(a)} נקודות, ומוסיפים עוד ${w(b)}.`),
      [`${id}P2`]: calm(`עד ${B} חסרות ${w(base - a)}.`),
      [`${id}P3`]: calm(`מעבירים ${w(base - a)}, והנה ${B}.`),
      [`${id}P4`]: calm(`מה${w(b)} נשארו ${w(b - (base - a))}.`),
      [`${id}P5`]: calm(`${B} ועוד ${w(b - (base - a))}, זה ${w(a + b)}.`),
      [`${id}M1`]: calm(`יש ${w(c)} נקודות, ומורידים ${w(d)}.`),
      [`${id}M2`]: calm(`קודם מורידים ${w(c - base)}, והנה ${B}.`),
      [`${id}M3`]: calm(`מה${w(d)} נשארו עוד ${w(d - (c - base))} להוריד.`),
      [`${id}M4`]: calm(`${B} פחות ${w(d - (c - base))}, זה ${w(c - d)}.`),
      [`need${id}`]: calm(`כמה חסר עד ${B}?`),
      [`down${id}`]: calm(`כמה מורידים כדי להגיע ל${B}?`),
    });
  }
  return clips;
}
