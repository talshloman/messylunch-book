// The town: two buildings, each with rooms. A room plays one ladder of STEPS, within the
// levels of its building (lines and sharp eyes are for the gan only, all ten levels there). No screen here: everything can be tested alone.
import { STEPS } from './questions.js';

export const PLACES = {
  gan: { name: 'הגן', levels: [1, 5], rooms: ['math', 'race', 'letters', 'lines', 'eyes', 'mazes', 'puzzles'] },
  school: { name: 'בית הספר', levels: [6, 10], rooms: ['math', 'times', 'race', 'letters', 'words', 'english', 'pairs', 'mazes', 'puzzles'] },
};

// subject: the ladder in STEPS. levels: where a room keeps other levels than its building.
// subjects: where a building plays another ladder in the room: in the school, letters are the
// hard letters again and then the vowel signs. Words are the word levels of the letters ladder.
// art: its drawing in index.html. tint: the colour of its walls. talk: a question for a
// grown-up to ask beside the child, written, never said: it is for the grown-up.
export const ROOMS = {
  math: { subject: 'math', name: 'חשבון', art: 'abacus', tint: '#fde3d6',
    talk: ['כמה כפות יש על השולחן? בואו נספור יחד.', 'מה יש לנו בבית שיש ממנו בדיוק חמישה?', 'אם יש שלושה תפוחים ומוסיפים עוד אחד, כמה יהיו?'] },
  times: { subject: 'times', name: 'כפל', art: 'timesArt', tint: '#fbe0ea', levels: { school: [6, 8] }, // 9 and 10 wait for division
    talk: ['שימו שלוש צלחות, ובכל צלחת ארבע כפיות. כמה כפיות יש ביחד?', 'כמה אצבעות יש לשלושה אנשים ביחד? איך גיליתם?', 'איפה בבית יש שורות שוות? אולי במגש הביצים?'] },
  race: { subject: 'race', name: 'מרוץ המספרים', art: 'raceArt', tint: '#fdf0c4',
    talk: ['בואו נשחק את המרוץ גם על דף: מציירים עשר משבצות, וכל אחד אומר את המספר שהוא קופץ אליו.', 'איזה מספר גדול יותר, שש או תשע? איך ידעת?', 'כמה קפיצות צריך משלוש עד שבע?'] },
  letters: { subject: 'letters', name: 'אותיות', art: 'blocks', tint: '#fff1c2', subjects: { school: 'vowels' },
    talk: ['באיזו אות מתחיל השם שלך?', 'בואו נמצא בבית משהו שמתחיל בצליל ששש.', 'איזו אות ראית היום?'] },
  words: { subject: 'letters', name: 'מילים', art: 'wordsArt', tint: '#e5f3dc',
    talk: ['איזו מילה קראת היום? אפשר לקרוא לי אותה שוב?', 'בואו נמצא מילה כתובה ברחוב או על קופסה בבית.', 'מי מכיר מילה ארוכה במיוחד?'] },
  english: { subject: 'english', name: 'אנגלית', art: 'englishArt', tint: '#e3ecfb',
    talk: ['בואו נמצא בבית משהו אדום, ונגיד את הצבע באנגלית.', 'אני אגיד jump או stop, ואתם תעשו. ואז מתחלפים.', 'איזו מילה באנגלית למדת היום? אפשר ללמד גם אותי?'] },
  pairs: { subject: 'pairs', name: 'משחק הזיכרון', art: 'pairsArt', tint: '#dff3ee',
    talk: ['איך זכרת איפה הקלף?', 'שלוש ושבע הם חברים של עשר. מי החבר של שש?', 'בואו נכין בבית קלפים: מילה על קלף אחד, וציור על השני.'] },
  lines: { subject: 'lines', name: 'קווים', art: 'linesArt', tint: '#e8f0fb', levels: { gan: [1, 10] },
    talk: ['בואו נצייר את הצורה הזאת גם על דף, בעיפרון.', 'איפה בבית יש עיגול? ואיפה יש ריבוע?', 'בואו נצייר איש, עם ראש, ידיים ורגליים.'] },
  eyes: { subject: 'eyes', name: 'עיניים חדות', art: 'eyesArt', tint: '#efe3fb', levels: { gan: [1, 10] },
    talk: ['איך ידעת איזו תמונה שונה?', 'בואו נשחק: מסדרים שלושה חפצים, מסתירים, וזוכרים את הסדר.', 'מה רואים בחלון? בואו נמצא משהו עגול ומשהו אדום.'] },
  mazes: { subject: 'mazes', name: 'מבוכים', art: 'mazeArt', tint: '#dfeefe',
    talk: ['איך ידעת לאן ללכת?', 'בואו נצייר מבוך על דף, ואני אנסה לפתור אותו.', 'איפה היה הכי קשה?'] },
  puzzles: { subject: 'puzzles', name: 'פאזלים', art: 'puzzleArt', tint: '#fbe9cf',
    talk: ['באיזה חלק התחלת, ולמה?', 'איך ידעת שהחלק הזה הולך כאן?', 'מה הייתה התמונה בפאזל?'] },
};

export const subjectOf = (place, room) => ROOMS[room].subjects?.[place] ?? ROOMS[room].subject;
export const levelsOf = (place, room) => ROOMS[room].levels?.[place] ?? PLACES[place].levels;

// The first and last step of a room in a building.
export function stepsOf(place, room) {
  const [lo, hi] = levelsOf(place, room);
  const steps = STEPS[subjectOf(place, room)];
  return [steps.findIndex((s) => s.level >= lo), steps.findLastIndex((s) => s.level <= hi)];
}

// Every room of every building: [place, room].
export const ALL_ROOMS = Object.entries(PLACES).flatMap(([place, { rooms }]) => rooms.map((room) => [place, room]));
