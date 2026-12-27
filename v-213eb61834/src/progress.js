// What the device remembers: steps, stickers and settings. No name, no age, nothing is sent.
import { ALL_LETTERS, PAGES, STEPS, canAsk } from './questions.js';
import { ALL_ROOMS, PLACES, stepsOf, subjectOf } from './places.js';
import { LESSONS, LESSON_IDS } from './lessons-list.js';
import { GAPS } from './review.js';

const KEY = 'kids-book:v1';
// Where a step is learned and not only played: how many good pages in a row it takes to go up.
export const NEED = { math: 2, letters: 2, vowels: 2, english: 2, times: 2 };
// The number of a step is saved, so steps added in the middle move the ones after them.
// v 1 (no number in the save) to v 2: where each old step is now.
const VERSION = 2;
const MOVED = {
  math: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15, 18, 20, 21, 22, 23, 25, 26, 27, 28],
  letters: Array.from({ length: 24 }, (_, i) => (i < 14 ? i : i + 1)),
  vowels: [], // the room played other steps: it begins again
};
const start = (place, room) => ({ step: stepsOf(place, room)[0], good: 0, bad: 0 });
export const fresh = () => ({
  v: VERSION,
  world: null, // 'gan' or 'school': chosen by a grown-up on the first visit
  places: Object.fromEntries(Object.entries(PLACES).map(([place, { rooms }]) => [place, Object.fromEntries(rooms.map((room) => [room, start(place, room)]))])),
  stickers: [],
  lessons: {}, // lesson id: true, once seen to the end
  review: {}, // 'school.math': what was hard there and comes back (review.js)
  lately: {}, // 'school.math': the last lesson tried there, to ask about on a later day
  toured: false, // the first visit named every building
  voice: 1,
  music: 0.5,
  taskMusic: false, // music also on the pages of questions; off, so the page is quiet
  still: false, // less motion, also where the device does not ask for it
});

// A good page has one mistake at most. Where `need` is 1 it goes one step up at once. Where it
// is 2: two good pages in a row, with one mistake at most in both together (9 of 10).
// Two hard pages in a row go quietly one step down.
// `good`: 0, or what the last good page was: 1 with a mistake, 2 with none.
// `firstTry`: how many questions of the page were right without a mistake, of `size`.
// The step stays between `bottom` and `top`: the room's own steps.
export function afterPage({ step, good, bad }, firstTry, top, size = PAGES.math, bottom = 0, need = 1) {
  const before = good;
  good = firstTry >= size ? 2 : firstTry === size - 1 ? 1 : 0;
  bad = firstTry <= size - 3 ? bad + 1 : 0;
  if (good && (need === 1 || before + good >= 3)) return { step: Math.min(step + 1, top), good: 0, bad: 0 };
  if (bad === 2) return { step: Math.max(step - 1, bottom), good: 0, bad: 0 };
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
// An older save had one step for each subject: it goes to the room of its level.
export function clean(saved) {
  const base = fresh();
  if (!saved || typeof saved !== 'object') return base;
  const whole = (n, max) => (Number.isInteger(n) && n >= 0 && n <= max ? n : 0);
  const now = (subject, step) => (saved.v === VERSION || !MOVED[subject] ? step : MOVED[subject][step]);
  if (saved.world === 'gan' || saved.world === 'school') base.world = saved.world;
  for (const [place, room] of ALL_ROOMS) {
    const [first, last] = stepsOf(place, room);
    const subject = subjectOf(place, room);
    const moved = (e) => (e && typeof e === 'object' ? { ...e, step: now(subject, e.step) } : e);
    const own = moved(saved.places?.[place]?.[room]);
    const old = moved(saved[room] ?? (room === 'words' ? saved.letters : undefined)); // the save before the town
    if (own && typeof own === 'object') {
      if (!Number.isInteger(own.step) || own.step < first || own.step > last) continue; // from the start of the room
      base.places[place][room] = { step: own.step, good: whole(own.good, 2), bad: whole(own.bad, 1) };
    } else if (old && Number.isInteger(old.step) && old.step >= first && old.step <= last && old.step < STEPS[subject].length) {
      base.places[place][room] = { step: old.step, good: whole(old.good, 1), bad: whole(old.bad, 1) };
    }
  }
  const oldMath = STEPS.math[now('math', saved.math?.step)];
  if (!base.world && Number.isInteger(saved.math?.step) && oldMath) base.world = oldMath.level >= PLACES.school.levels[0] ? 'school' : 'gan';
  if (Array.isArray(saved.stickers)) base.stickers = saved.stickers.filter((s) => ALL_LETTERS.includes(s)).slice(0, 2200);
  if (saved.lessons && typeof saved.lessons === 'object') for (const id of LESSON_IDS) if (saved.lessons[id] === true) base.lessons[id] = true;
  for (const [place, room] of ALL_ROOMS) {
    const subject = subjectOf(place, room);
    const key = `${place}.${room}`;
    if (!NEED[subject]) continue;
    const [first, last] = stepsOf(place, room);
    const inBox = (e) => Number.isInteger(e?.box) && e.box >= 0 && e.box < GAPS.length && Number.isInteger(e.day) && e.day >= 0;
    const list = saved.review?.[key];
    const good = Array.isArray(list) ? list.map((e) => (e && typeof e === 'object' ? { ...e, step: now(subject, e.step) } : null)).filter((e) => inBox(e) && e.step >= first && e.step <= last && canAsk(subject, e.step, e.target)).slice(-12) : [];
    if (good.length) base.review[key] = good.map(({ step, target, box, day }) => ({ step, target, box, day }));
    const late = saved.lately?.[key];
    if (inBox(late) && LESSONS.some((l) => l.id === late.id && l.room === room && l.places.includes(place))) base.lately[key] = { id: late.id, box: late.box, day: late.day };
  }
  if (saved.toured === true) base.toured = true;
  for (const k of ['voice', 'music']) if (typeof saved[k] === 'number' && saved[k] >= 0 && saved[k] <= 1) base[k] = saved[k];
  for (const k of ['taskMusic', 'still']) if (typeof saved[k] === 'boolean') base[k] = saved[k];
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
