// Makes the questions of a page. No screen, no sound: everything here can be tested alone.
import { LETTERS, letterInfo } from './narration.js';

export const PAGE = 5; // questions on a page

// Each subject is a ladder of small steps. Two steps make a level.
export const STEPS = {
  math: [
    { level: 1, kind: 'count', max: 3 },
    { level: 1, kind: 'count', max: 5 },
    { level: 2, kind: 'matchNumber', max: 6 },
    { level: 2, kind: 'matchNumber', max: 10 },
    { level: 3, kind: 'more', max: 10, gap: [3, 6] },
    { level: 3, kind: 'more', max: 10, gap: [1, 2] },
    { level: 4, kind: 'sum', max: 5 },
    { level: 4, kind: 'sum', max: 10 },
  ],
  letters: [
    { level: 1, kind: 'find', groups: 1 },
    { level: 1, kind: 'find', groups: 2 },
    { level: 2, kind: 'matchLetter', groups: 2 },
    { level: 2, kind: 'matchLetter', groups: 3 },
    { level: 3, kind: 'first', groups: 3 },
    { level: 3, kind: 'first', groups: 4 },
    { level: 4, kind: 'matchPicture', groups: 4 },
    { level: 4, kind: 'matchPicture', groups: 5 },
  ],
};

// The order in which letters join.
export const GROUPS = ['משלא', 'בגדר', 'קתנה', 'סחפי', 'כטצעזו'];

// Never offered together: the child hears the same sound, or sees almost the same shape.
const SOUND = ['אעה', 'חכ', 'טת', 'כק', 'בו'];
const SHAPE = ['דר', 'הח', 'וז', 'בכ'];
// Pictures a child may call by another name: a dove is a bird, water is a cup, a train is an engine.
const PICTURE = ['יצ', 'מכ', 'רק'];
const inSame = (sets, a, b) => sets.some((s) => s.includes(a) && s.includes(b));
export const confusing = (a, b, how) => inSame(SOUND, a, b) || inSame(how === 'shape' ? SHAPE : PICTURE, a, b);

const THINGS = ['תות', 'דג', 'בננה', 'ציפור', 'לימון', 'ורד', 'חתול'];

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

// The answer and two other numbers close to it, in order.
function numbersAround(rng, answer, max) {
  const top = Math.max(max, 3);
  const near = [];
  for (let n = 1; n <= top; n++) if (n !== answer && Math.abs(n - answer) <= 3) near.push(n);
  return [answer, ...shuffle(rng, near).slice(0, 2)].sort((a, b) => a - b);
}

// `count` letters that can stand next to each other, starting with `first`.
function lettersWith(rng, first, pool, count, how) {
  const chosen = [first];
  for (const l of shuffle(rng, pool)) {
    if (chosen.length === count) break;
    if (!chosen.includes(l) && chosen.every((c) => !confusing(c, l, how))) chosen.push(l);
  }
  return chosen;
}

const MAKE = {
  count(rng, { max }, n) {
    return { answer: n, thing: pick(rng, THINGS), options: numbersAround(rng, n, max), say: ['count'] };
  },
  sum(rng, { max }, total) {
    const a = int(rng, 1, total - 1);
    return { answer: total, parts: [a, total - a], thing: pick(rng, THINGS), options: numbersAround(rng, total, max), say: ['sum'] };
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
  find(rng, { pool }, l) {
    return { answer: l, options: shuffle(rng, lettersWith(rng, l, pool, 3, 'shape')), say: [`find${letterInfo(l).id}`] };
  },
  first(rng, { pool }, l) {
    return { answer: l, options: shuffle(rng, lettersWith(rng, l, pool, 3, 'picture')), say: [`first${letterInfo(l).id}`] };
  },
  matchLetter(rng, { pool }, l) {
    const letters = lettersWith(rng, l, pool, 3, 'shape');
    return { left: shuffle(rng, letters), right: shuffle(rng, letters), say: ['matchLetter'] };
  },
  matchPicture(rng, { pool }, l) {
    const letters = lettersWith(rng, l, pool, 3, 'picture');
    return { left: shuffle(rng, letters), right: shuffle(rng, letters), say: ['matchPicture'] };
  },
};

function targets(step) {
  if (step.pool) return step.pool;
  const from = step.kind === 'sum' ? 2 : step.kind === 'more' ? step.gap[0] + 1 : 1;
  return Array.from({ length: step.max - from + 1 }, (_, i) => from + i);
}

// A page: every target appears once before any of them comes back, and never twice in a row.
export function makePage(subject, stepIndex, rng = Math.random) {
  const step = { ...STEPS[subject][stepIndex] };
  if (step.groups) step.pool = [...GROUPS.slice(0, step.groups).join('')];
  const list = [];
  while (list.length < PAGE) {
    const round = shuffle(rng, targets(step));
    if (round[0] === list.at(-1)) round.push(round.shift());
    list.push(...round);
  }
  return list.slice(0, PAGE).map((t) => ({ kind: step.kind, ...MAKE[step.kind](rng, step, t) }));
}

export const ALL_LETTERS = LETTERS.map((l) => l.letter);
