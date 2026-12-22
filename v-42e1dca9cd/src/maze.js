// Mazes: a new one every time, with exactly one way from the friend to its food.
// No screen here: everything can be tested alone.

// Who walks, and what it walks to (letters of the pictures). maze1..maze5 in narration.js say it.
export const MAZE_PAIRS = [['ח', 'ד'], ['ג', 'מ'], ['פ', 'ב'], ['צ', 'ת'], ['ר', 'ה']];

// Open sides of a cell.
export const UP = 1, RIGHT = 2, DOWN = 4, LEFT = 8;
const MOVES = [[UP, 0, -1, DOWN], [RIGHT, 1, 0, LEFT], [DOWN, 0, 1, UP], [LEFT, -1, 0, RIGHT]];

// A cell is x + y * cols. The friend starts at the top right (Hebrew is read from the right),
// the food waits at the bottom left.
export function makeMaze(cols, rows, rng = Math.random) {
  const open = new Array(cols * rows).fill(0);
  const seen = new Array(cols * rows).fill(false);
  const start = cols - 1;
  const goal = (rows - 1) * cols;
  // Depth first, with a stack: long winding corridors, no loops.
  const stack = [start];
  seen[start] = true;
  while (stack.length) {
    const cell = stack.at(-1);
    const x = cell % cols, y = Math.floor(cell / cols);
    const ways = MOVES.filter(([, dx, dy]) => {
      const nx = x + dx, ny = y + dy;
      return nx >= 0 && nx < cols && ny >= 0 && ny < rows && !seen[nx + ny * cols];
    });
    if (!ways.length) {
      stack.pop();
      continue;
    }
    const [side, dx, dy, back] = ways[Math.floor(rng() * ways.length)];
    const next = x + dx + (y + dy) * cols;
    open[cell] |= side;
    open[next] |= back;
    seen[next] = true;
    stack.push(next);
  }
  return { cols, rows, open, start, goal, path: route({ cols, open }, start, goal) };
}

// Can the friend go from `a` to the touching cell `b`?
export function canStep({ cols, open }, a, b) {
  const dx = (b % cols) - (a % cols), dy = Math.floor(b / cols) - Math.floor(a / cols);
  const move = MOVES.find(([, mx, my]) => mx === dx && my === dy);
  return Boolean(move && open[a] & move[0]);
}

// The one way through, as a list of cells.
export function route({ cols, open }, from, to) {
  const before = new Map([[from, -1]]);
  const queue = [from];
  while (queue.length) {
    const cell = queue.shift();
    if (cell === to) break;
    for (const [side, dx, dy] of MOVES) {
      if (!(open[cell] & side)) continue;
      const next = cell + dx + dy * cols;
      if (!before.has(next)) {
        before.set(next, cell);
        queue.push(next);
      }
    }
  }
  const path = [];
  for (let c = to; c !== -1; c = before.get(c)) path.unshift(c);
  return path;
}
