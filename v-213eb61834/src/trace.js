// Tracing a shape with a finger. The way is wide; the finger starts at the green dot and
// follows it. Lifting the finger keeps what was drawn, and a finger off the way undoes
// nothing. A finger on a screen does not teach writing: it shows where to start and which
// way to go. The pencil on paper comes after (the page ends with that).
import { advance, along, away } from './shapes.js';

const SVG = 'http://www.w3.org/2000/svg';
const node = (tag, attrs) => {
  const e = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};
const pathOf = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

// `game`: { right(q, mistakes), say(...ids), chime() }
export function askTrace(q, stage, game) {
  const box = document.createElement('div');
  box.className = 'tracebox';
  const svg = node('svg', { viewBox: '0 0 100 100', tabindex: '0', role: 'application', 'aria-label': 'ציור: האצבע הולכת על הדרך מהנקודה הירוקה. במקלדת, רווח מצייר' });
  box.append(svg);
  stage.append(box);
  const strokes = q.strokes.map((s) => along(s));
  stage.dataset.strokes = JSON.stringify(strokes.map((s) => s.filter((_, i) => i % 2 === 0 || i === s.length - 1))); // for the tests: a way through
  for (const s of strokes) {
    svg.append(node('path', { class: 'road', d: pathOf(s), 'stroke-width': q.tol * 2 }));
    svg.append(node('path', { class: 'guide', d: pathOf(s) }));
  }
  const drawn = node('g', {});
  const ink = node('path', { class: 'ink', d: '' });
  const dot = node('circle', { class: 'startDot', r: 5 });
  const arrow = node('path', { class: 'arrow', d: '' });
  svg.append(drawn, ink, arrow, dot);

  let now = 0; // the stroke being drawn
  let at = 0; // points of it passed
  let slips = 0;
  let off = false;
  let over = false;
  function show() {
    const s = strokes[now];
    ink.setAttribute('d', at ? pathOf(s.slice(0, at)) : '');
    const [x, y] = s[Math.max(0, at - 1)];
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', y);
    // A small arrow ahead of the dot: which way to go.
    const [nx, ny] = s[Math.min(s.length - 1, Math.max(at, 1) + 1)];
    const a = Math.atan2(ny - y, nx - x);
    const tip = [x + 11 * Math.cos(a), y + 11 * Math.sin(a)];
    const side = (d) => [x + 6 * Math.cos(a) + 3.5 * Math.cos(a + d), y + 6 * Math.sin(a) + 3.5 * Math.sin(a + d)];
    arrow.setAttribute('d', at >= s.length ? '' : `M${tip.join(' ')}L${side(Math.PI / 2).join(' ')}L${side(-Math.PI / 2).join(' ')}Z`);
  }
  function move(p) {
    if (over) return;
    const s = strokes[now];
    const next = advance(s, at, p, q.tol);
    if (next === at) {
      if (at && away(s, p, q.tol) && !off) { off = true; slips++; }
      return;
    }
    off = false;
    at = next;
    if (at < s.length) return show();
    drawn.append(node('path', { class: 'drawn', d: pathOf(s) }));
    now++;
    at = 0;
    if (now < strokes.length) {
      game.chime();
      game.say('nextLine');
      return show();
    }
    over = true;
    ink.setAttribute('d', '');
    dot.remove();
    arrow.remove();
    stage.dataset.done = 'yes';
    game.right(q, slips > 2 ? 1 : 0); // a few slips are part of drawing
  }
  const point = (e) => {
    const r = svg.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
  };
  let finger = null;
  svg.addEventListener('pointerdown', (e) => {
    if (finger !== null || e.button > 0) return;
    finger = e.pointerId;
    svg.setPointerCapture(e.pointerId);
    move(point(e));
  });
  svg.addEventListener('pointermove', (e) => {
    if (e.pointerId !== finger) return;
    // Every point the finger passed, also between two events of a quick finger.
    for (const c of e.getCoalescedEvents?.() ?? [e]) move(point(c));
  });
  for (const end of ['pointerup', 'pointercancel']) svg.addEventListener(end, (e) => e.pointerId === finger && (finger = null));
  // The keyboard draws a step at a time.
  svg.addEventListener('keydown', (e) => {
    if (e.key !== ' ' && e.key !== 'Enter') return;
    e.preventDefault();
    if (!over) move(strokes[now][at]);
  });
  show();
}
