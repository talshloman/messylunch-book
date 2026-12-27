// Which lessons there are, where they are found, and for which level. No screen here.
// The shows themselves are in lesson.js.
import { STEPS } from './questions.js';

// level: the level of the room the lesson suits; the shelf puts a star on it.
// face: what the TV of the lesson shows.
export const LESSONS = [
  { id: 'glance', title: 'בלי לספור', room: 'math', places: ['gan'], level: 1, face: '⁘' },
  { id: 'friends', title: 'החברים של 10', room: 'math', places: ['gan', 'school'], level: 3, face: '3 + 7', ltr: true },
  { id: 'ten', title: 'עוברים את העשר', room: 'math', places: ['school'], level: 6, face: '8 + 5', ltr: true, cross: 10, trick: true },
  { id: 'twenty', title: 'עוברים את העשרים', room: 'math', places: ['school'], level: 7, face: '17 + 5', ltr: true, cross: 20, trick: true },
  { id: 'tens', title: 'עשרות ואחדות', room: 'math', places: ['school'], level: 9, face: '23', ltr: true },
  { id: 'tmGroups', title: 'קבוצות שוות', room: 'times', places: ['school'], level: 6, face: '●● ●●' },
  { id: 'tmSum', title: 'מחיבור לכפל', room: 'times', places: ['school'], level: 6, face: '3 × 4', ltr: true },
  { id: 'tmTwo', title: 'כפול 2', room: 'times', places: ['school'], level: 6, face: '2 × 6', ltr: true },
  { id: 'tmTen', title: 'כפול 10', room: 'times', places: ['school'], level: 7, face: '3 × 10', ltr: true },
  { id: 'tmFive', title: 'כפול 5', room: 'times', places: ['school'], level: 7, face: '4 × 5', ltr: true },
  { id: 'tmTurn', title: 'מסובבים את המגש', room: 'times', places: ['school'], level: 7, face: '5 × 2', ltr: true },
  { id: 'tmFour', title: 'כפול 4', room: 'times', places: ['school'], level: 8, face: '4 × 6', ltr: true },
  { id: 'tmOneZero', title: 'כפול 1 וכפול 0', room: 'times', places: ['school'], level: 8, face: '5 × 0', ltr: true },
  { id: 'clap', title: 'מוחאים כפיים', room: 'letters', places: ['gan'], level: 1, face: 'בָּ-נָ-נָה' },
  { id: 'sound', title: 'הצליל הראשון', room: 'letters', places: ['gan'], level: 2, face: 'ששש…' },
  { id: 'kamatz', title: 'הקמץ', room: 'letters', places: ['school'], level: 6, face: 'מָ' },
  { id: 'patach', title: 'הפתח', room: 'letters', places: ['school'], level: 7, face: 'מַ' },
  { id: 'hiriq', title: 'החיריק', room: 'letters', places: ['school'], level: 8, face: 'מִ' },
  { id: 'segol', title: 'הסגול', room: 'letters', places: ['school'], level: 8, face: 'מֶ' },
  { id: 'holam', title: 'החולם', room: 'letters', places: ['school'], level: 9, face: 'מוֹ' },
  { id: 'shuruk', title: 'השורוק', room: 'letters', places: ['school'], level: 9, face: 'מוּ' },
  { id: 'join', title: 'מחברים חלקים', room: 'words', places: ['school'], level: 6, face: 'גָּ+מָל' },
  // English by ear. pic: the TV shows a drawing, for there is nothing to read.
  { id: 'enColors', title: 'צבעים', room: 'english', places: ['school'], level: 6, pic: 'red' },
  { id: 'enAnimals', title: 'חיות', room: 'english', places: ['school'], level: 7, pic: 'dog' },
  { id: 'enNumbers', title: 'סופרים עד 10', room: 'english', places: ['school'], level: 8, pic: 'ten' },
  { id: 'enFood', title: 'אוכל ושתייה', room: 'english', places: ['school'], level: 8, pic: 'strawberry' },
  { id: 'enTeens', title: 'סופרים עד 20', room: 'english', places: ['school'], level: 9, pic: 'twenty' },
  { id: 'enActions', title: 'זזים', room: 'english', places: ['school'], level: 9, pic: 'jump' },
  { id: 'enTwo', title: 'שתי מילים ביחד', room: 'english', places: ['school'], level: 10, pic: 'blue:cat' },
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

// The lesson a step practises, if there is one: offered after a good page while it was not
// seen, and shown again from its page.
export const lessonOf = (subject, step) => LESSONS.find((l) => l.id === STEPS[subject]?.[step]?.lesson);
