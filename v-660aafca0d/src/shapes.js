// The shapes to trace, in the order children learn to draw them: down, across, a circle,
// a cross, slants, an X, a square, a triangle, a diamond, waves. Each is a list of strokes
// in a box of 100 by 100; a stroke is a list of points, from where the finger starts.
// Across goes from right to left, as Hebrew is written.
const circle = (cx, cy, r, from = 0, turn = 1) => Array.from({ length: 41 }, (_, i) => {
  const t = from + (turn * i * 2 * Math.PI) / 40;
  return [cx - r * Math.sin(t), cy - r * Math.cos(t)]; // from the top, round to the left
});
const wave = (peaks, high) => Array.from({ length: 49 }, (_, i) => [88 - (76 * i) / 48, 50 + high * Math.sin((i / 48) * peaks * 2 * Math.PI)]);
const spiral = () => Array.from({ length: 61 }, (_, i) => {
  const t = (i / 60) * 4 * Math.PI;
  const r = 40 - (30 * i) / 60;
  return [50 - r * Math.sin(t), 50 - r * Math.cos(t)];
});

export const SHAPES = {
  down: [[[50, 12], [50, 88]]],
  across: [[[88, 50], [12, 50]]],
  circle: [circle(50, 50, 36)],
  cross: [[[50, 12], [50, 88]], [[88, 50], [12, 50]]],
  slantDown: [[[80, 14], [20, 86]]], // like the stroke of א
  slantUp: [[[20, 14], [80, 86]]],
  x: [[[20, 14], [80, 86]], [[80, 14], [20, 86]]],
  square: [[[80, 20], [20, 20], [20, 80], [80, 80], [80, 20]]],
  triangle: [[[50, 12], [12, 84], [88, 84], [50, 12]]],
  diamond: [[[50, 8], [14, 50], [50, 92], [86, 50], [50, 8]]],
  wave: [wave(2, 18)],
  zigzag: [[[88, 34], [69, 66], [50, 34], [31, 66], [12, 34]]],
  spiral: [spiral()],
};

// Points along a stroke, no more than `gap` apart: the places the finger has to pass.
export function along(stroke, gap = 7) {
  const out = [stroke[0]];
  for (let i = 1; i < stroke.length; i++) {
    const [x0, y0] = stroke[i - 1];
    const [x1, y1] = stroke[i];
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / gap));
    for (let k = 1; k <= n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]);
  }
  return out;
}

// One finger move on a stroke: how far along it is now. The finger may be a few points
// ahead when it moves fast; it never goes back, and a finger off the way changes nothing.
// `at`: points passed so far. `tol`: how far from the way still counts.
export function advance(points, at, [x, y], tol) {
  let next = at;
  for (let k = at; k < Math.min(points.length, at + 4); k++) {
    if (Math.hypot(points[k][0] - x, points[k][1] - y) <= tol) next = k + 1;
  }
  return next;
}

// Is the finger far from the whole stroke? (to count a slip, never to undo anything)
export const away = (points, [x, y], tol) => points.every(([px, py]) => Math.hypot(px - x, py - y) > tol * 2);
