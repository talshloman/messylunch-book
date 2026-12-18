// Makes the questions of a page. No screen, no sound: everything here can be tested alone.
import { LETTERS, letterInfo } from './narration.js';
import { MAZE_PAIRS, makeMaze } from './maze.js';

// Questions on a page, by subject. A maze or a puzzle takes longer than a question.
export const PAGES = { math: 5, letters: 5, mazes: 3, puzzles: 2 };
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
    { level: 4, kind: 'written', op: '+', max: 10 },
    { level: 4, kind: 'written', op: '-', max: 10 },
    { level: 5, kind: 'sequence', by: 1, max: 10 },
    { level: 5, kind: 'sequence', by: 1, max: 20 },
    { level: 6, kind: 'written', op: '+', max: 20 },
    { level: 6, kind: 'written', op: '-', max: 20 },
    { level: 7, kind: 'written', op: '+?', max: 10 },
    { level: 7, kind: 'written', op: '+?', max: 20 },
    { level: 8, kind: 'sequence', by: 2, max: 20 },
    { level: 8, kind: 'sequence', by: 10, max: 100 },
    { level: 9, kind: 'written', op: '+', max: 100, by: 10 },
    { level: 9, kind: 'written', op: '-', max: 100, by: 10 },
    { level: 10, kind: 'written', op: '+', max: 99, by: 1 },
    { level: 10, kind: 'written', op: '-', max: 99, by: 1 },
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
  // A maze grows by a row or a column on every step.
  mazes: Array.from({ length: 20 }, (_, i) => ({ level: 1 + (i >> 1), kind: 'maze', cols: 3 + (i >> 1) + (i & 1), rows: 3 + (i >> 1) })),
  // A picture cut into more and more pieces; the faint picture under the pieces stays for the first three.
  puzzles: [[2, 2], [3, 2], [3, 3], [3, 3], [4, 3], [4, 3], [4, 4], [4, 4], [5, 4], [5, 4],
    [5, 5], [5, 5], [6, 5], [6, 5], [6, 6], [6, 6], [7, 6], [7, 6], [7, 7], [7, 7]]
    .map(([cols, rows], i) => ({ level: 1 + (i >> 1), kind: 'puzzle', cols, rows, guide: i < 3 })),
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
function numbersAround(rng, answer, max, by = 1) {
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

// Two numbers that add up to `total` with no carrying, as a child adds tens and ones apart.
function splitWithoutCarry(rng, total, by) {
  if (by === 10) {
    const a = 10 * int(rng, 1, total / 10 - 1);
    return [a, total - a];
  }
  if (total <= 20) {
    const a = int(rng, 1, total - 1);
    return [a, total - a];
  }
  const tens = Math.floor(total / 10);
  const ones = total % 10;
  const aTens = int(rng, 1, tens - 1);
  const aOnes = int(rng, 0, ones);
  return [aTens * 10 + aOnes, total - aTens * 10 - aOnes];
}
// The smallest total of a written question: past 10, the numbers are over 10.
const lowest = (step) => (step.max > 10 ? 11 : 2);

// Every written question is made from its answer, so answers can follow a page's order.
const WRITTEN = {
  '+'(rng, step, total) {
    const [a, b] = splitWithoutCarry(rng, total, step.by);
    return { answer: total, line: [a, '+', b, '=', '?'], say: ['howMuch'] };
  },
  '-'(rng, step, left) {
    let b;
    if (step.by === 10) b = 10 * int(rng, 1, (step.max - left) / 10);
    else if (step.max <= 20) b = int(rng, Math.max(1, lowest(step) - left), step.max - left);
    else {
      // No borrowing: the ones of the answer and of the number taken stay under 10 together.
      const tens = Math.floor(left / 10), ones = left % 10;
      b = 10 * int(rng, Math.max(1, 2 - tens), 9 - tens) + int(rng, 0, 9 - ones);
    }
    return { answer: left, line: [left + b, '-', b, '=', '?'], say: ['howMuch'] };
  },
  '+?'(rng, step, part) {
    const a = int(rng, Math.max(1, lowest(step) - part), step.max - part);
    return { answer: part, line: [a, '+', '?', '=', a + part], say: ['missing'] };
  },
};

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
  written(rng, step, target) {
    const q = WRITTEN[step.op](rng, step, target);
    return { ...q, options: numbersAround(rng, q.answer, step.max, step.by === 10 ? 10 : 1) };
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
  maze(rng, { cols, rows }, pair) {
    const [who, to] = MAZE_PAIRS[pair];
    return { answer: to, who, to, maze: makeMaze(cols, rows, rng), say: [`maze${pair + 1}`] };
  },
  puzzle(rng, { cols, rows, guide }, l) {
    return { answer: l, cols, rows, guide, order: shuffle(rng, range(0, cols * rows - 1)), say: ['puzzle'] };
  },
};

// The words a step uses: by their length.
const wordsOf = ([shortest, longest]) => WORDS.filter((l) => wordOf(l).length >= shortest && wordOf(l).length <= longest);

function targets(step) {
  if (step.pool) return step.pool;
  switch (step.kind) {
    case 'maze': return range(0, MAZE_PAIRS.length - 1);
    case 'puzzle': return WORDS;
    case 'matchFinal': return Object.keys(FINALS);
    case 'sequence': return range(step.by, step.max, step.by);
    case 'take': return range(1, step.max - 1);
    case 'sum': return range(2, step.max);
    case 'more': return range(step.gap[0] + 1, step.max);
    case 'written':
      if (step.op === '-' && step.by === 10) return range(10, step.max - 10, 10);
      if (step.op === '-' && step.max > 20) return range(1, 89);
      if (step.op !== '+') return range(1, step.max - 1);
      if (step.by === 10) return range(20, step.max, 10);
      if (step.max > 20) return range(21, step.max).filter((n) => n % 10 !== 0);
      return range(lowest(step), step.max);
    default: return range(1, step.max);
  }
}

// A page: every target appears once before any of them comes back, and never twice in a row.
export function makePage(subject, stepIndex, rng = Math.random) {
  const step = { ...STEPS[subject][stepIndex] };
  if (step.groups) step.pool = [...GROUPS.slice(0, step.groups).join('')];
  if (step.length) step.pool = wordsOf(step.length);
  const size = PAGES[subject];
  const list = [];
  while (list.length < size) {
    const round = shuffle(rng, targets(step));
    if (round[0] === list.at(-1)) round.push(round.shift());
    list.push(...round);
  }
  // Where the answer is not the target itself (what is left, a missing part), draw again
  // rather than ask for the same answer twice in a row.
  const page = [];
  for (const t of list.slice(0, size)) {
    let q;
    for (let tries = 0; tries < 20; tries++) {
      q = { kind: step.kind, ...MAKE[step.kind](rng, step, t) };
      if (q.answer === undefined || q.answer !== page.at(-1)?.answer) break;
    }
    page.push(q);
  }
  return page;
}

export const ALL_LETTERS = LETTERS.map((l) => l.letter);
