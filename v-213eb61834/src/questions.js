// Makes the questions of a page. No screen, no sound: everything here can be tested alone.
import { JOINED, LETTERS, VOWEL_IDS, VOWEL_LETTERS, letterInfo, syllable } from './narration.js';
import { COUPLES, NUMBERS, TOPICS, clipOf } from './english.js';
import { MAZE_PAIRS, makeMaze } from './maze.js';
import { EQUAL_GROUPS, UNLIKE_GROUPS, fact, factors, factsOf, nearProducts } from './times.js';
import { SHAPES } from './shapes.js';

// Questions on a page, by subject. A maze or a puzzle takes longer than a question.
export const PAGES = { math: 5, letters: 5, vowels: 5, english: 5, times: 5, pairs: 2, lines: 4, eyes: 4, mazes: 3, puzzles: 2, race: 2 };
export const PAGE = PAGES.math;
export const TOP_LEVEL = 10;

// Each subject is a ladder of small steps, levels 1 to 10. Levels 1 and 2 hold the first
// four steps each; from level 3 on, two steps make a level.
export const STEPS = {
  math: [
    { level: 1, kind: 'count', max: 3 },
    { level: 1, kind: 'count', max: 5 },
    { level: 1, kind: 'matchNumber', max: 6 },
    { level: 1, kind: 'matchNumber', max: 10 },
    { level: 2, kind: 'more', max: 10, gap: [3, 6] },
    { level: 2, kind: 'more', max: 10, gap: [1, 2] },
    { level: 2, kind: 'sum', max: 5 },
    { level: 2, kind: 'sum', max: 10 },
    { level: 3, kind: 'take', max: 5 },
    { level: 3, kind: 'take', max: 10 },
    { level: 3, kind: 'friends', max: 9, lesson: 'friends' }, // how many more make ten
    // Written sums: plus, minus or both, as the child chose (see OPS).
    { level: 4, kind: 'written', max: 5 },
    { level: 4, kind: 'written', max: 10 },
    { level: 5, kind: 'sequence', by: 1, max: 10 },
    { level: 5, kind: 'sequence', by: 1, max: 20 },
    { level: 6, kind: 'written', max: 20, cross: 0 }, // 12 + 5: the ten stays
    { level: 6, kind: 'friends', max: 9, lesson: 'friends' }, // again, right before it is needed
    { level: 6, kind: 'written', max: 20, cross: 10, near: true, lesson: 'ten' }, // 9 + 5, 11 - 5: one or two to the ten
    { level: 6, kind: 'written', max: 20, cross: 10, lesson: 'ten' }, // 8 + 5: through the ten
    { level: 7, kind: 'written', max: 30, cross: 20, near: true, lesson: 'twenty' }, // 19 + 5, 21 - 5
    { level: 7, kind: 'written', max: 30, cross: 20, lesson: 'twenty' }, // 17 + 5: through the twenty
    { level: 7, kind: 'written', max: 20, missing: true }, // 4 + ? = 9
    { level: 8, kind: 'sequence', by: 2, max: 20 },
    { level: 8, kind: 'sequence', by: 10, max: 100 },
    { level: 9, kind: 'tensOnes', max: 59, lesson: 'tens' }, // sticks in bundles of ten
    { level: 9, kind: 'written', max: 50, by: 10 },
    { level: 9, kind: 'written', max: 100, by: 10 },
    { level: 10, kind: 'written', max: 50, twoDigit: true }, // tens and ones, no carrying
    { level: 10, kind: 'written', max: 99, twoDigit: true },
  ],
  letters: [
    { level: 1, kind: 'find', groups: 1 },
    { level: 1, kind: 'find', groups: 2 },
    { level: 1, kind: 'matchLetter', groups: 2 },
    { level: 1, kind: 'matchLetter', groups: 3 },
    { level: 2, kind: 'first', groups: 3 },
    { level: 2, kind: 'first', groups: 4 },
    { level: 2, kind: 'matchPicture', groups: 4 },
    { level: 2, kind: 'matchPicture', groups: 5 },
    { level: 3, kind: 'find', groups: 5, many: 4, close: true },
    { level: 3, kind: 'first', groups: 5, many: 4 },
    { level: 4, kind: 'matchLetter', groups: 5, many: 4, close: true },
    { level: 4, kind: 'matchPicture', groups: 5, many: 4 },
    { level: 5, kind: 'matchFinal', many: 3 },
    { level: 5, kind: 'matchFinal', many: 5 },
    { level: 6, kind: 'blend', lesson: 'join' }, // two written syllables, and the picture they make
    { level: 6, kind: 'build', length: [2, 3], extra: 1 },
    { level: 6, kind: 'build', length: [3, 3], extra: 2 },
    { level: 7, kind: 'readWord', length: [2, 3], many: 3 },
    { level: 7, kind: 'readWord', length: [2, 6], many: 3 },
    { level: 8, kind: 'build', length: [4, 4], extra: 2 },
    { level: 8, kind: 'build', length: [4, 5], extra: 2 },
    { level: 9, kind: 'pictureWord', length: [2, 6], many: 3 },
    { level: 9, kind: 'pictureWord', length: [2, 6], many: 4 },
    { level: 10, kind: 'build', length: [3, 6], extra: 3 },
    { level: 10, kind: 'readWord', length: [2, 6], many: 4 },
  ],
  // The letters room of the school: the hard letters again, and then the vowel signs, each
  // right after its lesson. hearLetter: which letter was heard, all with one sign.
  // hearVowel: which sign was heard, all under one letter. Patach sounds as kamatz: never apart.
  vowels: [
    { level: 6, kind: 'find', groups: 5, many: 4, close: true },
    { level: 6, kind: 'matchFinal', many: 5 },
    { level: 7, kind: 'hearLetter', vowels: ['kamatz'], lesson: 'kamatz' },
    { level: 7, kind: 'hearLetter', vowels: ['patach'], lesson: 'patach' },
    { level: 8, kind: 'hearLetter', vowels: ['hiriq'], lesson: 'hiriq' },
    { level: 8, kind: 'hearVowel', vowels: ['kamatz', 'hiriq'], many: 2 },
    { level: 8, kind: 'hearLetter', vowels: ['segol'], lesson: 'segol' },
    { level: 8, kind: 'hearVowel', vowels: ['kamatz', 'hiriq', 'segol'] },
    { level: 9, kind: 'hearLetter', vowels: ['holam'], lesson: 'holam' },
    { level: 9, kind: 'hearVowel', vowels: ['kamatz', 'hiriq', 'segol', 'holam'] },
    { level: 9, kind: 'hearLetter', vowels: ['shuruk'], lesson: 'shuruk' },
    { level: 9, kind: 'hearVowel', vowels: ['kamatz', 'segol', 'holam', 'shuruk'] },
    { level: 10, kind: 'hearLetter', vowels: VOWEL_IDS, many: 4 },
    { level: 10, kind: 'hearVowel', vowels: VOWEL_IDS.filter((v) => v !== 'patach'), many: 4 },
  ],
  // English by ear, for the school: a word is heard, and its picture is chosen.
  // topics: the words it asks and the words beside them. Every topic after its lesson.
  english: [
    { level: 6, kind: 'listen', topics: ['Colors'], lesson: 'enColors' },
    { level: 6, kind: 'listen', topics: ['Colors'], many: 4 },
    { level: 7, kind: 'listen', topics: ['Animals'], lesson: 'enAnimals' },
    { level: 7, kind: 'listen', topics: ['Colors', 'Animals'], many: 4 },
    { level: 8, kind: 'listen', topics: ['Numbers'], lesson: 'enNumbers' },
    { level: 8, kind: 'listen', topics: ['Numbers'], many: 4 },
    { level: 8, kind: 'listen', topics: ['Food'], lesson: 'enFood' },
    { level: 8, kind: 'listen', topics: ['Animals', 'Numbers', 'Food'], many: 4 },
    { level: 9, kind: 'listen', topics: ['Teens'], lesson: 'enTeens' },
    { level: 9, kind: 'listen', topics: ['Numbers', 'Teens'], many: 4 },
    { level: 9, kind: 'listen', topics: ['Actions'], lesson: 'enActions' },
    { level: 9, kind: 'listen', topics: Object.keys(TOPICS), many: 4 },
    { level: 10, kind: 'listenTwo', lesson: 'enTwo' },
    { level: 10, kind: 'listenTwo', many: 4 },
  ],
  // Multiplication, for the school. A picture first, then the written exercise; every table after
  // its lesson. first, second: which numbers stand there (see times.js).
  // Division will be levels 9 and 10, after these steps, so no saved step moves.
  times: [
    { level: 6, kind: 'groups', lesson: 'tmGroups' },
    { level: 6, kind: 'whichTimes', lesson: 'tmSum' },
    { level: 6, kind: 'times', first: [2], lesson: 'tmTwo' },
    { level: 7, kind: 'times', second: [10], lesson: 'tmTen' },
    { level: 7, kind: 'times', second: [5], lesson: 'tmFive' },
    { level: 7, kind: 'times', first: [2, 5, 10], second: [2, 5, 10], lesson: 'tmTurn' },
    { level: 8, kind: 'times', first: [4], lesson: 'tmFour' },
    { level: 8, kind: 'times', second: [0, 1], lesson: 'tmOneZero' },
    { level: 8, kind: 'times', first: [2, 4, 5, 10], second: [0, 1, 2, 4, 5, 10] },
  ],
  // Cards face down, for the school. The two cards of a pair are never the same picture: they
  // are something to know. of: 'ten' 3 and 7, 'word' a word and its picture, 'sum' 2 + 3 and 5,
  // 'sound' a written syllable and how it sounds.
  pairs: [
    { level: 6, kind: 'pairs', of: 'ten', count: 3 },
    { level: 6, kind: 'pairs', of: 'word', count: 3, length: [2, 3] },
    { level: 7, kind: 'pairs', of: 'word', count: 4, length: [2, 4] },
    { level: 7, kind: 'pairs', of: 'sum', count: 4, most: 10 },
    { level: 8, kind: 'pairs', of: 'ten', count: 4 },
    { level: 8, kind: 'pairs', of: 'sound', count: 4, vowels: ['kamatz', 'hiriq', 'segol'] },
    { level: 9, kind: 'pairs', of: 'word', count: 5, length: [3, 6] },
    { level: 9, kind: 'pairs', of: 'sum', count: 5, most: 18, cross: 10 },
    { level: 10, kind: 'pairs', of: 'sound', count: 6, vowels: VOWEL_IDS.filter((v) => v !== 'patach') },
    { level: 10, kind: 'pairs', of: 'sum', count: 6, most: 18, cross: 10 },
  ],
  // A maze grows by a row or a column on every step.
  mazes: Array.from({ length: 20 }, (_, i) => ({ level: 1 + (i >> 1), kind: 'maze', cols: 3 + (i >> 1) + (i & 1), rows: 3 + (i >> 1) })),
  // A picture cut into more and more pieces; the faint picture under the pieces stays for the first three.
  puzzles: [[2, 2], [3, 2], [3, 3], [3, 3], [4, 3], [4, 3], [4, 4], [4, 4], [5, 4], [5, 4],
    [5, 5], [5, 5], [6, 5], [6, 5], [6, 6], [6, 6], [7, 6], [7, 6], [7, 7], [7, 7]]
    .map(([cols, rows], i) => ({ level: 1 + (i >> 1), kind: 'puzzle', cols, rows, guide: i < 3 || i >= 10 })),
  // Shapes to trace with a finger, in the order children learn to draw them. `tol`: how far
  // from the way still counts, of a box of 100; wide at first.
  lines: [
    [1, ['down'], 18], [1, ['down', 'across'], 17], [2, ['circle'], 17], [2, ['circle', 'down', 'across'], 15],
    [3, ['cross'], 16], [3, ['cross', 'circle'], 14], [4, ['slantDown', 'slantUp'], 15], [4, ['slantDown', 'slantUp', 'cross'], 13],
    [5, ['x'], 14], [5, ['x', 'cross', 'circle'], 12], [6, ['square'], 13], [6, ['square', 'x'], 12],
    [7, ['triangle'], 12], [7, ['triangle', 'square'], 11], [8, ['diamond'], 11], [8, ['diamond', 'triangle'], 10],
    [9, ['wave'], 11], [9, ['zigzag', 'wave'], 10], [10, ['spiral'], 10], [10, ['spiral', 'diamond', 'zigzag'], 9],
  ].map(([level, shapes, tol]) => ({ level, kind: 'trace', shapes, tol })),
  // The number race: a straight board to 10 in the kindergarten, to 20 in the school. `die`: its biggest face.
  race: [[10, 2], [10, 2], [10, 3], [10, 3], [10, 4], [20, 3], [20, 4], [20, 4], [20, 6], [20, 6]]
    .map(([to, die], i) => ({ level: i + 1, kind: 'race', to, die })),
  // Sharp eyes: a shadow, the one that is different, a picture hidden among others, and an order to remember.
  eyes: [
    { level: 1, kind: 'shadow', many: 3 }, { level: 1, kind: 'shadow', many: 3 },
    { level: 2, kind: 'odd', many: 4 }, { level: 2, kind: 'odd', many: 4 },
    { level: 3, kind: 'hidden', many: 3 }, { level: 3, kind: 'hidden', many: 3 },
    { level: 4, kind: 'shadow', many: 4 }, { level: 4, kind: 'odd', many: 5 },
    { level: 5, kind: 'hidden', many: 4 }, { level: 5, kind: 'shadow', many: 4, close: true },
    { level: 6, kind: 'odd', many: 4, flip: true }, { level: 6, kind: 'hidden', many: 4 },
    { level: 7, kind: 'memory', count: 2, extra: 1 }, { level: 7, kind: 'odd', many: 5, flip: true },
    { level: 8, kind: 'memory', count: 3, extra: 1 }, { level: 8, kind: 'hidden', many: 5 },
    { level: 9, kind: 'odd', many: 6, flip: true }, { level: 9, kind: 'memory', count: 3, extra: 2 },
    { level: 10, kind: 'hidden', many: 6 }, { level: 10, kind: 'memory', count: 4, extra: 2 },
  ],
};

// What each level holds, for the parents page. Mazes and puzzles are told by their size.
export const LEVEL_NOTES = {
  math: ['ספירה עד 10, והתאמה בין קבוצה למספר', 'איפה יש יותר, וכמה יש ביחד עד 10', 'כמה נשארו, וכמה חסר עד 10', 'תרגילים כתובים עד 10',
    'איזה מספר חסר בשורה, עד 20', 'תרגילים עד 20, החברים של 10, ודרך העשר (עם שיעור)', 'תרגילים עד 30 דרך העשרים (עם שיעור), ותרגיל עם מספר חסר',
    'שורות בקפיצות של 2 ושל 10', 'עשרות ואחדות (עם שיעור), ועשרות שלמות עד 100', 'מספרים דו-ספרתיים עד 99, בלי המרה'],
  race: ['לוח עד 10, קובייה עד 2', 'לוח עד 10, קובייה עד 2', 'לוח עד 10, קובייה עד 3', 'לוח עד 10, קובייה עד 3', 'לוח עד 10, קובייה עד 4',
    'לוח עד 20, קובייה עד 3', 'לוח עד 20, קובייה עד 4', 'לוח עד 20, קובייה עד 4', 'לוח עד 20, קובייה רגילה', 'לוח עד 20, קובייה רגילה'],
  lines: ['קו מלמעלה למטה וקו לרוחב', 'עיגול', 'פלוס', 'קווים באלכסון', 'איקס', 'ריבוע', 'משולש', 'מעוין', 'גלים ושיניים', 'ספירלה, וכל הצורות יחד'],
  eyes: ['איזה צל שייך לתמונה', 'מה שונה מהאחרים', 'תמונה שמסתתרת בין קווים של אחרות', 'צל, ומה שונה, עם יותר אפשרויות', 'מסתתרת בין ארבע, וצללים דומים',
    'מה שונה כשהתמונה הפוכה', 'זוכרים סדר של שתי תמונות', 'זוכרים סדר של שלוש', 'הפוכה בין שש, וסדר עם הסחות', 'מסתתרת בין שש, וסדר של ארבע'],
  letters: ['למצוא אות, ולחבר אותיות זהות', 'באיזו אות מתחילה מילה, ואות לתמונה', 'כל האותיות, גם אותיות שנראות דומה', 'התאמות עם ארבע אפשרויות',
    'אותיות סופיות', 'מחברים הברות, ובונים מילים קצרות', 'קוראים מילה ובוחרים תמונה', 'בונים מילים ארוכות', 'רואים תמונה ובוחרים את המילה', 'בנייה וקריאה של כל המילים'],
  // These are for the school only: their notes begin at level 6.
  english: ['צבעים (עם שיעור)', 'חיות (עם שיעור)', 'מספרים עד 10, אוכל ושתייה (עם שיעור)', 'מספרים עד 20, ולקפוץ, לשבת, לקום ולעצור (עם שיעור)', 'שתי מילים ביחד: חתול אדום (עם שיעור)'],
  times: ['קבוצות שוות, איזה תרגיל מתאים לציור, וכפול 2 (עם שיעורים)', 'כפול 10, כפול 5, ואותו תרגיל הפוך (עם שיעורים)', 'כפול 4, כפול 1 וכפול 0 (עם שיעורים), ואז הכול מעורבב'],
  vowels: ['אותיות שנראות דומה, ואותיות סופיות', 'קמץ ופתח (עם שיעור)', 'חיריק וסגול, ומה ההבדל ביניהם', 'חולם ושורוק, ומה ההבדל ביניהם', 'כל סימני הניקוד יחד'],
  pairs: ['3 זוגות: חברים של 10, מילה ותמונה', '4 זוגות: מילה ותמונה, תרגיל ותשובה עד 10', '4 זוגות: חברים של 10, הברה והצליל שלה', '5 זוגות: מילים ארוכות, תרגילים דרך העשר', '6 זוגות: הברות ותרגילים דרך העשר'],
};

// The order in which letters join.
export const GROUPS = ['משלא', 'בגדר', 'קתנה', 'סחפי', 'כטצעזו'];
// The five letters with an end form, and that form.
export const FINALS = { כ: 'ך', מ: 'ם', נ: 'ן', פ: 'ף', צ: 'ץ' };

// Never offered together: the child hears the same sound, or sees almost the same shape.
const SOUND = ['אעה', 'חכ', 'טת', 'כק', 'בו'];
const SHAPE = ['דר', 'הח', 'וז', 'בכ'];
// Pictures a child may call by another name: a dove is a bird, water is a cup, a train is an engine.
const PICTURE = ['יצ', 'מכ', 'רק'];
const inSame = (sets, a, b) => sets.some((s) => s.includes(a) && s.includes(b));
// `close`: a harder step, where letters of almost the same shape may stand together.
export const confusing = (a, b, how, close = false) =>
  inSame(SOUND, a, b) || (!(close && how === 'shape') && inSame(how === 'shape' ? SHAPE : PICTURE, a, b));

// Pictures that look different in a mirror: the odd one may be the same picture, turned.
export const TURNS = [...'בגדזטיסצפר'];
// Pictures with outlines that look alike; a `close` shadow step puts them together.
const ROUND = [...'לעשתו'];

const THINGS = ['תות', 'דג', 'בננה', 'ציפור', 'לימון', 'ורד', 'חתול'];
// The words of the pictures, by the letter they start with.
const WORDS = LETTERS.map((l) => l.letter);
const wordOf = (letter) => letterInfo(letter).word;

const int = (rng, from, to) => from + Math.floor(rng() * (to - from + 1));
const pick = (rng, list) => list[int(rng, 0, list.length - 1)];
export function shuffle(rng, list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(rng, 0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const range = (from, to, by = 1) => Array.from({ length: Math.floor((to - from) / by) + 1 }, (_, i) => from + i * by);

// The answer and two other numbers close to it, in order. `by`: how far apart they stand.
export function numbersAround(rng, answer, max, by = 1) {
  const top = Math.max(max, 3 * by);
  const near = [];
  for (let k = -3; k <= 3; k++) {
    const n = answer + k * by;
    if (k && n >= 1 && n <= top) near.push(n);
  }
  return [answer, ...shuffle(rng, near).slice(0, 2)].sort((a, b) => a - b);
}

// `count` letters that can stand next to each other, starting with `first`.
// On a `close` step a letter of almost the same shape comes first, so the step is really harder.
function lettersWith(rng, first, pool, count, how, close) {
  const chosen = [first];
  const twins = close ? pool.filter((l) => l !== first && inSame(SHAPE, first, l)) : [];
  for (const l of [...shuffle(rng, twins), ...shuffle(rng, pool)]) {
    if (chosen.length === count) break;
    if (!chosen.includes(l) && chosen.every((c) => !confusing(c, l, how, close))) chosen.push(l);
  }
  return chosen;
}

// The child's choice for written sums.
export const OPS = ['+', '-', '±'];

// Does a written sum belong to the step? `a op b = r`, all of them whole and at least 1.
export function fits(step, op, a, b, r) {
  if (op === '-' ? a - b !== r : a + b !== r) return false;
  if ([a, b, r].some((n) => n < 1 || n > step.max)) return false;
  if (step.by === 10) return [a, b, r].every((n) => n % 10 === 0);
  // One or two to the ten: the easiest way through it.
  if (step.near && (op === '+' ? a !== step.cross - 1 : a - step.cross > 2)) return false;
  if (step.cross === 10) return op === '+' ? a <= 9 && b <= 9 && r >= 11 : a >= 11 && b <= 9 && r <= 9;
  if (step.cross === 20) return op === '+' ? a >= 11 && a <= 19 && b <= 9 && r >= 21 : a >= 21 && b <= 9 && r >= 11 && r <= 19;
  const keepsTens = op === '+' ? (a % 10) + (b % 10) <= 9 : a % 10 >= b % 10;
  if (step.cross === 0) return Math.max(a, b, r) >= 11 && keepsTens;
  if (step.twoDigit) return a >= 10 && b >= 10 && (a % 10 || b % 10) && keepsTens;
  return true;
}

// Every written sum of a step, by its answer. Small enough to list: at most 99 x 99.
const tables = new Map();
function writtenTable(step, op) {
  const key = JSON.stringify([step, op]);
  if (!tables.has(key)) {
    const table = new Map();
    for (let a = 1; a <= step.max; a++) for (let b = 1; b <= step.max; b++) {
      const r = op === '-' ? a - b : a + b;
      if (!fits(step, op, a, b, r)) continue;
      const answer = step.missing ? b : r;
      if (!table.has(answer)) table.set(answer, []);
      table.get(answer).push([a, b, r]);
    }
    tables.set(key, table);
  }
  return tables.get(key);
}

// One written sum. `op`: '+' or '-'. `avoid`: answers already on the page.
export function writtenSum(rng, step, op, avoid = []) {
  const table = writtenTable(step, op);
  const answers = [...table.keys()];
  let open = answers.filter((n) => !avoid.includes(n));
  if (!open.length) open = answers.filter((n) => n !== avoid.at(-1));
  const answer = pick(rng, open);
  const [a, b] = pick(rng, table.get(answer));
  return sumOf(rng, step, op, a, b);
}
function sumOf(rng, step, op, a, b) {
  const r = op === '-' ? a - b : a + b;
  const answer = step.missing ? b : r;
  return {
    kind: 'written', op, answer, target: [op, a, b],
    line: step.missing ? [a, op, '?', '=', r] : [a, op, b, '=', '?'],
    parts: [a, b, r],
    options: numbersAround(rng, answer, step.max, step.by === 10 ? 10 : 1),
    say: [step.missing ? 'missing' : 'howMuch'],
  };
}

const MAKE = {
  count(rng, { max }, n) {
    return { answer: n, thing: pick(rng, THINGS), options: numbersAround(rng, n, max), say: ['count'] };
  },
  sum(rng, { max }, total) {
    const a = int(rng, 1, total - 1);
    return { answer: total, parts: [a, total - a], thing: pick(rng, THINGS), options: numbersAround(rng, total, max), say: ['sum'] };
  },
  take(rng, { max }, left) {
    const total = int(rng, left + 1, max);
    const gone = total - left;
    return { answer: left, total, gone, thing: pick(rng, THINGS), options: numbersAround(rng, total - gone, max), say: ['take'] };
  },
  sequence(rng, { by, max }, hidden) {
    // Five numbers in a row, counting by `by`; one of them is missing.
    const first = by * int(rng, Math.max(1, hidden / by - 4), Math.min(hidden / by, max / by - 4));
    const line = range(first, first + 4 * by, by).map((n) => (n === hidden ? '?' : n));
    return { answer: hidden, line, options: numbersAround(rng, hidden, max, by), say: ['missing'] };
  },
  more(rng, { max, gap }, big) {
    const small = Math.max(1, big - int(rng, gap[0], Math.min(gap[1], big - 1)));
    return { answer: big, thing: pick(rng, THINGS), options: shuffle(rng, [big, small]), say: ['more'] };
  },
  matchNumber(rng, { max }, n) {
    const all = Array.from({ length: max }, (_, i) => i + 1).filter((i) => i !== n);
    const numbers = [n, ...shuffle(rng, all).slice(0, 2)];
    return { thing: pick(rng, THINGS), left: shuffle(rng, numbers), right: shuffle(rng, numbers), say: ['matchNumber'] };
  },
  find(rng, { pool, many = 3, close }, l) {
    return { answer: l, options: shuffle(rng, lettersWith(rng, l, pool, many, 'shape', close)), say: [`find${letterInfo(l).id}`] };
  },
  first(rng, { pool, many = 3 }, l) {
    return { answer: l, options: shuffle(rng, lettersWith(rng, l, pool, many, 'picture')), say: [`first${letterInfo(l).id}`] };
  },
  matchLetter(rng, { pool, many = 3, close }, l) {
    const letters = lettersWith(rng, l, pool, many, 'shape', close);
    return { left: shuffle(rng, letters), right: shuffle(rng, letters), say: ['matchLetter'] };
  },
  matchPicture(rng, { pool, many = 3 }, l) {
    const letters = lettersWith(rng, l, pool, many, 'picture');
    return { left: shuffle(rng, letters), right: shuffle(rng, letters), say: ['matchPicture'] };
  },
  matchFinal(rng, { many }, l) {
    const letters = [l, ...shuffle(rng, Object.keys(FINALS).filter((f) => f !== l)).slice(0, many - 1)];
    return { left: shuffle(rng, letters), right: shuffle(rng, letters), say: ['matchFinal'] };
  },
  build(rng, { extra }, l) {
    // The letters of the word, and a few others; the child puts them in order.
    const word = wordOf(l);
    const plain = [...word].map((c) => Object.keys(FINALS).find((k) => FINALS[k] === c) ?? c); // ן is a נ too
    const others = shuffle(rng, WORDS.filter((w) => !plain.includes(w))).slice(0, extra);
    return { answer: word, tiles: shuffle(rng, [...word, ...others]), say: ['build', `word${letterInfo(l).id}`] };
  },
  readWord(rng, { pool, many }, l) {
    return { answer: l, word: wordOf(l), options: shuffle(rng, lettersWith(rng, l, pool, many, 'picture')), say: ['readWord'] };
  },
  pictureWord(rng, { pool, many }, l) {
    return { answer: l, options: shuffle(rng, lettersWith(rng, l, pool, many, 'picture')), say: ['pictureWord'] };
  },
  friends(rng, { max }, more) {
    return { answer: more, have: 10 - more, options: numbersAround(rng, more, max), say: ['needten'] };
  },
  tensOnes(rng, { max }, n) {
    // Beside it: the same digits turned round (32 for 23), a ten more or less, one more or less.
    const turned = (n % 10) * 10 + Math.floor(n / 10);
    const fine = (v) => v !== n && v >= 11 && v <= max && v % 10;
    const near = shuffle(rng, [n + 10, n - 10, n + 1, n - 1].filter(fine));
    const others = [...new Set([...(fine(turned) ? [turned] : []), ...near])].slice(0, 2);
    return { answer: n, options: [n, ...others].sort((a, b) => a - b), say: ['tensAsk'] };
  },
  // Two written parts of a word: the child reads them together. A tap says a part.
  blend(rng, { many = 3 }, l) {
    return { answer: l, parts: JOINED[l], options: shuffle(rng, lettersWith(rng, l, Object.keys(JOINED), many, 'picture')), say: ['joinAsk'] };
  },
  // `shown`: the line written on the page, when the clip itself would give the answer away.
  hearLetter(rng, { many = 3 }, target) {
    const [vowel, l] = target.split(':');
    const options = shuffle(rng, [l, ...shuffle(rng, VOWEL_LETTERS.filter((o) => o !== l)).slice(0, many - 1)]);
    return { answer: l, vowel, options, shown: HEARD, say: [`${vowel}${letterInfo(l).id}`, 'kamatzAsk'] };
  },
  hearVowel(rng, { vowels, many = 3 }, target) {
    const [vowel, letter] = target.split(':');
    const options = shuffle(rng, [vowel, ...shuffle(rng, vowels.filter((o) => o !== vowel)).slice(0, many - 1)]);
    return { answer: vowel, letter, options, shown: HEARD, say: [`${vowel}${letterInfo(letter).id}`, 'kamatzAsk'] };
  },
  // An English word: heard, asked about, and heard again. The line on the page does not write it.
  listen(rng, { topics, many = 3 }, word) {
    // A banana is yellow and a cat is one cat: a colour or a number is asked beside its own kind only.
    const own = [TOPICS.Colors, NUMBERS].find((l) => l.includes(word));
    const others = shuffle(rng, topics.flatMap((t) => TOPICS[t]).filter((o) => !own || own.includes(o)).filter((o) => o !== word)).slice(0, many - 1);
    return { answer: word, options: shuffle(rng, [word, ...others]), shown: HEARD, say: [clipOf(word), 'kamatzAsk', clipOf(word)] };
  },
  // A colour and a thing: beside it the same thing in another colour, and the same colour on
  // another thing, so both words must be heard.
  listenTwo(rng, { many = 3 }, couple) {
    return { answer: couple, options: shuffle(rng, [couple, ...besideCouple(rng, couple, many - 1)]), shown: HEARD, say: [clipOf(couple), 'kamatzAsk', clipOf(couple)] };
  },
  // Plates of cookies, the same number on each: how many together.
  groups(rng, step, target) {
    const [a, b] = factors(target);
    return { answer: a * b, a, b, options: productOptions(rng, a, b), say: [`g${target}`, 'cookies'] };
  },
  // The same picture: which exercise tells it. Never the turned one, 4 × 3 for 3 × 4: it has the same answer.
  whichTimes(rng, step, target) {
    const [a, b] = factors(target);
    const others = shuffle(rng, [fact(a - 1, b), fact(a + 1, b), fact(a, b - 1), fact(a, b + 1)].filter((o) => EQUAL_GROUPS.includes(o) && o !== fact(b, a)));
    return { answer: target, a, b, options: shuffle(rng, [target, `${a}+${b}`, others[0]]), say: ['whichTimes'] };
  },
  times(rng, step, target) {
    const [a, b] = factors(target);
    return { answer: a * b, a, b, line: [a, '×', b, '=', '?'], options: productOptions(rng, a, b), say: ['howMuch'] };
  },
  // Cards: `pair`: which two belong together. `face`: how it looks. `clip`: what it says, if it does.
  // A written word, a sum and a written syllable say nothing: reading them is the work.
  pairs(rng, step) {
    const cards = PAIRS[step.of](rng, step).flatMap(([a, b], pair) => [{ pair, ...a }, { pair, ...b }]);
    return { cards: shuffle(rng, cards), count: step.count, of: step.of, say: [`pairs${step.of[0].toUpperCase()}${step.of.slice(1)}`] };
  },
  maze(rng, { cols, rows }, pair) {
    const [who, to] = MAZE_PAIRS[pair];
    return { answer: to, who, to, maze: makeMaze(cols, rows, rng), say: [`maze${pair + 1}`] };
  },
  puzzle(rng, { cols, rows, guide }, l) {
    return { answer: l, cols, rows, guide, order: shuffle(rng, range(0, cols * rows - 1)), say: ['puzzle'] };
  },
  trace(rng, { tol }, shape) {
    return { answer: shape, shape, strokes: SHAPES[shape], tol, say: [`trace${shape[0].toUpperCase()}${shape.slice(1)}`] };
  },
  shadow(rng, { many, close }, l) {
    const pool = close && ROUND.includes(l) ? ROUND : WORDS;
    const others = shuffle(rng, pool.filter((o) => o !== l));
    const rest = [...others, ...shuffle(rng, WORDS.filter((o) => o !== l && !others.includes(o)))].slice(0, many - 1);
    return { answer: l, options: shuffle(rng, [l, ...rest]), say: ['shadow'] };
  },
  odd(rng, { many, flip }, l) {
    const other = pick(rng, WORDS.filter((o) => o !== l));
    const at = int(rng, 0, many - 1);
    const items = Array.from({ length: many }, (_, i) => (i === at ? (flip ? { letter: l, flip: true } : { letter: other }) : { letter: l }));
    return { answer: at, items, options: range(0, many - 1), say: [flip ? 'oddTurn' : 'odd'] };
  },
  hidden(rng, { many }, l) {
    const letters = [l, ...shuffle(rng, WORDS.filter((o) => o !== l)).slice(0, many - 1)];
    const turn = rng() * 2 * Math.PI;
    return { answer: l, scene: shuffle(rng, letters).map((letter, i, all) => ({ letter, ...spot(rng, turn, i, all.length) })), say: ['hidden', `word${letterInfo(l).id}`] };
  },
  race(rng, { to, die }) {
    return { to, die, say: ['raceStart'] };
  },
  memory(rng, { count, extra }, l) {
    const seq = [l, ...shuffle(rng, WORDS.filter((o) => o !== l)).slice(0, count - 1)];
    const order = shuffle(rng, seq);
    const others = shuffle(rng, WORDS.filter((o) => !seq.includes(o))).slice(0, extra);
    return { answer: order.join(''), seq: order, tiles: shuffle(rng, [...order, ...others]), say: ['memoryLook'] };
  },
};

const HEARD = 'מה שמעתם?';
export const productOptions = (rng, a, b) => [a * b, ...shuffle(rng, nearProducts(a, b)).slice(0, 2)].sort((x, y) => x - y);
export function besideCouple(rng, couple, count) {
  const [c, t] = couple.split(':');
  const same = (part, v) => shuffle(rng, COUPLES.filter((o) => o !== couple && o.split(':')[part] === v));
  return [same(1, t)[0], ...same(0, c)].slice(0, count);
}
const numberCard = (n) => ({ face: 'number', value: n, clip: `n${n}` });
const PAIRS = {
  ten: (rng, { count }) => shuffle(rng, [1, 2, 3, 4]).slice(0, count).map((a) => [numberCard(a), numberCard(10 - a)]),
  word(rng, { count, length }) {
    const pool = shuffle(rng, wordsOf(length));
    return lettersWith(rng, pool[0], pool, count, 'picture').map((l) => {
      const clip = `word${letterInfo(l).id}`;
      return [{ face: 'word', value: wordOf(l), found: clip }, { face: 'picture', value: l, clip }];
    });
  },
  sum(rng, { count, most, cross }) {
    // Every answer once, or a sum would have two partners.
    const step = { max: most, ...(cross && { cross }) };
    const table = writtenTable(step, '+');
    return shuffle(rng, [...table.keys()].filter((r) => r >= 3)).slice(0, count).map((r) => {
      const [a, b] = pick(rng, table.get(r));
      return [{ face: 'sum', value: `${a} + ${b}`, found: `n${r}` }, numberCard(r)];
    });
  },
  sound(rng, { count, vowels }) {
    const all = shuffle(rng, vowels.flatMap((v) => VOWEL_LETTERS.map((l) => [v, l]))).slice(0, count);
    return all.map(([v, l]) => {
      const clip = `${v}${letterInfo(l).id}`;
      return [{ face: 'syllable', value: syllable(v, l), found: clip }, { face: 'sound', value: `${v}:${l}`, clip }];
    });
  },
};

// Where a hidden picture stands: round a middle, close enough to cross the lines of the
// others, far enough that a finger can tell which one it means. Centres in a box of 100.
function spot(rng, from, i, n) {
  const turn = from + (2 * Math.PI * i) / n;
  const far = n <= 3 ? 17 : 22;
  return { x: 50 + far * Math.cos(turn), y: 50 + far * Math.sin(turn), size: n <= 3 ? 52 : 44, tilt: int(rng, -14, 14) };
}

// The words a step uses: by their length.
const wordsOf = ([shortest, longest]) => WORDS.filter((l) => wordOf(l).length >= shortest && wordOf(l).length <= longest);

function targets(step) {
  if (step.pool) return step.pool;
  switch (step.kind) {
    case 'maze': return range(0, MAZE_PAIRS.length - 1);
    case 'race': return [0]; // every race is the same board: there is no answer to repeat
    case 'puzzle': return WORDS;
    case 'trace': return step.shapes;
    case 'odd': return step.flip ? TURNS : WORDS;
    case 'shadow': case 'hidden': case 'memory': return WORDS;
    case 'matchFinal': return Object.keys(FINALS);
    case 'pairs': return range(0, PAGES.pairs - 1); // which round: the cards are new every time
    case 'blend': return Object.keys(JOINED);
    case 'hearLetter': case 'hearVowel': return step.vowels.flatMap((v) => VOWEL_LETTERS.map((l) => `${v}:${l}`));
    case 'listen': return step.topics.flatMap((t) => TOPICS[t]);
    case 'listenTwo': return COUPLES;
    case 'groups': return UNLIKE_GROUPS;
    case 'whichTimes': return EQUAL_GROUPS.filter((id) => id !== '2x2'); // there 2 + 2 is right too
    case 'times': return factsOf(step);
    case 'tensOnes': return range(11, step.max).filter((n) => n % 10);
    case 'sequence': return range(step.by, step.max, step.by);
    case 'take': return range(1, step.max - 1);
    case 'sum': return range(2, step.max);
    case 'more': return range(step.gap[0] + 1, step.max);
    default: return range(1, step.max);
  }
}

// A step with the letters or words it draws from.
function stepOf(subject, i) {
  const step = { ...STEPS[subject][i] };
  if (step.groups) step.pool = [...GROUPS.slice(0, step.groups).join('')];
  if (step.length) step.pool = wordsOf(step.length);
  return step;
}

// Is this a question the step can ask? Targets come back from storage, so nothing is trusted.
export function canAsk(subject, i, target) {
  const step = STEPS[subject]?.[i] && stepOf(subject, i);
  if (!step) return false;
  if (step.kind !== 'written') return targets(step).includes(target);
  if (!Array.isArray(target) || target.length !== 3) return false;
  const [op, a, b] = target;
  return (op === '+' || op === '-') && Number.isInteger(a) && Number.isInteger(b) && fits(step, op, a, b, op === '-' ? a - b : a + b);
}

// The same question again, with other choices around it.
export function askAgain(subject, i, target, rng = Math.random) {
  const step = stepOf(subject, i);
  const q = step.kind === 'written' ? sumOf(rng, step, ...target) : { kind: step.kind, target, ...MAKE[step.kind](rng, step, target) };
  return { ...q, step: i };
}

// Puts questions that come back (`again`: [{ step, target }]) in a page, `most` of them.
// Never first, and never beside a question with the same answer.
export function mixIn(page, subject, again, most, rng = Math.random) {
  const mixed = [...page];
  const taken = new Set();
  const free = [2, 4, 3, 1].filter((k) => k < page.length);
  const isIn = (e) => mixed.findIndex((q) => q.step === e.step && String(q.target) === String(e.target));
  for (const e of again) {
    if (taken.size === most) break;
    const there = isIn(e);
    if (there >= 0) {
      taken.add(there); // the page asks it anyway
      continue;
    }
    const q = askAgain(subject, e.step, e.target, rng);
    const clash = (o) => o && o.answer !== undefined && o.answer === q.answer;
    const at = free.find((k) => !taken.has(k) && !clash(mixed[k - 1]) && !clash(mixed[k + 1]));
    if (at === undefined) continue;
    mixed[at] = q;
    taken.add(at);
  }
  return mixed;
}

// The list in an order where no two neighbours have the same `of`: the sign or the letter of
// 'hiriq:מ', the answer of '2x10' and '4x5'.
function apart(list, of) {
  const left = [...list];
  const out = [];
  while (left.length) {
    const i = left.findIndex((t) => !out.length || of(t) !== of(out.at(-1)));
    out.push(...left.splice(Math.max(i, 0), 1));
  }
  return out;
}

// A page: every target appears once before any of them comes back, and never twice in a row.
// `ops`: for written sums, '+', '-' or '±' (both, taking turns).
export function makePage(subject, stepIndex, rng = Math.random, ops = '±') {
  const step = stepOf(subject, stepIndex);
  if (step.kind === 'written') {
    const turns = ops === '±' ? shuffle(rng, ['+', '-']) : [ops];
    const page = [];
    for (let i = 0; i < PAGES[subject]; i++) page.push({ ...writtenSum(rng, step, turns[i % turns.length], page.map((q) => q.answer)), step: stepIndex });
    return page;
  }
  const size = PAGES[subject];
  const list = [];
  while (list.length < size) {
    let round = shuffle(rng, targets(step));
    if (step.kind.startsWith('hear')) round = apart(round, (t) => t.split(':')[step.kind === 'hearVowel' ? 0 : 1]);
    if (step.kind === 'groups' || step.kind === 'times') round = apart(round, (t) => factors(t)[0] * factors(t)[1]);
    if (round[0] === list.at(-1)) round.push(round.shift());
    list.push(...round);
  }
  // Where the answer is not the target itself (what is left, a missing part), draw again
  // rather than ask for the same answer twice in a row.
  const page = [];
  for (const t of list.slice(0, size)) {
    let q;
    for (let tries = 0; tries < 20; tries++) {
      q = { kind: step.kind, step: stepIndex, target: t, ...MAKE[step.kind](rng, step, t) };
      if (q.answer === undefined || q.answer !== page.at(-1)?.answer) break;
    }
    page.push(q);
  }
  if (step.kind === 'trace') page[0].say // the first shape of a page says where to start = [...page[0].say, 'fromDot'];
  return page;
}

export const ALL_LETTERS = LETTERS.map((l) => l.letter);
