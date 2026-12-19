// What the device remembers: steps, stickers and settings. No name, no age, nothing is sent.
import { ALL_LETTERS, PAGES, STEPS } from './questions.js';
import { LESSON_EXAMPLES } from './narration.js';

const LESSON_IDS = Object.keys(LESSON_EXAMPLES);

const KEY = 'kids-book:v1';
export const fresh = () => ({
  ...Object.fromEntries(Object.keys(STEPS).map((subject) => [subject, { step: 0, good: 0, bad: 0 }])),
  stickers: [],
  lessons: {}, // lesson id: true, once seen to the end
  toured: false, // the first visit showed every subject
  voice: 1,
  music: 0.5,
});

// A good page goes one step up at once, two hard pages in a row go quietly one step down.
// `firstTry`: how many questions of the page were right without a mistake, of `size`.
export function afterPage({ step, good, bad }, firstTry, top, size = PAGES.math) {
  good = firstTry >= size - 1 ? good + 1 : 0;
  bad = firstTry <= size - 3 ? bad + 1 : 0;
  if (good === 1) return { step: Math.min(step + 1, top), good: 0, bad: 0 };
  if (bad === 2) return { step: Math.max(step - 1, 0), good: 0, bad: 0 };
  return { step, good, bad };
}

// A sticker that is not in the book yet. With a full book, another round begins.
export function nextSticker(stickers, rng = Math.random) {
  const times = (l) => stickers.filter((s) => s === l).length;
  const least = Math.min(...ALL_LETTERS.map(times));
  const open = ALL_LETTERS.filter((l) => times(l) === least);
  return open[Math.floor(rng() * open.length)];
}

// Trusts nothing that comes from storage: a broken value becomes the starting value.
export function clean(saved) {
  const base = fresh();
  if (!saved || typeof saved !== 'object') return base;
  const whole = (n, max) => (Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
  for (const subject of Object.keys(STEPS)) {
    const s = saved[subject] ?? {};
    base[subject] = { step: whole(s.step, STEPS[subject].length - 1), good: whole(s.good, 1), bad: whole(s.bad, 1) };
  }
  if (Array.isArray(saved.stickers)) base.stickers = saved.stickers.filter((s) => ALL_LETTERS.includes(s)).slice(0, 2200);
  if (saved.lessons && typeof saved.lessons === 'object') for (const id of LESSON_IDS) if (saved.lessons[id] === true) base.lessons[id] = true;
  if (saved.toured === true) base.toured = true;
  for (const k of ['voice', 'music']) if (typeof saved[k] === 'number' && saved[k] >= 0 && saved[k] <= 1) base[k] = saved[k];
  return base;
}

export function load() {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return fresh();
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage is blocked: the game works, and forgets when it closes */
  }
}
