// The boards that are not a choice or two columns: building a word, a maze, a puzzle, pairs.
// Each gets its question, the stage, and `game`: { right(q, mistakes), say(...ids), chime() }.
import { letterInfo } from './narration.js';
import { canStep } from './maze.js';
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
  void b.offsetWidth; // starts the small shake again
  b.classList.add('wrong');
};

// ---- Build a word: tap its letters in order ----
export function askBuild(q, stage, game) {
  const { id, letter } = letterInfo(q.answer[0]);
  const top = el('div', 'show');
  const asked = button('asked', picture(letter), q.answer);
  asked.addEventListener('click', () => game.say(`word${id}`));
  const slots = el('div', 'slots');
  const boxes = [...q.answer].map(() => slots.appendChild(el('span', 'slot')));
  top.append(asked, slots);
  const row = el('div', 'tiles');
  let next = 0;
  let mistakes = 0;
  const tiles = q.tiles.map((t) => {
    const b = button('option tile', t);
    b.dataset.value = t;
    b.addEventListener('click', () => {
      if (next === q.answer.length || b.disabled) return;
      if (t !== q.answer[next]) {
        mistakes++;
        shake(b);
        game.say(mistakes === 1 ? 'almost' : 'hint');
        if (mistakes > 1) tiles.find((o) => !o.disabled && o.dataset.value === q.answer[next])?.classList.add('hint');
        return;
      }
      for (const o of tiles) o.classList.remove('hint');
      boxes[next].textContent = t;
      boxes[next].classList.add('filled');
      b.disabled = true;
      b.classList.add('gone');
      next++;
      if (next === q.answer.length) game.right(q, mistakes);
      else game.chime();
    });
    return b;
  });
  row.append(...tiles);
  stage.append(top, row);
}

// ---- A maze: the friend walks where the finger goes, and walls stop it ----
const STEP = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
export function askMaze(q, stage, game) {
  const m = q.maze;
  const { cols, rows } = m;
  const box = el('div', 'mazebox');
  box.style.setProperty('--ratio', cols / rows);
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', `-0.1 -0.1 ${cols + 0.2} ${rows + 0.2}`);
  svg.setAttribute('tabindex', '0');
  svg.setAttribute('role', 'application');
  svg.setAttribute('aria-label', 'מבוך: החצים במקלדת מזיזים את החבר');
  // Walls: the closed sides of every cell, drawn once.
  let walls = '';
  for (let c = 0; c < cols * rows; c++) {
    const x = c % cols, y = Math.floor(c / cols), o = m.open[c];
    if (!(o & 1)) walls += `M${x} ${y}h1`;
    if (!(o & 8)) walls += `M${x} ${y}v1`;
    if (y === rows - 1 && !(o & 4)) walls += `M${x} ${y + 1}h1`;
    if (x === cols - 1 && !(o & 2)) walls += `M${x + 1} ${y}v1`;
  }
  const place = (cell, scale = 0.9) => {
    const pad = (1 - scale) / 2;
    return `translate(${(cell % cols) + pad} ${Math.floor(cell / cols) + pad}) scale(${scale / 100})`;
  };
  svg.innerHTML = `<rect class="floor" x="0" y="0" width="${cols}" height="${rows}"/>`
    + `<polyline class="trail" points=""/>`
    + `<path class="walls" d="${walls}"/>`
    + `<g class="food" transform="${place(m.goal)}">${art(q.to)}</g>`
    + `<g class="friend" transform="${place(m.start)}">${art(q.who)}</g>`;
  box.append(svg);
  stage.append(box);
  // For the tests: the way through, as arrow keys.
  stage.dataset.path = m.path.slice(1).map((c, i) => {
    const d = c - m.path[i];
    return d === 1 ? 'ArrowRight' : d === -1 ? 'ArrowLeft' : d > 0 ? 'ArrowDown' : 'ArrowUp';
  }).join(' ');

  const trail = [m.start];
  const friend = svg.querySelector('.friend');
  const line = svg.querySelector('.trail');
  let over = false;
  const draw = () => {
    friend.setAttribute('transform', place(trail.at(-1)));
    line.setAttribute('points', trail.map((c) => `${(c % cols) + 0.5},${Math.floor(c / cols) + 0.5}`).join(' '));
  };
  // One cell on: forward, or back along the trail.
  function stepTo(cell) {
    const here = trail.at(-1);
    if (over || cell === here || !canStep(m, here, cell)) return false;
    if (cell === trail.at(-2)) trail.pop();
    else trail.push(cell);
    draw();
    if (cell === m.goal) {
      over = true;
      svg.classList.add('found');
      game.right(q, 0);
    }
    return true;
  }
  // A quick finger may be a few cells ahead: walk towards it, one open cell at a time.
  function follow(e) {
    const r = svg.getBoundingClientRect();
    const fx = ((e.clientX - r.left) / r.width) * (cols + 0.2) - 0.1;
    const fy = ((e.clientY - r.top) / r.height) * (rows + 0.2) - 0.1;
    for (let i = 0; i < 4; i++) {
      const here = trail.at(-1);
      const dx = fx - ((here % cols) + 0.5), dy = fy - (Math.floor(here / cols) + 0.5);
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      const ways = Math.abs(dx) > Math.abs(dy) ? [[Math.sign(dx), 0], [0, Math.sign(dy)]] : [[0, Math.sign(dy)], [Math.sign(dx), 0]];
      const moved = ways.some(([sx, sy]) => (sx || sy) && Math.abs(sx ? dx : dy) >= 0.5 && stepTo(here + sx + sy * cols));
      if (!moved) return;
    }
  }
  let finger = null;
  svg.addEventListener('pointerdown', (e) => {
    if (finger !== null || e.button > 0) return;
    finger = e.pointerId;
    svg.setPointerCapture(e.pointerId);
    follow(e);
  });
  svg.addEventListener('pointermove', (e) => e.pointerId === finger && follow(e));
  for (const end of ['pointerup', 'pointercancel']) svg.addEventListener(end, (e) => e.pointerId === finger && (finger = null));
  svg.addEventListener('keydown', (e) => {
    const s = STEP[e.key];
    if (!s) return;
    e.preventDefault();
    const here = trail.at(-1);
    const x = (here % cols) + s[0], y = Math.floor(here / cols) + s[1];
    if (x >= 0 && x < cols && y >= 0 && y < rows) stepTo(x + y * cols);
  });
  draw();
}

// ---- A puzzle: drag every piece to its place, or tap a piece and then its place ----
export function askPuzzle(q, stage, game) {
  const { cols, rows } = q;
  const count = cols * rows;
  const { id } = letterInfo(q.answer);
  const board = el('div', 'puzzlebox');
  board.style.setProperty('--cols', cols);
  board.style.setProperty('--rows', rows);
  const frame = el('div', `frame${q.guide ? ' guide' : ''}`, q.guide ? picture(q.answer) : '');
  const tray = el('div', 'tray');
  const slots = Array.from({ length: count }, (_, i) => {
    const s = button('slot', '', `מקום ${i + 1}`);
    s.dataset.slot = i;
    s.style.gridArea = `${Math.floor(i / cols) + 1} / ${(i % cols) + 1}`;
    frame.append(s);
    return s;
  });
  const w = 100 / cols, h = 100 / rows;
  const pieces = q.order.map((i, at) => {
    const p = button('piece', `<svg viewBox="${(i % cols) * w} ${Math.floor(i / cols) * h} ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${art(q.answer)}</svg>`, `חלק ${at + 1}`);
    p.dataset.piece = i;
    // Its own part of the coloured paper under the picture, so even a blank piece has a place.
    p.style.setProperty('--x', `${((i % cols) / (cols - 1)) * 100}%`);
    p.style.setProperty('--y', `${(Math.floor(i / cols) / (rows - 1)) * 100}%`);
    p.style.gridArea = `${Math.floor(at / cols) + 1} / ${(at % cols) + 1}`;
    tray.append(p);
    return p;
  });
  board.append(frame, tray);
  stage.append(board);

  let mistakes = 0;
  let placed = 0;
  let chosen = null;
  const choose = (p) => {
    chosen?.classList.remove('chosen');
    chosen = p;
    chosen?.classList.add('chosen');
  };
  // Is the piece where it belongs? Right: it stays. Wrong: it goes back, and help comes.
  function put(p, slot) {
    choose(null);
    const i = Number(p.dataset.piece);
    if (Number(slot.dataset.slot) !== i) {
      mistakes++;
      shake(p);
      game.say('almost');
      if (mistakes % 2 === 0) slots[i].classList.add('hint');
      return;
    }
    slot.classList.remove('hint');
    slot.replaceChildren(...p.childNodes);
    for (const k of ['--x', '--y']) slot.style.setProperty(k, p.style.getPropertyValue(k));
    slot.classList.add('placed');
    slot.disabled = true;
    p.remove();
    placed++;
    if (placed < count) return game.chime();
    frame.classList.add('done');
    game.say(`word${id}`);
    game.right(q, mistakes > Math.floor(count / 4) ? mistakes : 0); // a few tries are part of a puzzle
  }
  for (const s of slots) s.addEventListener('click', () => chosen && put(chosen, s));

  let held = null; // { p, id, x, y, moved }
  tray.addEventListener('pointerdown', (e) => {
    const p = e.target.closest('.piece');
    if (!p || held || e.button > 0) return;
    held = { p, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
    p.setPointerCapture(e.pointerId);
  });
  tray.addEventListener('pointermove', (e) => {
    if (held?.id !== e.pointerId) return;
    const dx = e.clientX - held.x, dy = e.clientY - held.y;
    if (!held.moved && Math.hypot(dx, dy) < 10) return;
    held.moved = true;
    held.p.classList.add('dragging');
    held.p.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  const drop = (e, cancelled) => {
    if (held?.id !== e.pointerId) return;
    const { p, moved } = held;
    held = null;
    p.classList.remove('dragging');
    p.style.transform = '';
    if (cancelled) return;
    if (!moved) return choose(chosen === p ? null : p);
    const slot = document.elementsFromPoint(e.clientX, e.clientY).find((x) => x.classList?.contains('slot') && !x.disabled);
    if (slot) put(p, slot); // dropped beside the frame: it simply goes back, no mistake
  };
  tray.addEventListener('pointerup', (e) => drop(e, false));
  tray.addEventListener('pointercancel', (e) => drop(e, true));
  // Keyboard and screen readers send a click without a pointer.
  tray.addEventListener('click', (e) => {
    const p = e.target.closest('.piece');
    if (p && e.detail === 0) choose(chosen === p ? null : p);
  });
}

// ---- Pairs: cards face down; two that belong together stay open ----
const SPEAKER = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 38h18l24-20v64L32 62H14z" fill="#2e5aac" stroke="#33264a" stroke-width="5" stroke-linejoin="round"/><path d="M68 36q12 14 0 28M80 24q22 26 0 52" fill="none" stroke="#33264a" stroke-width="6" stroke-linecap="round"/></svg>';
const FACE = { picture: (v) => picture(v), sound: () => SPEAKER };
const NAMED = { picture: (v) => letterInfo(v).word, sound: () => 'צליל' };
export function askPairs(q, stage, game, alive) {
  const table = el('div', 'pairsBoard');
  table.dataset.count = q.cards.length;
  const known = new Set(); // cards already seen: only a miss that could be remembered is a mistake
  let open = [];
  let left = q.count;
  let mistakes = 0;
  let timer = 0;
  const close = () => {
    clearTimeout(timer);
    for (const c of open) turn(c, false);
    open = [];
  };
  const turn = (c, up) => {
    const { face, value } = c.card;
    c.b.classList.toggle('up', up);
    c.b.innerHTML = up ? FACE[face]?.(value) ?? `<span dir="${face === 'sum' ? 'ltr' : 'auto'}">${value}</span>` : '';
    c.b.setAttribute('aria-label', up ? String(NAMED[face]?.(value) ?? value) : 'קלף סגור');
  };
  const cards = q.cards.map((card, i) => {
    const b = button(`flip ${card.face}`, '');
    b.dataset.pair = card.pair;
    const c = { b, card, i };
    turn(c, false);
    b.addEventListener('click', () => {
      if (c.done || open.includes(c)) return card.clip && game.say(card.clip); // open: it says itself again
      if (open.length === 2) close(); // no need to wait for the last two to turn back
      turn(c, true);
      open.push(c);
      if (open.length === 1) {
        known.add(i);
        if (card.clip) game.say(card.clip);
        return;
      }
      const [first] = open;
      if (first.card.pair === card.pair) {
        for (const o of open) { o.done = true; o.b.classList.add('found'); }
        open = [];
        left--;
        const says = [first.card, card].find((x) => x.found)?.found ?? card.clip;
        if (!left) {
          game.right({ ...q, last: says }, mistakes > q.count ? mistakes : 0); // some are part of the game
          return;
        }
        game.chime();
        if (says) game.say(says);
        return;
      }
      if (cards.some((o) => o !== first && o.card.pair === first.card.pair && known.has(o.i))) mistakes++;
      known.add(i);
      if (card.clip) game.say(card.clip);
      timer = setTimeout(() => alive() && close(), 1700);
    });
    return c;
  });
  table.append(...cards.map((c) => c.b));
  stage.append(table);
}
