// What was hard comes back: on the next page, then on later days, each time after a longer
// wait. No screen here. The research behind it, and what it does not prove: docs/lessons-plan.md.

// Days to wait before each return. After the last one it is known, and forgotten here.
export const GAPS = [0, 1, 3, 7];
const MOST = 12; // of one room; the oldest gives way
export const PER_PAGE = 2; // most of a page stays new or known, so the child still succeeds

// The day by the clock of the device, as a whole number.
export const today = (now = new Date()) => Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);

const same = (a, b) => a.step === b.step && String(a.target) === String(b.target);
// A clock that was set back does not hold anything forever.
export const isDue = ({ box, day }, now) => now < day || now - day >= GAPS[box];

// What may come back now: nothing above the child's step, what was missed last first.
export const due = (list, step, now) => list.filter((e) => e.step <= step && isDue(e, now)).sort((a, b) => a.box - b.box);

// After an answer. `clean`: right with no mistake.
export function note(list, { step, target }, clean, now) {
  const old = list.find((e) => same(e, { step, target }));
  const rest = list.filter((e) => e !== old);
  if (!clean) return [...rest, { step, target, box: 0, day: now }].slice(-MOST);
  if (!old || !isDue(old, now)) return list;
  return old.box + 1 < GAPS.length ? [...rest, { step, target, box: old.box + 1, day: now }] : rest;
}

// The last lesson seen in a room asks one question, on the same later days.
export const lessonSeen = (id, now) => ({ id, box: 1, day: now });
export const lessonAsked = (last, clean, now) => (!clean ? { ...last, box: 1, day: now } : last.box + 1 < GAPS.length ? { ...last, box: last.box + 1, day: now } : null);
