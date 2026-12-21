// The number race: a die, and a straight row of numbered squares, from left to right as on a
// number line. Siegler and Ramani (2008): a straight board with numbers on it, where the child
// counts on from where the token stands ("six, seven"), closes gaps in the sense of how big
// numbers are. A board of colours did not. So every square shows its number, and every jump
// says the number it lands on.
//
// The child taps the die, then taps the squares one by one. A tap on another square is not the
// next jump: the first time the voice says so, after that the next square glows.
const FACES = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const el = (tag, className, text) => {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined) e.textContent = text;
  return e;
};

function face(die, n) {
  die.replaceChildren(...Array.from({ length: 9 }, (_, i) => el(FACES[n].includes(i) ? 'i' : 'span')));
  die.dataset.n = n;
}

export function askRace(q, stage, { right, say }, rng = Math.random) {
  const board = el('div', 'raceBoard');
  board.dir = 'ltr';
  const squares = [];
  for (let n = 1; n <= q.to; n++) {
    const s = el('button', 'square', String(n));
    s.type = 'button';
    s.dataset.n = n;
    squares.push(s);
    board.append(s);
  }
  const token = el('span', 'token');
  token.innerHTML = '<svg viewBox="0 0 60 90" aria-hidden="true"><use href="#pencil"/></svg>';
  const start = el('span', 'startPad');
  start.append(token);
  const die = el('button', 'die rollDie');
  die.type = 'button';
  die.setAttribute('aria-label', 'קובייה');
  face(die, 1);
  const row = el('div', 'raceTop');
  row.dir = 'ltr'; // the start comes before square 1, on its left
  row.append(start, die);
  stage.append(row, board);

  let at = 0;
  let left = 0;
  let mistakes = 0;
  let wrongNow = 0; // wrong taps on this jump
  const phase = (p) => {
    stage.dataset.phase = p;
    stage.dataset.at = at;
    die.classList.toggle('ready', p === 'roll');
  };
  phase('roll');

  die.addEventListener('click', () => {
    if (stage.dataset.phase !== 'roll') return;
    const n = 1 + Math.floor(rng() * q.die);
    face(die, n);
    die.classList.remove('rolled');
    void die.offsetWidth;
    die.classList.add('rolled');
    left = Math.min(n, q.to - at);
    stage.dataset.left = left;
    phase('move');
    say(`n${n}`);
  });

  for (const s of squares) {
    s.addEventListener('click', () => {
      const n = Number(s.dataset.n);
      if (stage.dataset.phase === 'roll') return void (n !== at && say('raceRoll'));
      if (stage.dataset.phase !== 'move') return;
      if (n !== at + 1) {
        if (n <= at) return; // a square already passed: nothing to fix
        mistakes++;
        wrongNow++;
        s.classList.remove('wrong');
        void s.offsetWidth;
        s.classList.add('wrong');
        if (wrongNow === 1) return void say('raceNext');
        squares[at].classList.add('hint');
        return;
      }
      wrongNow = 0;
      squares[at].classList.remove('hint');
      if (at) squares[at - 1].classList.remove('here');
      s.classList.add('here', 'passed');
      s.append(token);
      at = n;
      left--;
      stage.dataset.left = left;
      say(`n${n}`);
      if (at === q.to) {
        phase('over');
        // A tap that missed now and then is fine: two or more are a page that was hard.
        right(q, mistakes > 1 ? mistakes : 0);
      } else if (!left) phase('roll');
      else phase('move');
    });
  }
}
