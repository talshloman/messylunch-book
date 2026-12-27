// Everything the game says. One list: the game, the voice tools and docs/narration.md use it.
// A letter name is never spoken alone: the voice gets it right only inside a sentence.

import { ENGLISH_CLIPS } from './english.js';
import { ALL_FACTS, EQUAL_GROUPS, factors } from './times.js';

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
  'יונה': 'jˌoːnˈa', // a long "yo" with a light stress: without it the o was swallowed. Takes differ: listen, and pick
  'בנו': 'bnˈu', // build! not "banu", they built
  'גררו': 'ɡiʁʁˈu', // drag!
  'קמץ': 'kˈamats',
  'ששש': 'ʃʃʃʃʃ', // a long sound, before the word
  'מממ': 'mmmmm',
  'ציירו': 'tsijʁˈu', // the reader says it three ways
  'באלכסון': 'beʔaleχsˈon',
  'לשמאל': 'lismˈol',
  'הקמץ': 'hakˈamats',
  'בבנייה': 'bivnijˈa',
  'שווה': 'ʃavˈe', // equals, not "shava"
  'מאה': 'meʔˈa', // the stress at the end
};

// Syllables with a vowel sign, as the lessons show and say them. Their sounds are given
// here too: the reader cannot say one syllable alone.
const QAMATS = '\u05B8', DAGESH = '\u05BC', SHIN = '\u05C1';
// The vowel signs, in the order the lessons teach them. `mark`: under the letter; `after`: a
// vav with a dot after it. `sound`: the vowel. `name` and `say`: the sign, and how it is said.
export const VOWELS = {
  kamatz: { name: 'קמץ', say: 'kˈamats', mark: QAMATS, sound: 'a' },
  patach: { name: 'פתח', say: 'pˈataχ', mark: '\u05B7', sound: 'a' },
  hiriq: { name: 'חיריק', say: 'χiʁˈik', mark: '\u05B4', sound: 'i' },
  segol: { name: 'סגול', say: 'seɡˈol', mark: '\u05B6', sound: 'e' },
  holam: { name: 'חולם', say: 'χˈolam', after: 'ו\u05B9', sound: 'o' },
  shuruk: { name: 'שורוק', say: 'ʃuʁˈuk', after: 'ו\u05BC', sound: 'u' },
};
export const VOWEL_IDS = Object.keys(VOWELS);
const CONSONANT = { ב: 'b', ל: 'l', מ: 'm', ש: 'ʃ', ד: 'd', נ: 'n', ר: 'ʁ' };
export const VOWEL_LETTERS = Object.keys(CONSONANT);
// A letter with a vowel: bet and dalet with a dagesh, shin with its dot on the right.
export function syllable(vowel, letter) {
  const v = VOWELS[vowel];
  const base = letter + ('בד'.includes(letter) ? DAGESH : letter === 'ש' ? SHIN : '');
  return v.mark ? base + v.mark : base + v.after;
}
for (const [id, v] of Object.entries(VOWELS)) {
  SOUNDS[v.name] = v.say;
  for (const l of VOWEL_LETTERS) SOUNDS[syllable(id, l)] = `${CONSONANT[l]}ˈ${v.sound}`;
}
// The stress of "the" + name stays where the name has it.
Object.assign(SOUNDS, { הקמץ: 'hakˈamats', הפתח: 'hapˈataχ', החיריק: 'haχiʁˈik', הסגול: 'haseɡˈol', החולם: 'haχˈolam', השורוק: 'haʃuʁˈuk' });
export const KAMATZ = Object.fromEntries(VOWEL_LETTERS.map((l) => [l, syllable('kamatz', l)]));
// Joining syllables into a word: the word of a picture, cut into its written syllables.
export const JOINED = {
  ג: [`ג${DAGESH}${QAMATS}`, `מ${QAMATS}ל`],
  י: ['יו\u05B9', `נ${QAMATS}ה`],
  ח: [`ח${QAMATS}`, 'תו\u05BCל'],
  ל: ['ל\u05B4י', 'מו\u05B9ן'],
  ע: [`ע${QAMATS}`, `נ${QAMATS}ן`],
  צ: ['צ\u05B4י', `פ${DAGESH}ו\u05B9ר`],
  כ: [`כ${DAGESH}\u05B6`, 'ל\u05B6ב'],
};
const SAY_JOINED = { ג: ['ɡˈa', 'mˈal', 'ɡamˈal'], י: ['jˈo', 'nˈa', 'jˌoːnˈa'], ח: ['χˈa', 'tˈul', 'χatˈul'], ל: ['lˈi', 'mˈon', 'limˈon'], ע: ['ʔˈa', 'nˈan', 'ʔanˈan'], צ: ['tsˈi', 'pˈoʁ', 'tsipˈoʁ'], כ: ['kˈe', 'lˈev', 'kˈelev'] };
for (const [l, parts] of Object.entries(JOINED)) {
  const [a, b, word] = SAY_JOINED[l];
  Object.assign(SOUNDS, { [parts[0]]: a, [parts[1]]: b, [parts.join('')]: word });
}
// How many claps each picture word has.
export const SYLLABLES = { א: 3, ב: 3, ג: 2, ד: 1, ה: 1, ו: 2, ז: 2, ח: 2, ט: 2, י: 2, כ: 2, ל: 2, מ: 2, נ: 1, ס: 1, ע: 2, פ: 1, צ: 2, ק: 2, ר: 3, ש: 2, ת: 1 };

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
// 21 to 59: "twenty and one", and so on.
const ONES = NUMBERS.slice(0, 9);
for (const ten of ['עשרים', 'שלושים', 'ארבעים', 'חמישים']) {
  if (ten !== 'עשרים') NUMBERS.push(ten);
  NUMBERS.push(...ONES.map((one) => `${ten} ו${one}`));
}
const TENS = ['שישים', 'שבעים', 'שמונים', 'תשעים', 'מאה'];
// Numbers that have a clip: 0 to 59, and the tens up to 100.
export const hasNumber = (n) => (n >= 0 && n <= 59) || (n >= 60 && n <= 100 && n % 10 === 0);
// A number as it is said in a sum: feminine, as in "five and three".
export const numberWord = (n) => (n === 0 ? 'אפס' : n <= 59 ? NUMBERS[n - 1] : TENS[n / 10 - 6]);
// Equal groups, told as things the child sees. "Two" before a thing has a form of its own.
const before = (n) => (n === 2 ? 'שתי' : numberWord(n));
const groupsOf = (a, b) => `${before(a)} צלחות, ובכל צלחת ${before(b)} עוגיות`;

// The two lessons: through the ten, and through the twenty. Each shows one plus and one minus.
// The sentences are made from the example numbers, so the clips and the pictures always agree.
export const LESSON_EXAMPLES = { ten: { base: 10, plus: [8, 5], minus: [13, 5] }, twenty: { base: 20, plus: [17, 5], minus: [23, 5] } };

// id: [what is said, which voice]
const calm = (text) => ({ text, voice: 'calm' });
const teacher = (text) => ({ text, voice: 'teacher' });
const slow = (text) => ({ text, voice: 'slow' });

// The vowel lessons after kamatz: what the sign looks like, how it is said, three more letters,
// and every syllable of every vowel alone, for the questions.
const LOOKS = {
  patach: 'מתחת לאות יש קו קטן ישר. זה פתח.',
  hiriq: 'מתחת לאות יש נקודה אחת. זה חיריק.',
  segol: 'מתחת לאות יש שלוש נקודות. זה סגול.',
  holam: 'אחרי האות יש וו, ועליה נקודה. זה חולם.',
  shuruk: 'אחרי האות יש וו, ובאמצע שלה נקודה. זה שורוק.',
};
function vowelClips() {
  const clips = {};
  for (const id of VOWEL_IDS) {
    const { name } = VOWELS[id];
    const s = (l) => syllable(id, l);
    if (id !== 'kamatz') {
      Object.assign(clips, {
        [`${id}Intro`]: calm(`בואו נכיר סימן ניקוד: ה${name}.`),
        [`${id}W1`]: calm('זאת האות מם.'),
        [`${id}W2`]: calm(LOOKS[id]),
        [`${id}W3`]: calm(id === 'patach' ? `פתח נשמע כמו קמץ. מם עם פתח אומרים: ${s('מ')}.` : `מם עם ${name} אומרים: ${s('מ')}.`),
      });
    }
    for (const l of VOWEL_LETTERS) clips[`${id}${letterInfo(l).id}`] = calm(`${s(l)}.`);
  }
  return clips;
}


export const CLIPS = {
  welcome: calm('ברוכים הבאים למשחקים עם חשבון, אותיות, מבוכים ופאזלים.'),
  townHello: calm('ברוכים הבאים לעיירה של בלגן!'),
  gan: calm('הגן.'),
  school: calm('בית הספר.'),
  words: calm('מילים.'),
  english: calm('אנגלית.'),
  lines: calm('קווים.'),
  eyes: calm('עיניים חדות.'),
  race: calm('מרוץ המספרים.'),
  raceStart: calm('לוחצים על הקובייה, וקופצים משבצת אחרי משבצת.'),
  raceRoll: calm('עכשיו לוחצים על הקובייה.'),
  raceNext: calm('קופצים רק למשבצת הבאה.'),
  raceEnd: teacher('הגעתם לסוף המרוץ!'),
  pairs: calm('משחק הזיכרון.'),
  pairsTen: calm('מצאו שני מספרים שביחד הם עשר.'),
  pairsWord: calm('מצאו מילה, ואת התמונה שלה.'),
  pairsSum: calm('מצאו תרגיל, ואת התשובה שלו.'),
  pairsSound: calm('מצאו מה כתוב, ואיך זה נשמע.'),
  roomAsk: calm('משחקים או שיעורים?'),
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
  ...Object.fromEntries(TENS.map((t, i) => [`n${60 + i * 10}`, calm(`${t}.`)])),
  n0: calm('אפס.'),
  times: calm('כפל.'),
  whichTimes: calm('איזה תרגיל מתאים לציור?'),
  cookies: calm('כמה עוגיות יש ביחד?'),
  ...Object.fromEntries(EQUAL_GROUPS.map((id) => [`g${id}`, calm(`${groupsOf(...factors(id))}.`)])),
  ...Object.fromEntries(ALL_FACTS.map((id) => {
    const [a, b] = factors(id);
    return [`x${id}`, calm(`${numberWord(a)} כפול ${numberWord(b)} שווה ${numberWord(a * b)}.`)];
  })),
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
  traceDown: calm('ציירו קו מלמעלה למטה.'),
  traceAcross: calm('ציירו קו מימין לשמאל.'),
  traceCircle: calm('ציירו עיגול.'),
  traceCross: calm('ציירו פלוס: קו למטה, ואז קו לרוחב.'),
  traceSlantDown: calm('ציירו קו באלכסון.'),
  traceSlantUp: calm('ציירו קו באלכסון, לצד השני.'),
  traceX: calm('ציירו איקס: שני קווים באלכסון.'),
  traceSquare: calm('ציירו ריבוע.'),
  traceTriangle: calm('ציירו משולש.'),
  traceDiamond: calm('ציירו מעוין.'),
  traceWave: calm('ציירו גלים.'),
  traceZigzag: calm('ציירו שיניים, למעלה ולמטה.'),
  traceSpiral: calm('ציירו ספירלה, מבחוץ פנימה.'),
  fromDot: calm('מתחילים בנקודה הירוקה.'),
  nextLine: calm('ועכשיו הקו הבא.'),
  onPaper: calm('עכשיו נסו לצייר את זה גם על דף, בעיפרון.'),
  shadow: calm('איזה צל שייך לתמונה?'),
  odd: calm('איזו תמונה שונה מהאחרות?'),
  oddTurn: calm('איזו תמונה הפוכה?'),
  hidden: calm('מצאו בציור:'),
  memoryLook: calm('הסתכלו טוב, וזכרו את הסדר.'),
  memoryPick: calm('עכשיו לחצו על התמונות לפי הסדר.'),
  moveBreak: teacher('הפסקה קטנה: קומו וקפצו חמש פעמים!'),
  ...Object.fromEntries(LETTERS.flatMap(({ id, say, word }) => [
    [`find${id}`, calm(`איפה האות ${say}? ${say}, כמו ${word}.`)],
    [`letter${id}`, calm(`${say}, כמו ${word}.`)],
    [`word${id}`, (word === 'יונה' ? slow : calm)(`${word}.`)],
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
  ...ENGLISH_CLIPS,
};

function lessonClips() {
  const w = numberWord;
  const clips = {
    offerten: teacher('כל הכבוד! רוצים ללמוד טריק לתרגילים שעוברים את העשר?'),
    offertwenty: teacher('כל הכבוד! רוצים ללמוד תרגילים עד שלושים?'),
    offerNew: teacher('כל הכבוד! רוצים ללמוד משהו חדש?'),
    minusNow: calm('ועכשיו חיסור.'),
    also: calm('ככה גם:'), // the syllables after it are clips of their own: in one clip the voice runs them together
    warm: calm('זוכרים את השיעור? שאלה אחת, ואז משחקים.'),
    yourTurn: teacher('עכשיו תורכם!'),
    moreDown: calm('כמה עוד צריך להוריד?'),
    lessonDone: teacher('מעולה! עכשיו אתם יודעים את הטריק.'),
    lessonDone2: teacher('מעולה! למדתם משהו חדש.'),
    // Friends of ten: 3 and 7.
    friendsIntro: calm('בואו נכיר את החברים של עשר.'),
    friendsW1: calm('במסגרת יש מקום לעשר נקודות.'),
    friendsW2: calm('יש כאן שלוש נקודות.'),
    friendsW3: calm('ריקים עוד שבעה מקומות.'),
    friendsW4: calm('שלוש ועוד שבע, זה עשר. שלוש ושבע הם חברים של עשר.'),
    // Seeing a number at a glance.
    glanceIntro: calm('יש מספרים שרואים במבט אחד, בלי לספור.'),
    glanceW1: calm('שלוש נקודות באלכסון, כמו בקובייה.'),
    glanceW2: calm('ארבע נקודות, אחת בכל פינה.'),
    glanceW3: calm('חמש: ארבע בפינות, ועוד אחת באמצע.'),
    glanceW4: calm('עכשיו הנקודות יופיעו לרגע קטן, ואתם תגידו כמה.'),
    glanceAsk: calm('כמה נקודות ראיתם?'),
    // Tens and ones: 23 sticks.
    tensIntro: calm('בואו נלמד לספור הרבה מקלות מהר.'),
    tensW1: calm('עשרה מקלות קושרים יחד, לצרור אחד.'),
    tensW2: calm('שני צרורות, זה עשרים.'),
    tensW3: calm('ועוד שלושה מקלות.'),
    tensW4: calm('עשרים ושלוש: שתי עשרות, ושלוש אחדות.'),
    tensAsk: calm('כמה מקלות יש כאן?'),
    // Clapping the parts of a word.
    clapIntro: calm('כל מילה אפשר לפרק לחלקים, ולמחוא כף על כל חלק.'),
    clapW2: calm('בננה: שלוש מחיאות כפיים.'),
    clapW4: calm('גמל: שתי מחיאות כפיים.'),
    clapAsk: calm('כמה מחיאות כפיים?'),
    // Multiplication. The facts themselves ("three times four is twelve") are the clips x3x4.
    tmHowMany: calm('כמה צלחות יש כאן?'),
    tmInEach: calm('כמה עוגיות יש בכל צלחת?'),
    tmGroupsIntro: calm('בואו נכיר קבוצות שוות.'),
    tmGroupsW1: calm('שלוש צלחות. האם בכל צלחת יש אותו מספר של בננות?'),
    tmGroupsW2: calm('לא. בצלחת הזאת חסרה בננה.'),
    tmGroupsW3: calm('עכשיו זה שווה: שתי בננות בכל צלחת.'),
    tmGroupsW4: calm('שלוש צלחות, ובכל צלחת שתי בננות. ביחד שש בננות.'),
    tmSumIntro: calm('בואו נלמד לכתוב חיבור ארוך, בקיצור.'),
    tmSumW1: calm('שלושה אגרטלים, ובכל אחד ארבעה פרחים.'),
    tmSumW2: calm('ארבע ועוד ארבע ועוד ארבע. זה ארוך!'),
    tmSumW3: calm('אפשר לכתוב בקיצור: שלוש כפול ארבע.'),
    tmSumW4: calm('המספר הראשון אומר כמה קבוצות.'),
    tmSumW5: calm('והמספר השני אומר כמה יש בכל קבוצה.'),
    tmTwoIntro: calm('בואו נכפול בשתיים.'),
    tmTwoW1: calm('לחיפושית יש שש נקודות בצד אחד, ושש נקודות בצד השני.'),
    tmTwoW2: calm('שש ועוד שש. זה פעמיים שש.'),
    tmTwoW3: calm('כפול שתיים זה תמיד אותו מספר, פעמיים.'),
    tmTenIntro: calm('בואו נכפול בעשר.'),
    tmTenW1: calm('בכל צרור יש עשרה מקלות. נספור בקפיצות של עשר.'),
    tmTenW2: calm('שלושה צרורות הם שלוש עשרות.'),
    tmFiveIntro: calm('בואו נכפול בחמש.'),
    tmFiveW1: calm('בכל יד יש חמש אצבעות. נספור בקפיצות של חמש.'),
    tmFiveW2: calm('ארבע ידיים, ובכל אחת חמש אצבעות.'),
    tmTurnIntro: calm('מה קורה כשמסובבים מגש של ביצים?'),
    tmTurnW1: calm('יש כאן שתי שורות, ובכל שורה חמש ביצים.'),
    tmTurnW2: calm('מסובבים את המגש. עכשיו יש חמש שורות, ובכל שורה שתי ביצים.'),
    tmTurnW3: calm('אף ביצה לא נוספה, ואף ביצה לא נעלמה. וגם התשובה לא השתנתה.'),
    tmFourIntro: calm('בואו נכפול בארבע.'),
    tmFourW1: calm('יש כאן ארבע שורות של שש. קודם נסתכל רק על שתי שורות.'),
    tmFourW2: calm('ועוד פעם שתי שורות: שתים עשרה ועוד שתים עשרה.'),
    tmFourW3: calm('כפול ארבע זה פעמיים, ועוד פעם פעמיים.'),
    tmOneZeroIntro: calm('בואו נכפול באחת, ובאפס.'),
    tmOneZeroW1: calm('חמש צלחות, ובכל צלחת בננה אחת.'),
    tmOneZeroW2: calm('אכלנו את הבננות! חמש צלחות, ובכל צלחת אפס בננות.'),
    tmOneZeroW3: calm('כפול אחת, המספר לא משתנה. כפול אפס, תמיד יוצא אפס.'),
    // English by ear.
    enColorsIntro: calm('בואו נלמד צבעים באנגלית.'),
    enAnimalsIntro: calm('בואו נלמד שמות של חיות באנגלית.'),
    enNumbersIntro: calm('בואו נספור באנגלית.'),
    enTeensIntro: calm('בואו נמשיך לספור באנגלית, עד עשרים.'),
    enFoodIntro: calm('בואו נלמד מה אוכלים ושותים, באנגלית.'),
    enActionsIntro: calm('בואו נלמד מה עושים, באנגלית. אפשר לקום ולעשות ביחד.'),
    enTwoIntro: calm('בואו נגיד שתי מילים ביחד באנגלית.'),
    enOnceMore: calm('ועכשיו עוד פעם, כולם ביחד.'),
    // The first sound.
    soundIntro: calm('כל מילה מתחילה בצליל.'),
    soundW1: calm('ששש... שמש.'),
    soundW2: calm('הצליל ששש הוא האות שין.'),
    soundW3: calm('מממ... מים.'),
    soundW4: calm('הצליל מממ הוא האות מם.'),
    // The vowel kamatz.
    kamatzIntro: calm('בואו נכיר סימן ניקוד: הקמץ.'),
    kamatzW1: calm('זאת האות מם.'),
    kamatzW2: calm('מתחת לאות יש קו קטן עם רגל. זה קמץ.'),
    kamatzW3: calm(`מם עם קמץ אומרים: ${KAMATZ.מ}.`),
    kamatzAsk: calm('מה שמעתם?'),
    ...vowelClips(),
    // Joining syllables into a word.
    joinIntro: calm('בואו נחבר חלקים של מילה, למילה שלמה.'),
    joinAsk: calm('קראו את החלקים, ומצאו את התמונה. אפשר ללחוץ על חלק כדי לשמוע אותו.'),
    ...Object.fromEntries(Object.entries(JOINED).flatMap(([l, parts]) => parts.map((p, i) => [`join${letterInfo(l).id}${'ab'[i]}`, (l === 'י' ? slow : calm)(`${p}.`)]))),
  };
  for (const [id, { base, plus: [a, b], minus: [c, d] }] of Object.entries(LESSON_EXAMPLES)) {
    const B = w(base);
    Object.assign(clips, {
      [`${id}Title`]: calm(`עוברים את ה${B}.`),
      [`${id}Intro`]: calm(`בואו נלמד טריק: קודם משלימים ל${B}.`),
      [`${id}P1`]: calm(`יש ${w(a)} נקודות, ומוסיפים עוד ${w(b)}.`),
      [`${id}P2`]: calm(`עד ${B} חסרות ${w(base - a)}.`),
      [`${id}PS`]: calm(`את ה${w(b)} מפרקים: ${w(base - a)} ועוד ${w(b - (base - a))}.`),
      [`${id}P3`]: calm(`מעבירים ${w(base - a)}, והנה ${B}.`),
      [`${id}P4`]: calm(`מה${w(b)} נשארו ${w(b - (base - a))}.`),
      [`${id}P5`]: calm(`${B} ועוד ${w(b - (base - a))}, זה ${w(a + b)}.`),
      [`${id}M1`]: calm(`יש ${w(c)} נקודות, ומורידים ${w(d)}.`),
      [`${id}MS`]: calm(`את ה${w(d)} מפרקים: ${w(c - base)} ועוד ${w(d - (c - base))}.`),
      [`${id}M2`]: calm(`קודם מורידים ${w(c - base)}, והנה ${B}.`),
      [`${id}M3`]: calm(`מה${w(d)} נשארו עוד ${w(d - (c - base))} להוריד.`),
      [`${id}M4`]: calm(`${B} פחות ${w(d - (c - base))}, זה ${w(c - d)}.`),
      [`need${id}`]: calm(`כמה חסר עד ${B}?`),
      [`down${id}`]: calm(`כמה מורידים כדי להגיע ל${B}?`),
    });
  }
  return clips;
}
