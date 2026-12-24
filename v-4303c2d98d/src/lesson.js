// Lessons: a short show in pictures and voice, then the child tries. Every lesson has
// watch(stage, step, how): the show, scene by scene, and tries(stage, rng, choose, how).
// `step(clip, each)` says a clip, or a list of parts and calls each(i) with every part, and
// waits; it is false once the child left.
// `how.rounds`: how many questions, three unless said. A trick lesson has one sum for each of how.parts.
// `choose({ answer, clip, options, look })` asks and resolves once it is right.
//
// The trick lessons: on the way through a ten (or the twenty), stop at it first.
// 8 + 5: two more make 10, three are left, 10 + 3 = 13. 13 - 5: three down to 10, two more, 8.
import { JOINED, KAMATZ, LESSON_EXAMPLES, SYLLABLES, VOWEL_IDS, VOWEL_LETTERS, letterInfo, syllable } from './narration.js';
import { NUMBERS, TOPICS, clipOf } from './english.js';
import { STEPS, besideCouple, numbersAround, shuffle, writtenSum } from './questions.js';
import { picture, wordPicture } from './pictures.js';

export { LESSONS, lessonOf } from './lessons-list.js';

const still = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('still');
const el = (tag, className, text) => {
  const e = document.createElement(tag);
  e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
};

// A dot flies from where it is to its new place.
function move(dot, to) {
  const from = dot.getBoundingClientRect();
  to.append(dot);
  if (still() || !dot.animate) return;
  const now = dot.getBoundingClientRect();
  dot.animate([{ transform: `translate(${from.left - now.left}px, ${from.top - now.top}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.3,.7,.3,1)' });
}
const mark = (els, on = true) => els.forEach((e) => e.classList.toggle('wanted', on));

// The sum on top, ten-frames in the middle (rows of five), and the dots to add, or the dots
// taken away, below.
function board(stage, base, op, a, b) {
  stage.replaceChildren();
  const line = el('div', 'sentence');
  line.dir = 'ltr';
  const parts = [a, op === '-' ? '−' : '+', b, '=', '?'].map((p) => el('span', p === '?' ? 'blank' : typeof p === 'number' ? '' : 'sign', p === '?' ? '' : p));
  line.append(...parts);
  line.setAttribute('aria-label', `${a} ${op === '-' ? 'פחות' : 'ועוד'} ${b}`);
  const frames = el('div', 'frames');
  frames.dir = 'ltr';
  const cells = [];
  for (let f = 0; f <= base / 10; f++) {
    const frame = el('div', 'frame10');
    for (let i = 0; i < 10; i++) cells.push(frame.appendChild(el('span', 'cell')));
    frames.append(frame);
  }
  const tray = el('div', `tray5${op === '-' ? ' taken' : ''}`);
  tray.dir = 'ltr';
  for (let i = 0; i < a; i++) cells[i].append(el('span', 'dot'));
  if (op === '+') for (let i = 0; i < b; i++) tray.append(el('span', 'dot more'));
  stage.append(line, frames, tray);

  const waiting = () => [...tray.children];
  const dotsIn = (from, to) => cells.slice(from, to).map((c) => c.firstChild);
  const over = op === '+' ? base - a : a - base; // to the ten, or down to it
  const rest = b - over;
  return {
    over, rest, answer: op === '+' ? a + b : a - b,
    markOver: () => mark(op === '+' ? cells.slice(a, base) : dotsIn(base, a)),
    toBase() {
      mark([...stage.querySelectorAll('.wanted')], false);
      stage.querySelector('.apart')?.classList.remove('apart');
      if (op === '+') waiting().slice(0, over).forEach((d, i) => move(d, cells[a + i]));
      else dotsIn(base, a).reverse().forEach((d) => { d.classList.add('gone'); move(d, tray); });
    },
    // The number added (or taken) in two parts: what reaches the ten, and the rest, apart.
    split() {
      if (op === '+') {
        mark(waiting().slice(0, over));
        waiting()[over]?.classList.add('apart');
      } else mark(dotsIn(base, a));
    },
    markRest: () => mark(op === '+' ? waiting() : dotsIn(base - rest, base)),
    restDone() {
      mark([...stage.querySelectorAll('.wanted')], false);
      if (op === '+') waiting().forEach((d, i) => move(d, cells[base + i]));
      else dotsIn(base - rest, base).reverse().forEach((d) => { d.classList.add('gone'); move(d, tray); });
    },
    fill() {
      parts[4].className = 'filled';
      parts[4].textContent = op === '+' ? a + b : a - b;
    },
  };
}

// The show. `step(clip)` says a clip and waits; it is false once the child left.
async function watchTrick(stage, id, op, step) {
  const { base, plus, minus } = LESSON_EXAMPLES[id];
  const b = board(stage, base, op, ...(op === '+' ? plus : minus));
  const scenes = op === '+'
    ? [['P1'], ['P2', b.markOver], ['PS', b.split], ['P3', b.toBase], ['P4', b.markRest], ['P5', () => { b.restDone(); b.fill(); }]]
    : [['M1'], ['MS', b.split], ['M2', b.toBase], ['M3', b.markRest], ['M4', () => { b.restDone(); b.fill(); }]];
  for (const [clip, act] of scenes) {
    act?.();
    if (!(await step(`${id}${clip}`))) return false;
  }
  return true;
}

// The child does it: how many to the ten, how many are left, and the answer.
// `choose(answer, clip, max)` asks with three numbers and resolves once it is right.
async function tryTrick(stage, lesson, op, rng, choose) {
  const step = STEPS.math[lesson.at];
  const [a, b] = writtenSum(rng, step, op).parts;
  const base = lesson.cross;
  const bd = board(stage, base, op, a, b);
  bd.markOver();
  if (!(await choose({ answer: bd.over, clip: `${op === '+' ? 'need' : 'down'}${lesson.id}`, options: optionsFor(rng, bd.over, 9) }))) return false;
  bd.toBase();
  if (op === '+') bd.markRest();
  if (!(await choose({ answer: bd.rest, clip: op === '+' ? 'take' : 'moreDown', options: optionsFor(rng, bd.rest, 9) }))) return false;
  bd.restDone();
  if (!(await choose({ answer: bd.answer, clip: 'howMuch', options: optionsFor(rng, bd.answer, step.max) }))) return false;
  bd.fill();
  return true;
}

export const optionsFor = (rng, answer, max) => numbersAround(rng, answer, max);
const AFTER = 1300; // the right answer stays to be looked at
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Says the scenes one by one, each after its change on the board.
async function scenes(step, list) {
  for (const [clip, act, each] of list) {
    act?.();
    if (!(await step(clip, each))) return false;
  }
  return true;
}
const trick = (lesson) => ({
  async watch(stage, step, how) {
    for (const [i, op] of how.parts.entries()) {
      if (i && !(await step('minusNow'))) return false;
      if (!(await watchTrick(stage, lesson.id, op, step))) return false;
      await wait(AFTER);
    }
    return true;
  },
  async tries(stage, rng, choose, how) {
    for (const op of how.parts) if (!(await tryTrick(stage, lesson, op, rng, choose))) return false;
    return true;
  },
});

// ---- Friends of ten: how many more make ten ----
export function tenFrame(stage, n) {
  stage.replaceChildren();
  const frame = el('div', 'frame10');
  const cells = Array.from({ length: 10 }, () => frame.appendChild(el('span', 'cell')));
  const box = el('div', 'frames one'); // one frame alone: bigger
  box.dir = 'ltr';
  box.append(frame);
  stage.append(box);
  const put = (from, to, more) => cells.slice(from, to).forEach((c) => c.replaceChildren(el('span', more ? 'dot more' : 'dot')));
  put(0, n);
  return { cells, put, markEmpty: () => mark(cells.slice(n)), fill() { mark(cells, false); put(n, 10, true); } };
}
const friends = {
  async watch(stage, step) {
    let f = tenFrame(stage, 0);
    return scenes(step, [['friendsW1'], ['friendsW2', () => (f = tenFrame(stage, 3))], ['friendsW3', () => f.markEmpty()], ['friendsW4', () => f.fill()]]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    for (const n of shuffle(rng, [1, 2, 3, 4, 6, 7, 8, 9]).slice(0, rounds)) {
      const f = tenFrame(stage, n);
      f.markEmpty();
      if (!(await choose({ answer: 10 - n, clip: 'needten', options: optionsFor(rng, 10 - n, 9) }))) return false;
      f.fill();
      await wait(AFTER);
    }
    return true;
  },
};

// ---- At a glance: dice ----
const FACES = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
function die(stage, n) {
  stage.replaceChildren();
  const d = el('div', 'die');
  d.setAttribute('aria-label', 'קובייה');
  for (let i = 0; i < 9; i++) d.append(FACES[n].includes(i) ? el('i', '') : el('span', ''));
  stage.append(d);
  return d;
}
const glance = {
  async watch(stage, step) {
    return scenes(step, [['glanceW1', () => die(stage, 3)], ['glanceW2', () => die(stage, 4)], ['glanceW3', () => die(stage, 5)], ['glanceW4', () => stage.replaceChildren()]]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    for (const n of shuffle(rng, [2, 3, 4, 5, 6]).slice(0, rounds)) {
      const d = die(stage, n);
      await wait(1600);
      d.classList.add('covered'); // seen for a moment: not counted
      // A mistake shows the dice again for a moment.
      const again = () => { d.classList.remove('covered'); setTimeout(() => d.classList.add('covered'), 1600); };
      if (!(await choose({ answer: n, clip: 'glanceAsk', options: optionsFor(rng, n, 6), slip: again }))) return false;
      d.classList.remove('covered');
      await wait(AFTER);
    }
    return true;
  },
};

// ---- Tens and ones: bundles of ten sticks ----
export function sticks(stage, tens, ones, tied = true) {
  stage.replaceChildren();
  const row = el('div', 'sticks');
  row.dir = 'ltr';
  row.setAttribute('aria-label', `${tens} צרורות ו-${ones} מקלות`);
  const bundles = Array.from({ length: tens }, () => {
    const b = el('div', `bundle${tied ? ' tied' : ''}`);
    for (let i = 0; i < 10; i++) b.append(el('span', 'stick'));
    return row.appendChild(b);
  });
  const loose = Array.from({ length: ones }, () => row.appendChild(el('span', 'stick')));
  stage.append(row);
  return { row, bundles, loose };
}
function bigNumber(stage, n) {
  const b = el('div', 'bignum');
  b.dir = 'ltr';
  b.append(el('span', 'tens', String(Math.floor(n / 10))), el('span', 'ones', String(n % 10)));
  stage.append(b);
}
const tens = {
  async watch(stage, step) {
    return scenes(step, [
      ['tensW1', () => { const s = sticks(stage, 1, 0, false); setTimeout(() => s.bundles[0].classList.add('tied'), 2100); }],
      ['tensW2', () => sticks(stage, 2, 0)],
      ['tensW3', () => sticks(stage, 2, 3)],
      ['tensW4', () => { sticks(stage, 2, 3); bigNumber(stage, 23); }],
    ]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    for (const t of shuffle(rng, [1, 2, 3, 4, 5]).slice(0, rounds)) {
      const ones = 1 + Math.floor(rng() * 9);
      const n = t * 10 + ones;
      sticks(stage, t, ones);
      const near = shuffle(rng, [n + 10 <= 59 ? n + 10 : n - 10, ones < 9 ? n + 1 : n - 1, t > 1 ? n - 10 : n + 10].filter((v) => v !== n && v > 0));
      const options = [n, ...new Set(near)].slice(0, 3).sort((a, b) => a - b);
      if (!(await choose({ answer: n, clip: 'tensAsk', options }))) return false;
      bigNumber(stage, n);
      await wait(AFTER);
    }
    return true;
  },
};

// ---- Clapping: the parts of a word ----
const HANDS = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 80 L18 40 q-2-8 6-9 6 0 8 7 L40 58 L34 22 q-1-8 7-8 6 0 7 7 l6 34 l2-40 q1-8 8-7 7 1 6 8 l-2 40 l8-30 q2-7 9-5 6 2 4 9 l-12 46 q-6 18-26 18 q-16 0-21-12 z" fill="#ffd9b0" stroke="#3d3152" stroke-width="4" stroke-linejoin="round"/></svg>';
function clapBoard(stage, letter) {
  stage.replaceChildren();
  const box = el('div', 'clapBox');
  const pic = el('div', 'pic');
  pic.innerHTML = picture(letter);
  const claps = el('div', 'claps');
  box.append(pic);
  stage.append(box, claps);
  return { clap(n, gap = 520) { claps.replaceChildren(); for (let i = 0; i < n; i++) setTimeout(() => this.one(), i * gap); }, one: () => claps.append(Object.assign(el('span', 'clap'), { innerHTML: HANDS })) };
}
const clapsLook = (n) => `<span class="count">${n} ${HANDS}</span>`;
const clap = {
  async watch(stage, step) {
    let b = null;
    return scenes(step, [
      [['kamatz02', 'kamatz14', 'kamatz14'], () => (b = clapBoard(stage, 'ב')), () => b.one()], // ba, na, na: a clap with each
      ['clapW2'],
      [['join03a', 'join03b'], () => (b = clapBoard(stage, 'ג')), () => b.one()],
      ['clapW4'],
    ]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    // One word of each count, so the answer is never the same three times.
    const byCount = [1, 2, 3].map((c) => shuffle(rng, Object.keys(SYLLABLES).filter((l) => SYLLABLES[l] === c && !'בג'.includes(l)))[0]);
    for (const l of shuffle(rng, byCount).slice(0, rounds)) {
      const b = clapBoard(stage, l);
      if (!(await choose({ answer: SYLLABLES[l], clip: [`word${letterInfo(l).id}`, 'clapAsk'], options: [1, 2, 3], look: clapsLook }))) return false;
      b.clap(SYLLABLES[l]);
      await wait(AFTER);
    }
    return true;
  },
};

// ---- The first sound: sounds that can be held long ----
const LONG = [...'שזסלרחמנ'];
function letterBoard(stage, word, letter) {
  stage.replaceChildren();
  const box = el('div', 'clapBox');
  const pic = el('div', 'pic');
  pic.innerHTML = picture(word);
  box.append(pic);
  if (letter) box.append(el('span', 'vowel', letter));
  stage.append(box);
}
const sound = {
  async watch(stage, step) {
    return scenes(step, [['soundW1', () => letterBoard(stage, 'ש')], ['soundW2', () => letterBoard(stage, 'ש', 'ש')], ['soundW3', () => letterBoard(stage, 'מ')], ['soundW4', () => letterBoard(stage, 'מ', 'מ')]]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    for (const l of shuffle(rng, LONG.filter((x) => !'שמ'.includes(x))).slice(0, rounds)) {
      letterBoard(stage, l);
      const options = shuffle(rng, [l, ...shuffle(rng, LONG.filter((x) => x !== l)).slice(0, 2)]);
      if (!(await choose({ answer: l, clip: `first${letterInfo(l).id}`, options, letters: true }))) return false;
      letterBoard(stage, l, l);
      await wait(AFTER);
    }
    return true;
  },
};

// ---- The vowel kamatz ----
// The written line of a vowel question: the syllable heard is not written, or it gives the answer away.
const HEARD = 'מה שמעתם?';
// Ba, la, sha: one after another, each marked as it is said.
const alsoRow = (stage, id) => [['also', ...[...'בלש'].map((l) => `${id}${letterInfo(l).id}`)], () => vowelBoard(stage, [...'בלש'].map((l) => syllable(id, l)), true), (i) => stage.querySelectorAll('.vowel span').forEach((e, k) => e.classList.toggle('now', k === i - 1))];
function vowelBoard(stage, text, row) {
  stage.replaceChildren();
  const v = el('div', `vowel${row ? ' row3' : ''}`);
  for (const t of [].concat(text)) v.append(el('span', '', t));
  stage.append(v);
}
// Kamatz is the first vowel: its questions are only which letter was heard.
const kamatz = {
  async watch(stage, step) {
    return scenes(step, [['kamatzW1', () => vowelBoard(stage, 'מ')], ['kamatzW2', () => vowelBoard(stage, KAMATZ.מ)], ['kamatzW3'], alsoRow(stage, 'kamatz')]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    const all = Object.keys(KAMATZ);
    for (const l of shuffle(rng, all).slice(0, rounds)) {
      stage.replaceChildren();
      const options = shuffle(rng, [l, ...shuffle(rng, all.filter((x) => x !== l)).slice(0, 2)]);
      if (!(await choose({ answer: l, clip: [`kamatz${letterInfo(l).id}`, 'kamatzAsk'], options, look: (x) => KAMATZ[x], letters: true, shown: HEARD }))) return false;
      vowelBoard(stage, KAMATZ[l]);
      await wait(AFTER);
    }
    return true;
  },
};

// ---- The vowels after kamatz: the same show. The questions: which letter was heard, and,
// once there are vowels that sound different, which vowel was heard under the same letter.
// Patach sounds as kamatz: they are never asked apart.
const DIFFERENT = VOWEL_IDS.filter((v) => v !== 'patach');
const vowel = (id) => ({
  async watch(stage, step) {
    const s = (l) => syllable(id, l);
    return scenes(step, [[`${id}W1`, () => vowelBoard(stage, 'מ')], [`${id}W2`, () => vowelBoard(stage, s('מ'))], [`${id}W3`], alsoRow(stage, id)]);
  },
  async tries(stage, rng, choose, { rounds = 3 }) {
    const known = DIFFERENT.slice(0, DIFFERENT.indexOf(id) + 1);
    const letters = shuffle(rng, VOWEL_LETTERS);
    for (let round = 0; round < rounds; round++) {
      const l = letters[round];
      stage.replaceChildren();
      const clip = [`${id}${letterInfo(l).id}`, 'kamatzAsk'];
      let ok;
      if (round === 2 && known.length >= 2) {
        // The same letter, other vowels.
        const others = shuffle(rng, known.filter((v) => v !== id)).slice(0, 2);
        const options = shuffle(rng, [id, ...others]);
        ok = await choose({ answer: id, clip, options, look: (v) => syllable(v, l), letters: true, shown: HEARD });
      } else {
        const options = shuffle(rng, [l, ...shuffle(rng, VOWEL_LETTERS.filter((x) => x !== l)).slice(0, 2)]);
        ok = await choose({ answer: l, clip, options, look: (x) => syllable(id, x), letters: true, shown: HEARD });
      }
      if (!ok) return false;
      vowelBoard(stage, syllable(id, l));
      await wait(AFTER);
    }
    return true;
  },
});

// ---- Joining syllables into a word: two cards slide together, and the picture comes ----
export function joinBoard(stage, parts, { joined = false, pic, say } = {}) {
  stage.replaceChildren();
  const box = el('div', 'clapBox');
  const row = el('div', `syllables${joined ? ' together' : ''}`);
  for (const [i, p] of parts.entries()) {
    const card = el('button', 'syllable', p);
    card.type = 'button';
    if (say) card.addEventListener('click', () => say(i));
    row.append(card);
  }
  box.append(row);
  if (pic) {
    const p = el('div', 'pic');
    p.innerHTML = picture(pic);
    box.append(p);
  }
  stage.append(box);
}
const join = {
  async watch(stage, step) {
    // Each card is marked as it is said; with the whole word they slide together.
    const part = (l, i) => {
      if (i === 2) return joinBoard(stage, JOINED[l], { joined: true, pic: l });
      stage.querySelectorAll('.syllable').forEach((c, k) => c.classList.toggle('now', k === i));
    };
    return scenes(step, [
      ['join03a', () => joinBoard(stage, JOINED.ג.slice(0, 1))],
      ['join03b', () => joinBoard(stage, JOINED.ג)],
      [['join03a', 'join03b', 'word03'], null, (i) => part('ג', i)],
      [['also', 'join10a', 'join10b', 'word10'], () => joinBoard(stage, JOINED.י), (i) => part('י', i - 1)],
    ]);
  },
  async tries(stage, rng, choose, { rounds = 3, say }) {
    const words = Object.keys(JOINED).filter((l) => !'גי'.includes(l));
    for (const l of shuffle(rng, words).slice(0, rounds)) {
      const id = letterInfo(l).id;
      joinBoard(stage, JOINED[l], { say: (i) => say?.(`join${id}${'ab'[i]}`) });
      const options = shuffle(rng, [l, ...shuffle(rng, words.filter((x) => x !== l)).slice(0, 2)]);
      if (!(await choose({ answer: l, clip: 'joinAsk', options, look: (x) => picture(x), letters: true, pictures: true }))) return false;
      joinBoard(stage, JOINED[l], { joined: true, pic: l });
      await say?.(`word${id}`);
      await wait(AFTER);
    }
    return true;
  },
};

// ---- English by ear: each word with its picture, heard twice; then all in a row.
// Numbers are counted, so each is heard once on the way and once more in the row. ----
const wordBoard = (stage, ids) => {
  stage.replaceChildren();
  const box = el('div', `words${ids.length > 1 ? ' all' : ''}${ids.length > 4 ? ' many' : ''}`);
  if (NUMBERS.includes(ids[0])) box.dir = 'ltr'; // numbers run from left to right, as in maths
  for (const id of ids) box.append(Object.assign(el('div', 'pic'), { innerHTML: wordPicture(id) }));
  stage.append(box);
};
const markPic = (stage) => (i) => stage.querySelectorAll('.words .pic').forEach((p, k) => p.classList.toggle('now', k === i));
const heard = (words, beside) => ({
  clips: [...words.map(clipOf), 'enOnceMore', 'kamatzAsk'],
  async watch(stage, step) {
    return scenes(step, [
      ...words.map((w) => [NUMBERS.includes(w) ? clipOf(w) : [clipOf(w), clipOf(w)], () => wordBoard(stage, [w])]),
      ['enOnceMore', () => wordBoard(stage, words)],
      [words.map(clipOf), null, markPic(stage)],
    ]);
  },
  async tries(stage, rng, choose, { rounds = 3, say }) {
    for (const w of shuffle(rng, words).slice(0, rounds)) {
      stage.replaceChildren();
      const options = shuffle(rng, [w, ...beside(rng, w)]);
      if (!(await choose({ answer: w, clip: [clipOf(w), 'kamatzAsk', clipOf(w)], options, look: wordPicture, letters: true, pictures: true, shown: HEARD }))) return false;
      wordBoard(stage, [w]);
      await say?.(clipOf(w));
      await wait(AFTER);
    }
    return true;
  },
});
const topic = (id) => heard(TOPICS[id], (rng, w) => shuffle(rng, TOPICS[id].filter((o) => o !== w)).slice(0, 2));

export const PLAYS = {
  ...Object.fromEntries(Object.keys(TOPICS).map((t) => [`en${t}`, topic(t)])),
  enTwo: heard(['red:cat', 'blue:cat', 'blue:fish', 'yellow:bird'], (rng, w) => besideCouple(rng, w, 2)),
  glance, friends, ten: trick({ id: 'ten', cross: 10, at: STEPS.math.findLastIndex((s) => s.cross === 10) }), twenty: trick({ id: 'twenty', cross: 20, at: STEPS.math.findLastIndex((s) => s.cross === 20) }), tens, clap, sound, kamatz,
  ...Object.fromEntries(VOWEL_IDS.filter((v) => v !== 'kamatz').map((v) => [v, vowel(v)])),
  join,
};
