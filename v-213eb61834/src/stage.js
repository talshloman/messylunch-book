// What every lesson draws and moves with.
export const still = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('still');
export const el = (tag, className, text) => {
  const e = document.createElement(tag);
  e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
};

// A dot flies from where it is to its new place.
export function move(dot, to) {
  const from = dot.getBoundingClientRect();
  to.append(dot);
  if (still() || !dot.animate) return;
  const now = dot.getBoundingClientRect();
  dot.animate([{ transform: `translate(${from.left - now.left}px, ${from.top - now.top}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.3,.7,.3,1)' });
}
export const mark = (els, on = true) => els.forEach((e) => e.classList.toggle('wanted', on));

export const AFTER = 1300; // the right answer stays to be looked at
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Says the scenes one by one, each after its change on the board.
export async function scenes(step, list) {
  for (const [clip, act, each] of list) {
    act?.();
    if (!(await step(clip, each))) return false;
  }
  return true;
}

// Sticks: bundles of ten, and loose ones.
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
