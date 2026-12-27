// Multiplication: which facts there are, and the wrong answers beside each. No screen here.
// In a × b the first number is how many groups, the second how many are in each.
// Only the tables of 2, 4, 5 and 10 (and 0 and 1): the second grade's. See docs/grade2-plan.md.
const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const PARTNERS = range(2, 10);
export const TABLES = [2, 4, 5, 10];

export const fact = (a, b) => `${a}x${b}`;
export const factors = (id) => id.split('x').map(Number);

// Small equal groups, seen in a picture: 20 things at most.
export const EQUAL_GROUPS = range(2, 5).flatMap((a) => range(2, 5).map((b) => [a, b])).filter(([a, b]) => a * b <= 20).map(([a, b]) => fact(a, b));

// The first questions: never three plates of three, where nobody can tell which number is which.
export const UNLIKE_GROUPS = EQUAL_GROUPS.filter((id) => factors(id)[0] !== factors(id)[1]);

// The facts of a step. `first`: numbers of groups; `second`: how many in each.
export const factsOf = ({ first = [], second = [] }) =>
  [...new Set([...first.flatMap((a) => PARTNERS.map((b) => fact(a, b))), ...second.flatMap((b) => PARTNERS.map((a) => fact(a, b)))])];

// Every fact the game can say.
export const ALL_FACTS = [...new Set([...EQUAL_GROUPS, ...factsOf({ first: TABLES, second: [0, 1, ...TABLES] })])];

// Wrong answers that a child really gives: the sum in place of the product, one group too many
// or too few. One group is of the table being learned, so 7 × 4 stands beside 24 and 32.
export function nearProducts(a, b) {
  const right = a * b;
  const table = TABLES.includes(b) || !TABLES.includes(a) ? b : a;
  const wrong = b === 0 ? [a, 1, a + 1] : b === 1 ? [a + 1, a - 1, 1] : [a + b, right - table, right + table];
  return [...new Set(wrong)].filter((n) => n !== right && n > 0 && n <= 100);
}
