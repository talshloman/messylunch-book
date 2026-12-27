// Sharp eyes: a picture hidden among the outlines of others, and an order to remember.
// Shadows and the odd one out are choices, in main.js.
import { letterInfo } from './narration.js';
import { art, picture } from './pictures.js';

const SVG = 'http://www.w3.org/2000/svg';
const el = (tag, className, html = '') => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  e.innerHTML = html;
  return e;
};
const button = (className, html, label) => {
  const b = el('button', className, html);
  b.type = 'button';
  if (label) b.setAttribute('aria-label', label);
  return b;
};
const shake = (b) => {
  b.classList.remove('wrong');
  void b.offsetWidth;
  b.classList.add('wrong');
};

// ---- Hidden: outlines on top of each other; the finger picks the nearest middle ----
export function askHidden(q, stage, game) {
  const box = el('div', 'scenebox');
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'ציור של כמה תמונות זו על זו');
  const groups = q.scene.map(({ letter, x, y, size, tilt }) => {
    const g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', 'outline');
    g.setAttribute('transform', `translate(${x - size / 2} ${y - size / 2}) rotate(${tilt} ${size / 2} ${size / 2}) scale(${size / 100})`);
    g.innerHTML = art(letter);
    g.dataset.value = letter;
    svg.append(g);
    return g;
  });
  // Spots to reach by keyboard or a screen reader: one at each middle.
  const spots = q.scene.map(({ letter, x, y }) => {
    const c = document.createElementNS(SVG, 'circle');
    for (const [k, v] of Object.entries({ cx: x, cy: y, r: 7, class: 'spot', tabindex: 0, role: 'button', 'aria-label': letterInfo(letter).word })) c.setAttribute(k, v);
    c.dataset.value = letter;
    svg.append(c);
    return c;
  });
  box.append(svg);
  stage.append(box);
  let mistakes = 0;
  let over = false;
  function pick(letter) {
    if (over) return;
    const g = groups.find((x) => x.dataset.value === letter);
    if (letter === q.answer) {
      over = true;
      g.classList.add('found');
      return game.right(q, mistakes);
    }
    mistakes++;
    // The one tapped is named, so the child sees what it was.
    game.say(`word${letterInfo(letter).id}`, mistakes === 1 ? 'almost' : 'hint');
    if (mistakes > 1) groups.find((x) => x.dataset.value === q.answer).classList.add('hint');
  }
  svg.addEventListener('click', (e) => {
    const spot = e.target.closest?.('.spot');
    if (spot) return pick(spot.dataset.value);
    const r = svg.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100, y = ((e.clientY - r.top) / r.height) * 100;
    let best = null, far = 30;
    for (const s of q.scene) {
      const d = Math.hypot(s.x - x, s.y - y);
      if (d < far) [best, far] = [s.letter, d];
    }
    if (best) pick(best);
  });
  for (const s of spots) s.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), pick(s.dataset.value)));
}

// ---- Memory: look at an order, then tap the pictures in that order ----
export function askMemory(q, stage, game, alive) {
  const top = el('div', 'show');
  const cards = el('div', 'cards');
  const shown = q.seq.map((l) => cards.appendChild(el('div', 'card', picture(l))));
  top.append(cards);
  const row = el('div', 'tiles');
  stage.append(top, row);
  stage.dataset.phase = 'look';
  let next = 0;
  let mistakes = 0;
  const look = 1600 + 900 * q.seq.length;
  setTimeout(() => {
    if (!alive()) return;
    shown.forEach((c) => { c.classList.add('covered'); c.innerHTML = '?'; });
    const tiles = q.tiles.map((l) => {
      const b = button('option tile', picture(l), letterInfo(l).word);
      b.dataset.value = l;
      b.addEventListener('click', () => {
        if (next === q.seq.length || b.disabled) return;
        if (l !== q.seq[next]) {
          mistakes++;
          shake(b);
          game.say(mistakes === 1 ? 'almost' : 'hint');
          if (mistakes > 1) tiles.find((o) => !o.disabled && o.dataset.value === q.seq[next])?.classList.add('hint');
          return;
        }
        for (const o of tiles) o.classList.remove('hint');
        shown[next].classList.remove('covered');
        shown[next].innerHTML = picture(l);
        b.disabled = true;
        b.classList.add('gone');
        next++;
        if (next === q.seq.length) game.right(q, mistakes);
        else game.chime();
      });
      return b;
    });
    row.append(...tiles);
    stage.dataset.phase = 'pick';
    game.say('memoryPick');
  }, look);
}
