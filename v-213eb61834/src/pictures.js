// All drawings, made for this game. Each is the inside of a 100 by 100 SVG.
import { COLORS, NUMBERS, WORDS } from './english.js';

const INK = '#3d3152';
const eye = (x, y, r = 2.8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/><circle cx="${x + 1}" cy="${y - 1}" r="${r / 3}" fill="#fff" stroke="none"/>`;
const smile = (x, y, w = 6) => `<path d="M${x - w} ${y}q${w} ${w} ${w * 2} 0" fill="none"/>`;
const cheek = (x, y) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#f58f9b" opacity=".6" stroke="none"/>`;

const ART = {
  // lion
  א: `<path d="M50 8l9 8 12-4 4 12 12 4-3 12 8 10-8 10 3 12-12 4-4 12-12-3-9 8-9-8-12 3-4-12-12-4 3-12-8-10 8-10-3-12 12-4 4-12 12 4z" fill="#e98a2e"/><circle cx="32" cy="32" r="7" fill="#fbc95c"/><circle cx="68" cy="32" r="7" fill="#fbc95c"/><circle cx="50" cy="51" r="26" fill="#fbc95c"/>${eye(41, 47)}${eye(59, 47)}<path d="M45 56h10l-5 6z" fill="${INK}"/><path d="M50 62q-5 6-9 2M50 62q5 6 9 2" fill="none"/>${cheek(34, 57)}${cheek(66, 57)}`,
  // banana
  ב: `<path d="M24 18q2 36 24 48 18 10 36 2 4 8-4 14-22 14-46-2Q12 62 14 22z" fill="#ffd94a"/><path d="M19 22q0 36 24 50 18 10 38 4" fill="none" stroke="#e0ad22"/><path d="M14 22l1-10 8-1 1 8z" fill="#8a6234"/><path d="M84 68l5 3-2 7-7 4z" fill="#8a6234"/>`,
  // camel
  ג: `<g transform="translate(0 4) scale(.95)"><path d="M22 60l-3 28M34 64v24M62 64v24M74 60l3 28" stroke-width="8" stroke="#d8a055" fill="none"/><path d="M14 62q0-16 14-20 4-18 12-18t12 18q4-12 11-12t12 14q6-4 4-18l-1-6q4-8 14-6l8 5q0 7-8 7l-1 14q0 26-20 28H26q-12 0-12-6z" fill="#e9b56c"/>${eye(87, 21, 2.2)}<path d="M77 19l-3-8 8 4z" fill="#e9b56c"/><path d="M14 60q-6 4-5 12" fill="none"/><path d="M92 26q3 0 5-2" fill="none"/></g>`,
  // fish
  ד: `<path d="M70 50l22-18q-5 18 0 36z" fill="#ff9d4d"/><path d="M36 28q12-16 26-4l-4 10zM42 72q8 12 20 4l-6-10z" fill="#ff9d4d"/><ellipse cx="43" cy="50" rx="34" ry="24" fill="#55b7e8"/><path d="M36 30q12 20 0 40" fill="none"/><path d="M50 40q5 5 0 10M60 42q5 5 0 10M50 54q5 5 0 10" fill="none" stroke="#2f8dc0"/>${eye(24, 45, 3.4)}${smile(19, 56, 4)}`,
  // mountain
  ה: `<circle cx="78" cy="24" r="9" fill="#ffd94a"/><path d="M48 88l24-48 24 48z" fill="#7fa86f"/><path d="M4 88l38-70 36 70z" fill="#8f9ac0"/><path d="M42 18l15 29-8-3-7 7-6-7-10 5z" fill="#fff"/><path d="M2 88h96" fill="none"/>`,
  // rose
  ו: `<path d="M50 52v42" stroke="#4d9a52" stroke-width="6" fill="none"/><path d="M50 78q-22 2-24-14 20-4 24 14zM50 86q20 0 24-14-20-4-24 14z" fill="#6cc071"/><path d="M50 60q-28 0-26-26 2-8 10-12 6-12 16-14 10 2 16 14 8 4 10 12 2 26-26 26z" fill="#ef5f74"/><path d="M34 22q-2 16 16 18 18-2 16-18M24 36q12 18 26 4 14 14 26-4M42 18q8 10 16 0" fill="none"/>`,
  // zebra
  ז: `<path d="M26 56l-2 32M38 58v30M62 58v30M74 54l3 34" stroke-width="10" fill="none"/><path d="M26 56l-2 32M38 58v30M62 58v30M74 54l3 34" stroke-width="5" stroke="#fff" fill="none"/><path d="M22 40q20-8 40-2l10-22 5-9 4 8q14 4 16 18-3 7-11 4l-5-1q1 26-19 28H30q-14 0-8-24z" fill="#fff"/><path d="M62 38l10-22 5-5-3 14-6 14z" fill="${INK}"/><path d="M32 38l2 22M42 36l1 26M52 36l-1 24M62 42l-4 16M76 34l-8-4M78 42l-10-2" stroke-width="5" fill="none"/>${eye(84, 23, 2.2)}<path d="M21 42q-8 6-6 18" fill="none"/><path d="M90 34l7-3" stroke-width="4"/>`,
  // cat
  ח: `<path d="M20 44L18 12l20 12zM80 44l2-32-20 12z" fill="#f2a65a"/><path d="M24 30l-1-10 8 5zM76 30l1-10-8 5z" fill="#f8c9b0" stroke="none"/><ellipse cx="50" cy="54" rx="35" ry="32" fill="#f2a65a"/><path d="M50 22v12M40 24l2 9M60 24l-2 9" stroke="#c9752c" fill="none"/>${eye(37, 50, 3.6)}${eye(63, 50, 3.6)}<path d="M45 60h10l-5 5z" fill="#e8697b"/><path d="M50 65q-5 7-11 3M50 65q5 7 11 3" fill="none"/><path d="M26 60L8 57M26 66L9 70M74 60l18-3M74 66l17 4" fill="none" stroke-width="2"/>${cheek(29, 64)}${cheek(71, 64)}`,
  // tractor
  ט: `<path d="M36 18h32v32H36z" fill="#bfe6f7"/><path d="M32 18h40" stroke-width="6"/><path d="M8 48h30v-4h34v26H8z" fill="#e8564f"/><path d="M18 48V28" stroke-width="5"/><path d="M8 58h12" stroke="#ffd94a" stroke-width="4"/><circle cx="68" cy="68" r="21" fill="${INK}"/><circle cx="68" cy="68" r="10" fill="#ffd94a"/><circle cx="23" cy="76" r="13" fill="${INK}"/><circle cx="23" cy="76" r="6" fill="#ffd94a"/>`,
  // dove
  י: `<path d="M66 58l28 4-8 8 4 8-28-4z" fill="#dfe6f5"/><path d="M12 36q2-18 18-18 14 0 17 14 4 10 20 20 8 24-18 28-28 2-28-28-1-6-1-10z" fill="#f4f7fd"/><path d="M36 48q4-32 44-34-2 14-12 18 0 10-12 14 0 10-14 12z" fill="#dfe6f5"/><path d="M13 32L3 37l9 4z" fill="#f2a65a"/>${eye(25, 31)}<path d="M40 80v10M50 79v10" stroke="#f2a65a" stroke-width="4"/>${cheek(24, 41)}`,
  // dog
  כ: `<ellipse cx="50" cy="52" rx="31" ry="33" fill="#f0d3a8"/><path d="M28 24Q8 20 8 46q0 18 12 18 10-4 10-30zM72 24q20-4 20 22 0 18-12 18-10-4-10-30z" fill="#a86d3c"/><circle cx="62" cy="43" r="11" fill="#d9a566" stroke="none"/>${eye(38, 44, 3.4)}${eye(62, 44, 3.4)}<ellipse cx="50" cy="64" rx="17" ry="13" fill="#fff6e6"/><ellipse cx="50" cy="57" rx="6" ry="4.4" fill="${INK}"/><path d="M44 70q6 5 12 0v5q-6 10-12 0z" fill="#ef7d8c"/><path d="M50 61v8" fill="none"/>`,
  // lemon
  ל: `<path d="M50 22q10-16 28-12-4 16-28 14z" fill="#6cc071"/><path d="M10 56l8-8q10-26 32-26t32 26l8 8-8 8q-10 24-32 24T18 64z" fill="#ffe25a"/><path d="M30 44q6-10 16-12" stroke="#fff" stroke-width="5" fill="none"/>${eye(42, 56)}${eye(60, 56)}${smile(51, 64)}${cheek(35, 64)}${cheek(67, 64)}`,
  // water
  מ: `<path d="M24 14h52l-7 74H31z" fill="#eef9ff"/><path d="M27 38q6-5 12 0t12 0 12 0 11 0l-5 50H31z" fill="#62bfee" stroke="none"/><path d="M27 38q6-5 12 0t12 0 12 0 11 0" fill="none" stroke="#2f8dc0"/><path d="M24 14h52l-7 74H31z" fill="none"/><path d="M35 48l2 26" stroke="#fff" stroke-width="5"/><circle cx="56" cy="56" r="3.4" fill="#eef9ff" stroke="none"/><circle cx="49" cy="70" r="2.6" fill="#eef9ff" stroke="none"/>`,
  // candle
  נ: `<path d="M50 6q16 18 0 30-16-12 0-30z" fill="#ffb02e"/><path d="M50 18q7 9 0 15-7-6 0-15z" fill="#fff1a8" stroke="none"/><path d="M50 34v10" stroke-width="3"/><path d="M36 44h28v40H36z" fill="#b99be8"/><path d="M36 44h28v10q-5 8-9 0-5 10-10 2-5 6-9-2z" fill="#d9c7f5"/><path d="M22 84h56q-4 9-16 9H38q-12 0-16-9z" fill="#ffd94a"/><circle cx="82" cy="82" r="6" fill="none"/>`,
  // horse
  ס: `<path d="M30 92q-4-34 14-48L22 60q-12-2-13-12l26-24 5-15 11 12q36 4 38 71z" fill="#b87a45"/><path d="M40 9l11 12q38 2 38 71H74q2-40-24-62z" fill="#6f4527"/>${eye(40, 34, 3)}<circle cx="16" cy="48" r="1.8" fill="${INK}" stroke="none"/><path d="M18 56l8-4" fill="none"/>${cheek(38, 45)}`,
  // cloud
  ע: `<path d="M26 76q-20 0-20-17 0-14 15-16 3-20 22-20 15 0 21 13 4-2 9-2 13 1 14 13 9 4 8 14-2 15-18 15z" fill="#f2f8ff"/>${eye(40, 54, 3.2)}${eye(60, 54, 3.2)}${smile(50, 61)}${cheek(32, 62)}${cheek(68, 62)}`,
  // elephant
  פ: `<path d="M30 66v24M44 70v20M64 70v20M78 64v26" stroke-width="11" stroke="#8fa5c4" fill="none"/><ellipse cx="60" cy="52" rx="34" ry="26" fill="#a9bcd8"/><path d="M93 48q6 8 2 18" fill="none"/><path d="M46 34Q44 14 26 16 8 18 8 40l-1 30q0 8 7 8 6 0 6-7 2-13 10-14 16-3 16-23z" fill="#a9bcd8"/><path d="M34 22q24-6 26 14t-16 22q-14-8-10-36z" fill="#c9d6ea"/>${eye(22, 36, 3)}<path d="M8 56h10M8 64h9" fill="none" stroke-width="2"/>${cheek(25, 46)}`,
  // bird
  צ: `<path d="M74 52l22-12-4 16 4 8-22 2z" fill="#e0a92b"/><ellipse cx="50" cy="52" rx="32" ry="30" fill="#ffd455"/><path d="M50 52q22-8 28 6-8 18-24 12-8-6-4-18z" fill="#eab63a"/><path d="M19 48L5 54l15 6z" fill="#ef7d3c"/>${eye(33, 44, 3.6)}<path d="M44 22q-2-12 8-14-2 6 4 8-6 0-6 6" fill="#ffd455"/><path d="M42 82v10h-6M56 82v10h-6" stroke="#ef7d3c" stroke-width="4" fill="none"/>${cheek(32, 56)}`,
  // rainbow
  ק: `<path d="M14 76a36 36 0 0 1 72 0" stroke="${INK}" stroke-width="30" fill="none"/><g fill="none" stroke-width="6"><path d="M4 76a46 46 0 0 1 92 0" stroke="#ef5f5f"/><path d="M10 76a40 40 0 0 1 80 0" stroke="#f9a03f"/><path d="M16 76a34 34 0 0 1 68 0" stroke="#ffe25a"/><path d="M22 76a28 28 0 0 1 56 0" stroke="#6cc071"/><path d="M28 76a22 22 0 0 1 44 0" stroke="#55a9e8"/></g><path d="M6 86q-5-12 6-12 4-8 12-3 10-2 8 8 0 7-8 7zM68 86q-5-12 6-12 4-8 12-3 10-2 8 8 0 7-8 7z" fill="#fff"/>`,
  // train
  ר: `<path d="M8 22h30v46H8z" fill="#55a9e8"/><path d="M14 30h18v16H14z" fill="#eef9ff"/><path d="M4 22h38" stroke-width="6"/><path d="M38 42h44q8 0 8 10v16H38z" fill="#e8564f"/><path d="M66 42V26h-4l3-8h16l3 8h-4v16z" fill="#ffd94a"/><path d="M90 60l8 14H82z" fill="#ffd94a"/><circle cx="22" cy="76" r="11" fill="${INK}"/><circle cx="22" cy="76" r="4" fill="#ffd94a"/><circle cx="50" cy="78" r="9" fill="${INK}"/><circle cx="50" cy="78" r="3" fill="#ffd94a"/><circle cx="72" cy="78" r="9" fill="${INK}"/><circle cx="72" cy="78" r="3" fill="#ffd94a"/><path d="M70 10q6-8 12-2 8-2 8 4" fill="none"/>`,
  // sun
  ש: `<path d="M50 4v14M50 82v14M4 50h14M82 50h14M17 17l10 10M73 73l10 10M83 17L73 27M27 73L17 83" stroke="#f5a623" stroke-width="7" fill="none"/><circle cx="50" cy="50" r="27" fill="#ffd94a"/>${eye(41, 46, 3.2)}${eye(59, 46, 3.2)}${smile(50, 56, 8)}${cheek(33, 56)}${cheek(67, 56)}`,
  // strawberry
  ת: `<path d="M50 92Q16 74 16 44q0-18 18-18h32q18 0 18 18 0 30-34 48z" fill="#ef4f5f"/><path d="M50 30L30 36l4-12-14-6 16-2 6-8 8 8 8-8 6 8 16 2-14 6 4 12z" fill="#6cc071"/><path d="M32 48v4M50 46v4M68 48v4M40 62v4M60 62v4M50 76v4" stroke="#ffe9a8" stroke-width="4" fill="none"/>`,
};

// The English words that have no drawing among the letters.
const kid = (body) => `${body}<circle cx="50" cy="24" r="15" fill="#ffd9b0"/><path d="M35 22q2-16 16-15 14 0 14 15-14-2-18-8-4 7-12 8z" fill="#8a5a34"/>${eye(45, 26, 2.2)}${eye(56, 26, 2.2)}${smile(50, 31, 4)}`;
const limbs = (d) => `<path d="${d}" fill="none" stroke-width="10"/><path d="${d}" fill="none" stroke-width="5.4" stroke="#ffd9b0"/>`;
const shirt = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const MORE = {
  // In the air above its shadow; styles.css makes it leap.
  jump: `<ellipse class="under" cx="50" cy="94" rx="20" ry="3.4" fill="${INK}" stroke="none" opacity=".3"/><g class="leap"><g transform="translate(9 1) scale(.82)">${kid(`${limbs('M38 44L18 26M62 44L82 26M43 66L28 78l10 8M57 66l15 12-10 8')}${shirt('M38 40h24l2 28H36z', '#55b7e8')}`)}</g></g>`,
  sit: kid(`<path d="M24 46v46M24 70h36v22" stroke="#b87a45" stroke-width="7"/>${limbs('M39 46L36 62h18M42 66h26v26')}${shirt('M38 40h22l2 28H36z', '#6cc071')}`),
  stand: kid(`${limbs('M38 44L27 64M62 44l11 20M44 66v27M56 66v27')}${shirt('M38 40h24l2 28H36z', '#ef7d8c')}<path d="M26 96h48"/>`),
  stop: `<path d="M34 6h32l28 28v32L66 94H34L6 66V34z" fill="#e8453c"/><path d="M35 58V37q0-5 4.500-5t4.500 5v-6q0-5 4.500-5t4.500 5v6-4q0-5 4.500-5t4.500 5v9-2q0-5 4.500-5t4.500 5v18q0 20-18 20-10 0-15-9l-9-15q-3-5 1-7 4-1 6 3z" fill="#fff"/>`,
};
// A number: the numeral, and as many dots in frames of ten.
NUMBERS.forEach((id, k) => {
  const n = k + 1, gap = n > 10 ? 11 : 15, top = n > 10 ? 47 : 60;
  const spots = Array.from({ length: n > 10 ? 20 : 10 }, (_, i) => [50 + (i % 5 - 2) * gap, top + Math.floor(i / 5) * gap + (i > 9 ? 3 : 0)]);
  MORE[id] = `<rect x="4" y="4" width="92" height="92" rx="16" fill="#fff"/><text x="50" y="${n > 10 ? 38 : 46}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${n > 10 ? 36 : 44}" fill="${INK}" stroke="none">${n}</text>${spots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${gap * 0.38}" stroke-width="1.4" fill="${i >= n ? '#fff' : i > 9 ? '#ef7d3c' : '#3f8fe0'}"/>`).join('')}`;
});
// A splash of paint.
for (const [id, fill] of Object.entries(COLORS)) MORE[id] = `<path d="M50 10q12 0 16 11 14-6 20 5 5 11-6 18 14 8 8 20-7 12-21 6-2 18-17 18-14 0-17-16-14 8-22-3-6-11 6-20-14-7-8-20 7-11 20-5 5-14 21-14z" fill="${fill}"/><path d="M36 32q6-7 14-7" stroke="#fff" stroke-width="5" opacity=".7"/>`;
// The parts of an animal that take the colour of 'red:cat'.
const COAT = { cat: ['#f2a65a'], fish: ['#55b7e8', '#ff9d4d'], bird: ['#ffd455', '#eab63a', '#e0a92b'] };
const LINES = { cat: '#c9752c', fish: '#2f8dc0' };
// The drawing of an English word, or of a colour and a thing together ('red:cat').
export function wordPicture(id) {
  const [a, b] = id.split(':');
  if (!b) return wrap(MORE[a] ?? ART[WORDS[a].like]);
  let inside = ART[WORDS[b].like];
  for (const hex of COAT[b]) inside = inside.replaceAll(hex, COLORS[a]);
  return wrap(LINES[b] ? inside.replaceAll(LINES[b], INK) : inside);
}

// Messy, the pencil who opens the book.
const MESSY = `<path d="M30 70L22 58M70 70l9-14" stroke-width="5" fill="none"/><path d="M40 92v5h-8M60 92v5h8" stroke-width="5" fill="none"/><path d="M30 34L50 4l20 30v52q0 6-6 6H36q-6 0-6-6z" fill="#ffd166"/><path d="M30 34L50 4l20 30q-5 6-10 0-5 6-10 0-5 6-10 0-5 6-10 0z" fill="#fbe3c0"/><path d="M43.5 14L50 4l6.5 10q-6 3-13 0z" fill="#ef5f74"/><path d="M30 78h40v8q0 6-6 6H36q-6 0-6-6z" fill="#f58f9b"/>${eye(42, 52, 3.8)}${eye(58, 52, 3.8)}${smile(50, 61, 7)}${cheek(36, 61)}${cheek(64, 61)}`;

const wrap = (inside) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${inside}</svg>`;
export const picture = (letter) => wrap(ART[letter]);
// The same drawing as a group, to place inside another SVG (0 to 100 on both sides).
export const art = (letter) => `<g fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ART[letter]}</g>`;
export const messy = () => wrap(MESSY);
// What lies on the plates of the multiplication room.
export const cookie = () => wrap(`<circle cx="50" cy="50" r="40" fill="#e9b872"/><path d="M22 38q6-14 20-18" stroke="#fbe3c0" stroke-width="5"/><g fill="#7a4a2b" stroke="none"><circle cx="38" cy="40" r="7"/><circle cx="64" cy="34" r="6"/><circle cx="68" cy="60" r="7"/><circle cx="46" cy="66" r="6"/><circle cx="27" cy="58" r="5"/></g>`);

const ICONS = {
  home: '<path d="M14 50L50 18l36 32M24 44v40h52V44M42 84V62h16v22"/>',
  speaker: '<path d="M16 38h16l22-18v60L32 62H16z" fill="currentColor"/><path d="M66 36q10 14 0 28M78 26q18 24 0 48"/>',
  book: '<path d="M50 26q-14-10-36-8v58q22-2 36 8 14-10 36-8V18q-22-2-36 8zM50 26v58"/>',
  next: '<path d="M60 20L30 50l30 30"/>',
  lesson: '<rect x="12" y="20" width="76" height="54" rx="8"/><path d="M44 36l18 11-18 11z" fill="currentColor"/><path d="M34 86h32"/>',
  replay: '<path d="M78 50a28 28 0 1 1-8-20"/><path d="M72 14v18H54"/>',
  maze: '<path d="M14 14h72v72H14zM14 38h48M38 62h48M38 38v24M62 62v24"/>',
  puzzle: '<path d="M16 16h28q-4-12 6-12t6 12h28v28q12-4 12 6t-12 6v28H56q4 12-6 12t-6-12H16V56q12 4 12-6t-12-6z"/>',
  grown: '<circle cx="50" cy="50" r="14"/><path d="M50 12v14M50 74v14M12 50h14M74 50h14M23 23l10 10M67 67l10 10M77 23L67 33M33 67L23 77"/>',
};
export const icon = (name) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
