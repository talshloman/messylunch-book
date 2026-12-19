// Lessons: a short show in pictures and voice, then the child does each step once.
// The technique: on the way through a ten (or the twenty), stop at it first.
// 8 + 5: two more make 10, three are left, 10 + 3 = 13. 13 - 5: three down to 10, two more, 8.
import { LESSON_EXAMPLES } from './narration.js';
import { STEPS, numbersAround, writtenSum } from './questions.js';

export const LESSONS = [
  { id: 'ten', title: 'עוברים את העשר', cross: 10 },
  { id: 'twenty', title: 'עוברים את העשרים', cross: 20 },
].map((l) => ({ ...l, at: STEPS.math.findIndex((s) => s.cross === l.cross) }));

// After a good page: the first lesson the child has reached and not seen to the end.
export const lessonToOffer = (step, seen) => LESSONS.find((l) => step >= l.at && !seen[l.id]);
// The lesson of the step being played, to see again.
export const lessonOf = (step) => LESSONS.find((l) => STEPS.math[step]?.cross === l.cross);

const still = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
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
      if (op === '+') waiting().slice(0, over).forEach((d, i) => move(d, cells[a + i]));
      else dotsIn(base, a).reverse().forEach((d) => { d.classList.add('gone'); move(d, tray); });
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
export async function watch(stage, id, op, step) {
  const { base, plus, minus } = LESSON_EXAMPLES[id];
  const b = board(stage, base, op, ...(op === '+' ? plus : minus));
  const scenes = op === '+'
    ? [['P1'], ['P2', b.markOver], ['P3', b.toBase], ['P4', b.markRest], ['P5', () => { b.restDone(); b.fill(); }]]
    : [['M1'], ['M2', b.toBase], ['M3', b.markRest], ['M4', () => { b.restDone(); b.fill(); }]];
  for (const [clip, act] of scenes) {
    act?.();
    if (!(await step(`${id}${clip}`))) return false;
  }
  return true;
}

// The child does it: how many to the ten, how many are left, and the answer.
// `choose(answer, clip, max)` asks with three numbers and resolves once it is right.
export async function tryIt(stage, lesson, op, rng, choose) {
  const step = STEPS.math[lesson.at];
  const [a, b] = writtenSum(rng, step, op).parts;
  const base = lesson.cross;
  const bd = board(stage, base, op, a, b);
  bd.markOver();
  if (!(await choose(bd.over, `${op === '+' ? 'need' : 'down'}${lesson.id}`, 9))) return false;
  bd.toBase();
  if (op === '+') bd.markRest();
  if (!(await choose(bd.rest, op === '+' ? 'take' : 'moreDown', 9))) return false;
  bd.restDone();
  if (!(await choose(bd.answer, 'howMuch', step.max))) return false;
  bd.fill();
  return true;
}

export const optionsFor = (rng, answer, max) => numbersAround(rng, answer, max);
