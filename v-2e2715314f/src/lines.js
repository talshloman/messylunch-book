// Drawing a line between two columns: by dragging, by tapping one side and then
// the other, or with the keyboard.
const SVG = 'http://www.w3.org/2000/svg';
const COLORS = ['#e8564f', '#3f9be0', '#4fa95a'];

// items: buttons with data-side and data-value. onTouch(item), onPair(itemA, itemB) -> is it right?
export function lines(board, { onTouch, onPair }) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('class', 'lines');
  svg.setAttribute('aria-hidden', 'true');
  board.append(svg);
  const items = [...board.querySelectorAll('[data-side]')];
  const pairs = []; // [line, a, b]
  let held = null; // { item, line, id, moved }
  let chosen = null;

  const free = (item) => item && !item.disabled;
  function anchor(item) {
    const r = item.getBoundingClientRect();
    const b = board.getBoundingClientRect();
    const facingLeft = r.left + r.width / 2 > b.left + b.width / 2;
    return [(facingLeft ? r.left : r.right) - b.left, r.top + r.height / 2 - b.top];
  }
  function draw(line, [x1, y1], [x2, y2]) {
    for (const [k, v] of Object.entries({ x1, y1, x2, y2 })) line.setAttribute(k, v);
  }
  function newLine(color) {
    const line = document.createElementNS(SVG, 'line');
    line.setAttribute('stroke', color);
    svg.append(line);
    return line;
  }
  function choose(item) {
    chosen?.classList.remove('chosen');
    chosen?.setAttribute('aria-pressed', 'false');
    chosen = item;
    chosen?.classList.add('chosen');
    chosen?.setAttribute('aria-pressed', 'true');
  }
  function connect(a, b) {
    choose(null);
    const line = newLine(COLORS[pairs.length % COLORS.length]);
    draw(line, anchor(a), anchor(b));
    if (onPair(a, b)) {
      pairs.push([line, a, b]);
      for (const i of [a, b]) {
        i.disabled = true;
        i.classList.add('joined');
      }
    } else {
      line.setAttribute('class', 'fading');
      setTimeout(() => line.remove(), 600);
    }
  }
  function press(item) {
    if (chosen && chosen !== item && chosen.dataset.side !== item.dataset.side) return connect(chosen, item);
    choose(chosen === item ? null : item);
    if (chosen) onTouch(item);
  }
  // The item under the finger, or the nearest one on the other side within a finger's width.
  function under(x, y, side) {
    let best = null;
    let near = 34;
    for (const i of items) {
      if (!free(i) || i.dataset.side === side) continue;
      const r = i.getBoundingClientRect();
      const far = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
      if (far < near) [best, near] = [i, far];
    }
    return best;
  }

  board.addEventListener('pointerdown', (e) => {
    const item = e.target.closest?.('[data-side]');
    if (held || !free(item) || e.button > 0) return; // one finger draws; a resting palm is ignored
    held = { item, id: e.pointerId, moved: false, from: [e.clientX, e.clientY], line: null };
    board.setPointerCapture(e.pointerId);
  });
  board.addEventListener('pointermove', (e) => {
    if (held?.id !== e.pointerId) return;
    if (!held.moved) {
      if (Math.hypot(e.clientX - held.from[0], e.clientY - held.from[1]) < 12) return;
      held.moved = true;
      held.line = newLine('#8a7fa0');
      choose(null);
      held.item.classList.add('chosen');
      onTouch(held.item);
    }
    const b = board.getBoundingClientRect();
    draw(held.line, anchor(held.item), [e.clientX - b.left, e.clientY - b.top]);
  });
  function drop(e, cancelled) {
    if (held?.id !== e.pointerId) return;
    const { item, moved, line } = held;
    held = null;
    line?.remove();
    if (moved) item.classList.remove('chosen');
    if (cancelled) return;
    if (!moved) return press(item);
    const other = under(e.clientX, e.clientY, item.dataset.side);
    if (other) connect(item, other); // in the air: the line disappears, and it is not a mistake
  }
  board.addEventListener('pointerup', (e) => drop(e, false));
  board.addEventListener('pointercancel', (e) => drop(e, true));
  // Keyboard and screen readers send a click without a pointer.
  board.addEventListener('click', (e) => {
    const item = e.target.closest?.('[data-side]');
    if (e.detail === 0 && free(item)) press(item);
  });

  const again = new ResizeObserver(() => pairs.forEach(([line, a, b]) => draw(line, anchor(a), anchor(b))));
  again.observe(board);
}
