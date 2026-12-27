// The multiplication room: its boards (equal groups, rows, an egg tray, hands, a ladybug) and its
// lessons. Always the picture first, and then the exercise that tells it.
import { cookie, picture } from './pictures.js';
import { productOptions, shuffle } from './questions.js';
import { AFTER, el, mark, scenes, sticks, still, wait } from './stage.js';
import { EQUAL_GROUPS, UNLIKE_GROUPS, fact, factors } from './times.js';

const drawing = (letter) => () => Object.assign(el('span', 'one'), { innerHTML: picture(letter) });

// Plates (or vases) in a row, `sizes[i]` things on each. `item()` makes one thing.
export function plates(sizes, item, kind = 'plate') {
  const box = el('div', 'plates');
  box.dir = 'ltr';
  box.style.setProperty('--groups', sizes.length);
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', `${sizes.length} קבוצות`);
  const most = Math.max(...sizes);
  for (const n of sizes) {
    const p = el('div', kind);
    p.style.setProperty('--cols', most > 4 ? 3 : Math.min(2, Math.max(most, 1)));
    for (let i = 0; i < n; i++) p.append(item());
    box.append(p);
  }
  return box;
}

// Rows of dots: every row is one group. After five dots a small gap, so ten is seen at a glance.
export function rowsOf(rows, cols, kind = 'dots') {
  const box = el('div', `rowsOf ${kind}${cols > 5 ? ' long' : ''}`);
  box.dir = 'ltr';
  box.style.setProperty('--rows', rows);
  box.style.setProperty('--cols', cols);
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', `${rows} שורות של ${cols}`);
  for (let r = 0; r < rows; r++) {
    const row = el('div', 'rowOf');
    for (let c = 0; c < cols; c++) row.append(el('i', ''));
    box.append(row);
  }
  return box;
}

// The picture of a × b, for whoever is stuck on the written exercise. One and zero need plates.
export const showFact = (a, b) => (b <= 1 ? plates(Array(a).fill(b), () => el('i', 'ball')) : rowsOf(a, b));

// An exercise as an option: '3x4' and '3+4'.
export const written = (id) => `<span class="sum">${id.replace('x', ' × ').replace('+', ' + ')}</span>`;

function sentence(parts) {
  const line = el('div', 'sentence');
  line.dir = 'ltr';
  for (const p of parts) line.append(el('span', p === '?' ? 'blank' : typeof p === 'number' ? '' : 'sign', p === '?' ? '' : p));
  return line;
}
// Under the plates, once the answer is found: first the long sum, and then the short way to write it.
export function toldInWriting(a, b) {
  const box = el('div', 'told');
  const long = Array(a).fill(b).flatMap((n, i) => (i ? ['+', n] : [n]));
  const short = sentence([a, '×', b, '=', a * b]);
  short.classList.add('short');
  box.append(sentence([...long, '=', a * b]), short);
  return box;
}
const board = (stage, ...parts) => stage.replaceChildren(...parts);
const solved = (a, b) => sentence([a, '×', b, '=', a * b]);
const asked = (a, b) => sentence([a, '×', b, '=', '?']);

const INK = '#3d3152';
// A ladybug with `n` dots on each wing.
function ladybug(n) {
  const spot = (i, side) => `<circle cx="${side * (i < 5 ? 26 : 56)}" cy="${(i % 5) * 24 - 48}" r="9" fill="${INK}"/>`;
  const wing = (side) => `<g class="wing">${Array.from({ length: n }, (_, i) => spot(i, side)).join('')}</g>`;
  const box = el('div', 'bug');
  box.innerHTML = `<svg viewBox="-104 -132 208 232" role="img" aria-label="חיפושית"><g stroke="${INK}" stroke-width="5" stroke-linecap="round"><path d="M-18-108q-8-16-22-18M18-108q8-16 22-18" fill="none"/><circle cy="-84" r="34" fill="${INK}"/><circle r="94" fill="#e8564f"/><path d="M0-94V94"/></g><circle cx="-12" cy="-104" r="6" fill="#fff"/><circle cx="12" cy="-104" r="6" fill="#fff"/>${wing(-1)}${wing(1)}</svg>`;
  return box;
}
// Open hands, five fingers each.
const FINGERS = 'M26 58L12 42M34 50L28 20M46 48L45 12M58 50L62 16M68 56L78 28';
function hands(n) {
  const box = el('div', 'hands');
  box.dir = 'ltr';
  for (let i = 0; i < n; i++) {
    const h = el('div', 'hand');
    h.innerHTML = `<svg viewBox="0 0 90 100" role="img" aria-label="יד"><g stroke-linecap="round" fill="none"><path d="${FINGERS}" stroke="${INK}" stroke-width="15"/><rect x="24" y="46" width="48" height="46" rx="16" fill="#ffd9b0" stroke="${INK}" stroke-width="4"/><path d="${FINGERS}" stroke="#ffd9b0" stroke-width="8"/></g></svg>`;
    box.append(h);
  }
  return box;
}
function bundles(n) {
  const box = el('div', 'holds');
  sticks(box, n, 0);
  return box;
}
// Marks the i-th child of what `selector` finds: the voice counts it now.
const counted = (stage, selector) => (i) => stage.querySelectorAll(selector).forEach((e, k) => e.classList.toggle('now', k === i));
const jumps = (n, by) => Array.from({ length: n }, (_, i) => `n${(i + 1) * by}`);

// The child tries: the picture and the exercise, and then the whole fact is said.
// `pairs`: which facts; `show(a, b)`: the picture beside them.
const practice = (pairs, show) => async (stage, rng, choose, { rounds = 3, say }) => {
  for (const [a, b] of shuffle(rng, pairs).slice(0, rounds)) {
    board(stage, show(a, b), asked(a, b));
    if (!(await choose({ answer: a * b, clip: 'howMuch', options: productOptions(rng, a, b) }))) return false;
    board(stage, show(a, b), solved(a, b));
    await say?.(`x${fact(a, b)}`);
    await wait(AFTER);
  }
  return true;
};
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const bananas = drawing('ב');
const roses = drawing('ו');

const tmGroups = {
  async watch(stage, step) {
    let box;
    return scenes(step, [
      ['tmGroupsW1', () => board(stage, (box = plates([2, 1, 2], bananas)))],
      ['tmGroupsW2', () => mark([box.children[1]])],
      ['tmGroupsW3', () => { mark([box.children[1]], false); box.children[1].append(Object.assign(bananas(), { className: 'one new' })); }],
      ['tmGroupsW4'],
    ]);
  },
  // How many groups, how many in each, how many together: one of each.
  async tries(stage, rng, choose, { rounds = 3, say }) {
    const pairs = shuffle(rng, UNLIKE_GROUPS.map(factors).filter(([a, b]) => a * b <= 15));
    const asks = [['cookies', (a, b) => a * b], ['tmHowMany', (a) => a], ['tmInEach', (a, b) => b]].slice(0, rounds).reverse();
    for (const [i, [clip, answerOf]] of asks.entries()) {
      const [a, b] = pairs[i];
      const answer = answerOf(a, b);
      board(stage, plates(Array(a).fill(b), () => Object.assign(el('span', 'one'), { innerHTML: cookie() })));
      const options = clip === 'cookies' ? productOptions(rng, a, b) : [a, b, a * b].sort((x, y) => x - y);
      if (!(await choose({ answer, clip, options }))) return false;
      if (clip === 'cookies') stage.append(toldInWriting(a, b));
      await say?.(clip === 'cookies' ? `x${fact(a, b)}` : `g${fact(a, b)}`);
      await wait(AFTER);
    }
    return true;
  },
};

const vases = (a, b) => plates(Array(a).fill(b), roses, 'plate vase');
const tmSum = {
  clips: ['x3x4', 'whichTimes'],
  async watch(stage, step) {
    const short = (n) => { board(stage, vases(3, 4), sentence([3, '×', 4])); stage.querySelectorAll('.sentence span')[n]?.classList.add('now'); };
    return scenes(step, [
      ['tmSumW1', () => board(stage, vases(3, 4))],
      ['tmSumW2', () => board(stage, vases(3, 4), sentence([4, '+', 4, '+', 4]))],
      ['tmSumW3', () => short(1)],
      ['tmSumW4', () => short(0)],
      ['tmSumW5', () => short(2)],
      ['x3x4', () => board(stage, vases(3, 4), solved(3, 4))],
    ]);
  },
  async tries(stage, rng, choose, { rounds = 3, say }) {
    for (const [a, b] of shuffle(rng, EQUAL_GROUPS.map(factors).filter(([a, b]) => a !== b && a > 2)).slice(0, rounds)) {
      board(stage, vases(a, b));
      const options = shuffle(rng, [fact(a, b), fact(a - 1, b), `${a}+${b}`]);
      if (!(await choose({ answer: fact(a, b), clip: 'whichTimes', options, look: written }))) return false;
      board(stage, vases(a, b), solved(a, b));
      await say?.(`x${fact(a, b)}`);
      await wait(AFTER);
    }
    return true;
  },
};

const tmTwo = {
  clips: ['x2x6'],
  async watch(stage, step) {
    return scenes(step, [
      ['tmTwoW1', () => board(stage, ladybug(6))],
      ['tmTwoW2', () => board(stage, ladybug(6), sentence([6, '+', 6]))],
      ['x2x6', () => board(stage, ladybug(6), solved(2, 6))],
      ['tmTwoW3'],
    ]);
  },
  tries: practice(range(3, 9).filter((n) => n !== 6).map((n) => [2, n]), (_, n) => ladybug(n)),
};

const tmTen = {
  clips: ['x3x10', ...jumps(3, 10)],
  async watch(stage, step) {
    return scenes(step, [
      ['tmTenW1', () => board(stage, bundles(3))],
      [jumps(3, 10), null, counted(stage, '.bundle')],
      ['tmTenW2', () => board(stage, bundles(3), asked(3, 10))],
      ['x3x10', () => board(stage, bundles(3), solved(3, 10))],
    ]);
  },
  tries: practice([2, 4, 5, 6, 7].map((n) => [n, 10]), bundles),
};

const tmFive = {
  clips: ['x4x5', ...jumps(4, 5)],
  async watch(stage, step) {
    return scenes(step, [
      ['tmFiveW1', () => board(stage, hands(4))],
      [jumps(4, 5), null, counted(stage, '.hand')],
      ['tmFiveW2', () => board(stage, hands(4), asked(4, 5))],
      ['x4x5', () => board(stage, hands(4), solved(4, 5))],
    ]);
  },
  tries: practice([2, 3, 5, 6].map((n) => [n, 5]), hands),
};

// The tray turns: the board of the turned rows starts as it was before, and comes round.
function turned(rows, cols) {
  const tray = rowsOf(rows, cols, 'eggs');
  if (!still()) requestAnimationFrame(() => tray.animate?.([{ transform: 'rotate(-90deg)' }, { transform: 'none' }], { duration: 1300, easing: 'ease-in-out' }));
  return tray;
}
const tmTurn = {
  clips: ['x2x5', 'x5x2'],
  async watch(stage, step) {
    return scenes(step, [
      ['tmTurnW1', () => board(stage, rowsOf(2, 5, 'eggs'))],
      ['x2x5', () => board(stage, rowsOf(2, 5, 'eggs'), solved(2, 5))],
      ['tmTurnW2', () => board(stage, turned(5, 2), sentence([5, '×', 2]))],
      ['x5x2', () => board(stage, rowsOf(5, 2, 'eggs'), solved(5, 2))],
      ['tmTurnW3'],
    ]);
  },
  // One way is told, and the child finds the other.
  async tries(stage, rng, choose, { rounds = 3, say }) {
    for (const [a, b] of shuffle(rng, [[2, 3], [2, 4], [5, 3], [5, 4], [2, 6], [5, 6]]).slice(0, rounds)) {
      board(stage, rowsOf(a, b, 'eggs'), solved(a, b));
      await say?.(`x${fact(a, b)}`);
      board(stage, turned(b, a), asked(b, a));
      if (!(await choose({ answer: a * b, clip: 'howMuch', options: productOptions(rng, b, a) }))) return false;
      board(stage, rowsOf(b, a, 'eggs'), solved(b, a));
      await say?.(`x${fact(b, a)}`);
      await wait(AFTER);
    }
    return true;
  },
};

const tmFour = {
  clips: ['x4x6', 'x2x6'],
  async watch(stage, step) {
    const half = (from) => { const r = rowsOf(4, 6); mark([...r.children].slice(from, from + 2)); return r; };
    return scenes(step, [
      ['tmFourW1', () => board(stage, half(0))],
      ['x2x6', () => board(stage, half(0), solved(2, 6))],
      ['tmFourW2', () => board(stage, half(2), sentence([12, '+', 12, '=', 24]))],
      ['x4x6', () => board(stage, rowsOf(4, 6), solved(4, 6))],
      ['tmFourW3'],
    ]);
  },
  // Twice, and twice again: each try is two questions, and the first helps the second.
  async tries(stage, rng, choose, { rounds = 3, say }) {
    for (const n of shuffle(rng, [3, 5, 7, 8]).slice(0, rounds)) {
      for (const a of [2, 4]) {
        const rows = () => { const r = rowsOf(4, n); if (a === 2) mark([...r.children].slice(0, 2)); return r; };
        board(stage, rows(), asked(a, n));
        if (!(await choose({ answer: a * n, clip: 'howMuch', options: productOptions(rng, a, n) }))) return false;
        board(stage, rows(), solved(a, n));
        await say?.(`x${fact(a, n)}`);
        await wait(AFTER);
      }
    }
    return true;
  },
};

const tmOneZero = {
  clips: ['x5x1', 'x5x0'],
  async watch(stage, step) {
    const five = (n) => plates(Array(5).fill(n), bananas);
    return scenes(step, [
      ['tmOneZeroW1', () => board(stage, five(1))],
      ['x5x1', () => board(stage, five(1), solved(5, 1))],
      ['tmOneZeroW2', () => board(stage, five(0))],
      ['x5x0', () => board(stage, five(0), solved(5, 0))],
      ['tmOneZeroW3'],
    ]);
  },
  tries: practice([[3, 0], [4, 1], [6, 0], [6, 1]], (a, b) => plates(Array(a).fill(b), bananas)),
};

export const TIMES_PLAYS = { tmGroups, tmSum, tmTwo, tmTen, tmFive, tmTurn, tmFour, tmOneZero };
