// Which lessons there are, where they are found, and for which level. No screen here.
// The shows themselves are in lesson.js.
import { STEPS } from './questions.js';

// level: the level of the room the lesson suits; the shelf puts a star on it.
// face: what the TV of the lesson shows.
export const LESSONS = [
  { id: 'glance', title: 'בלי לספור', room: 'math', places: ['gan'], level: 1, face: '⁘' },
  { id: 'friends', title: 'החברים של 10', room: 'math', places: ['gan', 'school'], level: 2, face: '3 + 7', ltr: true },
  { id: 'ten', title: 'עוברים את העשר', room: 'math', places: ['school'], level: 6, face: '8 + 5', ltr: true, cross: 10, trick: true },
  { id: 'twenty', title: 'עוברים את העשרים', room: 'math', places: ['school'], level: 7, face: '17 + 5', ltr: true, cross: 20, trick: true },
  { id: 'tens', title: 'עשרות ואחדות', room: 'math', places: ['school'], level: 9, face: '23', ltr: true },
  { id: 'clap', title: 'מוחאים כפיים', room: 'letters', places: ['gan'], level: 1, face: 'בָּ-נָ-נָה' },
  { id: 'sound', title: 'הצליל הראשון', room: 'letters', places: ['gan'], level: 2, face: 'ששש…' },
  { id: 'kamatz', title: 'הקמץ', room: 'letters', places: ['school'], level: 3, face: 'מָ' },
  { id: 'patach', title: 'הפתח', room: 'letters', places: ['school'], level: 3, face: 'מַ' },
  { id: 'hiriq', title: 'החיריק', room: 'letters', places: ['school'], level: 4, face: 'מִ' },
  { id: 'segol', title: 'הסגול', room: 'letters', places: ['school'], level: 4, face: 'מֶ' },
  { id: 'holam', title: 'החולם', room: 'letters', places: ['school'], level: 5, face: 'מוֹ' },
  { id: 'shuruk', title: 'השורוק', room: 'letters', places: ['school'], level: 5, face: 'מוּ' },
  { id: 'join', title: 'מחברים חלקים', room: 'words', places: ['school'], level: 6, face: 'גָּ+מָל' },
].map((l) => ({ ...l, at: l.cross ? STEPS.math.findIndex((s) => s.cross === l.cross) : undefined }));

export const LESSON_IDS = LESSONS.map((l) => l.id);
export const lessonsIn = (place, room) => LESSONS.filter((l) => l.room === room && l.places.includes(place));

// The lesson with a star: the one of the highest level the child has reached, not seen yet
// if there is one.
export function starred(list, level, seen) {
  const reached = list.filter((l) => l.level <= level);
  const open = reached.filter((l) => !seen[l.id]);
  return (open.length ? open : reached).at(-1) ?? null;
}

// After a good page in maths: the first trick lesson the child has reached and not seen.
export const lessonToOffer = (step, seen) => LESSONS.find((l) => l.cross && step >= l.at && !seen[l.id]);
// The trick of the step being played, to see again.
export const lessonOf = (step) => LESSONS.find((l) => l.cross && STEPS.math[step]?.cross === l.cross);
