// The screens, and the way between them: the town, a building, a room, and a page.
import { CLIPS, hasNumber, letterInfo, syllable } from './narration.js';
import { askBuild, askMaze, askPairs, askPuzzle } from './boards.js';
import { askHidden, askMemory } from './eyes.js';
import { installButton, keepOffline } from './install.js';
import { PLAYS, joinBoard, tenFrame } from './lesson.js';
import { LESSONS, lessonOf, lessonsIn, starred } from './lessons-list.js';
import { lines } from './lines.js';
import { clipOf } from './english.js';
import { cookie, icon, messy, picture, wordPicture } from './pictures.js';
import { PLACES, ROOMS, levelsOf, stepsOf, subjectOf } from './places.js';
import { NEED, afterPage, fresh, load, nextSticker, save } from './progress.js';
import { ALL_LETTERS, FINALS, LEVEL_NOTES, PAGES, STEPS, makePage, mixIn } from './questions.js';
import { chime, hush, musicOn, prepare, say, setVolume, start } from './sound.js';
import { PER_PAGE, due, isDue, lessonAsked, lessonSeen, note, today } from './review.js';
import { askRace } from './race.js';
import { sticks } from './stage.js';
import { plates, showFact, toldInWriting, written } from './times-lessons.js';
import { askTrace } from './trace.js';

const $ = (id) => document.getElementById(id);
const state = load();
save(state); // an older save is kept in today's shape
let place = state.world ?? 'gan'; // the building the child is in
let room = 'math';
let page = []; // the questions
let at = 0;
let firstTry = 0;
let pagesNow = 0; // pages since the game opened: after a few, a small break
let visit = 0; // grows on every move, so late sounds and timers know they are late
let ops = null; // '+', '-' or '±', as the child chose for this visit to written sums

const subject = () => subjectOf(place, room);
const progress = () => state.places[place][room];
const here = () => `${place}.${room}`; // the key of the room in state.review and state.lately
const lessonHere = () => { // the lesson of the step being played, if it is taught in this building
  const l = lessonOf(subject(), progress().step);
  return l?.places.includes(place) ? l : null;
};
const levelNow = () => STEPS[subject()][progress().step].level;

for (const el of document.querySelectorAll('[data-messy]')) el.innerHTML = messy();
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);
setVolume(state);
const still = () => document.documentElement.classList.toggle('still', state.still);
still();

// The pages of questions and lessons are quiet: the music waits on the map.
const TASKS = ['page', 'lesson', 'ops'];
function show(id) {
  visit++;
  hush();
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id;
  musicOn(!TASKS.includes(id) || state.taskMusic);
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const button = (className, inside, label) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = className;
  b.innerHTML = inside;
  if (label) b.setAttribute('aria-label', label);
  return b;
};
const svgUse = (id, box, className = '') => `<svg${className ? ` class="${className}"` : ''} viewBox="${box}" aria-hidden="true"><use href="#${id}"/></svg>`;
const thingName = (letter) => letterInfo(letter).word;
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];

// Says each clip while its button is marked, so the child sees what the voice names.
// Stops when the child taps or leaves. Resolves to true when it was all said.
async function tour(pairs) {
  const mine = visit;
  for (const [clip, el] of pairs) {
    el?.classList.add('shown');
    const [said] = await Promise.all([say(clip), wait(el ? 900 : 0)]);
    el?.classList.remove('shown');
    if (!said || mine !== visit) return false;
  }
  return true;
}

// ---- Start: straight to the town. A grade is never shown to the child; a grown-up sets it in the parents page. ----
$('go').addEventListener('click', () => {
  start();
  town(state.toured ? ['townHello'] : null);
});

// ---- The town ----
function town(words) {
  show('town');
  $('grownHow').textContent = '';
  requestAnimationFrame(placeMascot);
  if (words) return say(...words);
  // The first visit: every building is named and marked, one after another.
  state.toured = true;
  save(state);
  tour([['townHello'], ['gan', $('gan')], ['school', $('school')], ['book', $('openBook')]]);
}
// Messy the pencil stands over the building of the child.
function placeMascot() {
  if ($('town').hidden) return;
  const h = $(state.world === 'school' ? 'school' : 'gan').getBoundingClientRect();
  const t = $('town').getBoundingClientRect();
  const m = $('mascot');
  m.style.left = `${h.left - t.left + h.width / 2 - 37}px`;
  m.style.top = `${Math.max(0, h.top - t.top - 96)}px`;
}
addEventListener('resize', placeMascot);
for (const b of document.querySelectorAll('[data-town]')) b.addEventListener('click', () => town(['townHello']));
for (const b of document.querySelectorAll('[data-place]')) {
  b.addEventListener('click', async () => {
    place = b.dataset.place;
    const mine = ++visit;
    await say(place);
    if (mine === visit) inside();
  });
}

// ---- Inside a building: a door for every room ----
function inside(words = []) {
  show('inside');
  const B = PLACES[place];
  $('inside').style.setProperty('--roof', place === 'gan' ? 'var(--tomato)' : 'var(--cobalt)');
  $('roofName').textContent = B.name;
  $('rooms').style.setProperty('--cols', Math.ceil(B.rooms.length / 2));
  $('rooms').replaceChildren(...B.rooms.map((id) => {
    const R = ROOMS[id];
    const [lo, hi] = levelsOf(place, id);
    const b = button('room', `${svgUse(R.art, '0 0 120 100')}<b>${R.name}</b><span class="lv">רמות ${lo} עד ${hi}</span>`);
    b.dataset.room = id;
    b.style.setProperty('--tint', R.tint);
    b.addEventListener('click', async () => {
      room = id;
      ops = null;
      const mine = ++visit;
      await say(id);
      if (mine !== visit) return;
      if (lessonsIn(place, room).length) showRoom();
      else newPage();
    });
    return b;
  }));
  say(...words);
}
for (const b of document.querySelectorAll('[data-inside]')) b.addEventListener('click', () => inside([place]));

// ---- A room: play, or a lesson ----
function showRoom() {
  show('room');
  $('room').style.setProperty('--tint', ROOMS[room].tint);
  $('roomName').textContent = ROOMS[room].name;
  $('together').textContent = `להורים, לשאול ביחד: ${pickOne(ROOMS[room].talk)}`;
  roomTour();
}
const roomTour = () => tour([['roomAsk'], ['play', $('toPlay')], ['lessons', $('toLessons')]]);
$('roomAgain').addEventListener('click', roomTour);
// Back from a page: to the room, or to the building when the room has no lessons.
function back() {
  if (lessonsIn(place, room).length) return showRoom();
  inside([room]);
}
for (const b of document.querySelectorAll('[data-home]')) {
  // A lesson goes back where it was opened: the shelf, a page, or the parents page.
  b.addEventListener('click', () => (b.closest('#lesson') && lessonNow && !lessonNow[1].warm ? lessonNow[1].back() : back()));
}
$('toPlay').addEventListener('click', async () => {
  const mine = ++visit;
  await say('play');
  if (mine !== visit) return;
  // A lesson from an earlier day: one question from it first.
  const last = state.lately[here()];
  const lesson = last && isDue(last, today()) && LESSONS.find((l) => l.id === last.id);
  if (lesson) runLesson(lesson, { warm: true, practice: true, parts: [pickOne(['+', '-'])], back: newPage });
  else newPage();
});
$('toLessons').addEventListener('click', async () => {
  const mine = ++visit;
  await say('lessons');
  if (mine === visit) showLessons();
});

// ---- Plus, minus or both, before written sums ----
const opButton = (o) => document.querySelector(`[data-ops="${o}"]`);
const OP_SAY = { '+': ['plus'], '-': ['minus'], '±': ['plus', 'minus'] };
const opsTour = () => tour([['opsAsk'], ['plus', opButton('+')], ['minus', opButton('-')], ['bothOps', opButton('±')]]);
function askOps() {
  show('ops');
  opsTour();
}
$('opsAgain').addEventListener('click', opsTour);
for (const b of document.querySelectorAll('[data-ops]')) {
  b.addEventListener('click', async () => {
    ops = b.dataset.ops;
    const mine = ++visit;
    await say(...OP_SAY[ops]);
    if (mine === visit) newPage();
  });
}

// ---- The lessons of a room, on TVs; the one for the child's level has a star ----
let lessonsTour = () => {};
function showLessons() {
  show('lessons');
  const list = lessonsIn(place, room);
  const star = starred(list, levelNow(), state.lessons);
  const tvs = list.map((l) => {
    const tv = button(`tv${state.lessons[l.id] ? ' seen' : ''}`, '', l.title);
    tv.dataset.lesson = l.id;
    const glass = document.createElement('div');
    glass.className = 'glass';
    const face = document.createElement('b');
    if (l.pic) face.innerHTML = wordPicture(l.pic);
    else face.textContent = l.face;
    if (l.ltr) face.dir = 'ltr';
    const title = document.createElement('span');
    title.textContent = l.title;
    glass.append(face, title);
    tv.append(glass);
    if (l === star) {
      tv.insertAdjacentHTML('beforeend', svgUse('star', '0 0 56 52', 'star'));
      tv.dataset.star = 'yes';
    }
    tv.addEventListener('click', () => runLesson(l, { practice: true, parts: ['+', '-'], back: showLessons }));
    return tv;
  });
  $('lessonCards').replaceChildren(...tvs);
  lessonsTour = () => tour([['lessonsAsk'], ...list.map((l, i) => [`${l.id}Title`, tvs[i]]).filter(([clip]) => CLIPS[clip])]);
  lessonsTour();
}
$('lessonsAgain').addEventListener('click', () => lessonsTour());

// ---- A page of questions ----
function newPage() {
  const step = STEPS[subject()][progress().step];
  if (step.kind === 'written' && !ops) return askOps();
  show('page');
  page = makePage(subject(), progress().step, Math.random, ops ?? '±');
  // What was hard comes back among the new; not a sum of the kind the child did not choose.
  const again = due(state.review[here()] ?? [], progress().step, today())
    .filter(({ target }) => !Array.isArray(target) || !ops || ops === '±' || target[0] === ops);
  page = mixIn(page, subject(), again, PER_PAGE);
  $('lessonAgain').hidden = !lessonHere();
  at = 0;
  firstTry = 0;
  $('dots').replaceChildren(...page.map(() => document.createElement('li')));
  prepare([...new Set(page.flatMap((q) => [...q.say, ...facts(q)]))].concat('almost', 'hint', 'lookAgain', 'praise1', 'praise2', 'praise3', 'praise4', 'pageDone'));
  ask();
}
// What is worth hearing once the answer is found.
function facts(q) {
  if (q.kind === 'find' || q.kind === 'first') return [`letter${letterInfo(q.answer).id}`];
  if (['hearLetter', 'hearVowel', 'listen', 'listenTwo'].includes(q.kind)) return [q.say[0]];
  if (q.kind === 'pairs') return q.last ? [q.last] : q.cards.flatMap((c) => c.clip ?? c.found ?? []);
  if (['readWord', 'pictureWord', 'build', 'blend'].includes(q.kind)) return [`word${letterInfo(q.answer[0]).id}`];
  if (['shadow', 'hidden'].includes(q.kind)) return [`word${letterInfo(q.answer).id}`];
  if (q.kind === 'race') return ['raceEnd'];
  if (q.kind === 'groups') return [`n${q.answer}`, `x${q.target}`]; // the number, and then the exercise that is written now
  if (['whichTimes', 'times'].includes(q.kind)) return [`x${q.target}`]; // the whole fact, heard once it is right
  return ['count', 'sum', 'take', 'written', 'sequence', 'friends', 'tensOnes'].includes(q.kind) && hasNumber(q.answer) ? [`n${q.answer}`] : [];
}
// What a wrong choice was, said aloud: the child hears what was chosen (Montessori's
// control of error), and finds the way alone.
function whatItIs(q, value) {
  if (['find', 'first'].includes(q.kind)) return `letter${letterInfo(value).id}`;
  if (q.kind === 'hearLetter') return `${q.vowel}${letterInfo(value).id}`;
  if (q.kind === 'listen' || q.kind === 'listenTwo') return clipOf(value);
  if (q.kind === 'hearVowel') return `${value}${letterInfo(q.letter).id}`;
  if (['readWord', 'pictureWord', 'shadow', 'blend'].includes(q.kind)) return `word${letterInfo(value).id}`;
  if (q.kind === 'whichTimes') return value.includes('x') ? `g${value}` : null; // the groups it tells of
  if (['count', 'sum', 'take', 'written', 'sequence', 'friends', 'tensOnes', 'groups', 'times'].includes(q.kind) && hasNumber(Number(value))) return `n${value}`;
  return null;
}
function ask() {
  visit++;
  const mine = visit;
  const q = page[at];
  [...$('dots').children].forEach((d, i) => (d.className = i < at ? 'past' : i === at ? 'now' : ''));
  // The written line is for the grown-up beside the child. The child hears it.
  $('prompt').textContent = q.shown ?? q.say.map((id) => CLIPS[id].text).join(' ');
  const stage = $('stage');
  stage.className = q.kind;
  stage.dataset.answer = q.answer ?? '';
  for (const k of ['ready', 'strokes', 'done', 'phase', 'path', 'at', 'left']) delete stage.dataset[k];
  stage.replaceChildren();
  // A finger that stays down after the last answer lands on the new question: wait a moment.
  setTimeout(() => mine === visit && (stage.dataset.ready = 'yes'), 300);
  const game = { right, say, chime };
  if (q.kind === 'build') askBuild(q, stage, game);
  else if (q.kind === 'maze') askMaze(q, stage, game);
  else if (q.kind === 'puzzle') askPuzzle(q, stage, game);
  else if (q.kind === 'trace') askTrace(q, stage, game);
  else if (q.kind === 'hidden') askHidden(q, stage, game);
  else if (q.kind === 'race') askRace(q, stage, game);
  else if (q.kind === 'pairs') askPairs(q, stage, game, () => mine === visit);
  else if (q.kind === 'memory') askMemory(q, stage, game, () => mine === visit);
  else (q.options ? askChoice : askLines)(q, stage);
  say(...q.say);
}
for (const kind of ['pointerdown', 'click']) {
  $('stage').addEventListener(kind, (e) => {
    if (!$('stage').dataset.ready) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
}
$('again').addEventListener('click', () => say(...page[at].say));

async function right(q, mistakes) {
  const mine = ++visit;
  if (!mistakes) firstTry++;
  if (NEED[subject()]) {
    state.review[here()] = note(state.review[here()] ?? [], { step: q.step, target: q.missed ?? q.target }, !mistakes, today());
    save(state);
  }
  chime();
  $('dots').children[at].className = 'past';
  await Promise.all([say(...facts(q), `praise${1 + Math.floor(Math.random() * 4)}`), wait(q.kind === 'groups' ? 2800 : 1100)]); // two lines to look at, also with no sound
  if (mine !== visit) return;
  at++;
  if (at < page.length) ask();
  else finish();
}

// Things to count. A tap on a thing counts it aloud. `most` is the biggest group of the
// question: groups side by side get things of one size, or a small group would look like more.
function things(letter, count, counter, most = count) {
  const box = document.createElement('div');
  box.className = 'things';
  const grid = document.createElement('div');
  const cols = Math.min(most, 5);
  grid.style.setProperty('--cols', cols);
  grid.style.setProperty('--shown', Math.min(count, cols));
  grid.style.setProperty('--rows', Math.ceil(most / cols));
  for (let i = 0; i < count; i++) grid.append(oneThing(letter, counter));
  box.append(grid);
  return box;
}
function oneThing(letter, counter) {
  const one = document.createElement(counter ? 'button' : 'span');
  one.innerHTML = letter === 'cookie' ? cookie() : picture(letter);
  if (!counter) return one;
  one.type = 'button';
  one.className = 'thing';
  one.setAttribute('aria-label', letter === 'cookie' ? 'עוגייה' : thingName(letter));
  one.addEventListener('click', () => {
    if (one.dataset.counted) return say(`n${one.dataset.counted}`);
    one.dataset.counted = ++counter.n;
    say(`n${counter.n}`);
  });
  return one;
}

function askChoice(q, stage) {
  const thing = q.thing?.[0];
  const top = document.createElement('div');
  top.className = 'show';
  if (q.kind === 'count') top.append(things(thing, q.answer, { n: 0 }));
  if (q.kind === 'take') {
    const all = things(thing, q.total, null);
    [...all.firstChild.children].slice(-q.gone).forEach((one) => one.classList.add('away'));
    top.append(all);
  }
  if (q.kind === 'groups' || q.kind === 'whichTimes') {
    const counter = q.kind === 'groups' ? { n: 0 } : null;
    top.append(plates(Array(q.a).fill(q.b), () => oneThing('cookie', counter)));
  }
  if (['written', 'sequence', 'times'].includes(q.kind)) {
    const line = document.createElement('div');
    line.className = 'sentence';
    line.dir = 'ltr';
    line.setAttribute('aria-label', q.line.join(' ').replace('?', 'מה חסר'));
    for (const part of q.line) {
      const b = document.createElement('span');
      b.textContent = part === '?' ? '' : part;
      if (part === '?') b.className = 'blank';
      else if (typeof part !== 'number') b.className = 'sign';
      line.append(b);
    }
    top.append(line);
  }
  if (q.kind === 'readWord') {
    const word = document.createElement('p');
    word.className = 'word';
    word.textContent = q.word;
    top.append(word);
  }
  if (q.kind === 'pictureWord' || q.kind === 'shadow') top.append(button('asked', picture(q.answer), 'תמונה'));
  if (q.kind === 'sum') {
    const counter = { n: 0 };
    const plus = document.createElement('b');
    plus.textContent = '+';
    const most = Math.max(...q.parts);
    top.append(things(thing, q.parts[0], counter, most), plus, things(thing, q.parts[1], counter, most));
  }
  if (q.kind === 'first') {
    const { word, id } = letterInfo(q.answer);
    const b = button('asked', picture(q.answer), word);
    b.addEventListener('click', () => say(`word${id}`));
    top.append(b);
  }
  let frame = null;
  if (q.kind === 'friends') {
    frame = tenFrame(top, q.have);
    frame.markEmpty();
  }
  if (q.kind === 'tensOnes') sticks(top, Math.floor(q.answer / 10), q.answer % 10);
  if (q.kind === 'blend') joinBoard(top, q.parts, { say: (i) => say(`join${letterInfo(q.answer).id}${'ab'[i]}`) });
  if (top.children.length) stage.append(top);

  const row = document.createElement('div');
  row.className = 'options';
  if ((typeof q.answer === 'number' && !['more', 'odd'].includes(q.kind)) || q.kind === 'whichTimes') row.dir = 'ltr';
  let mistakes = 0;
  let over = false;
  const looks = (value) => {
    if (q.kind === 'more') return '';
    if (['readWord', 'shadow', 'blend'].includes(q.kind)) return picture(value);
    if (q.kind === 'listen' || q.kind === 'listenTwo') return wordPicture(value);
    if (q.kind === 'hearLetter') return syllable(q.vowel, value);
    if (q.kind === 'hearVowel') return syllable(value, q.letter);
    if (q.kind === 'odd') return picture(q.items[value].letter);
    if (q.kind === 'pictureWord') return thingName(value);
    if (q.kind === 'whichTimes') return written(value);
    return value;
  };
  const label = (value) => {
    if (q.kind === 'more') return `קבוצה של ${value}`;
    if (['readWord', 'blend', 'listen', 'listenTwo'].includes(q.kind)) return 'תמונה';
    if (q.kind === 'shadow') return 'צל';
    if (q.kind === 'odd') return `תמונה ${value + 1}`;
    return '';
  };
  const all = q.options.map((value) => {
    const b = button('option', looks(value), label(value));
    if (q.kind === 'more') b.append(things(thing, value, null, q.answer));
    if (q.kind === 'shadow') b.classList.add('shade');
    if (q.kind === 'odd' && q.items[value].flip) b.classList.add('flip');
    b.dataset.value = value;
    b.addEventListener('click', () => {
      if (over || b.disabled) return;
      if (value === q.answer) {
        over = true;
        b.classList.add('right');
        frame?.fill();
        if (q.kind === 'groups') row.replaceWith(toldInWriting(q.a, q.b)); // the exercise, where the choices were
        if (q.kind === 'times') Object.assign(top.querySelector('.blank'), { className: 'filled', textContent: value });
        if (q.kind === 'blend') joinBoard(top, q.parts, { joined: true });
        return right(q, mistakes);
      }
      // Help in three steps (Wood, Bruner and Ross): what was chosen and try again; one
      // fewer to choose from; then the answer glows.
      mistakes++;
      b.classList.remove('wrong');
      void b.offsetWidth; // starts the small shake again
      b.classList.add('wrong');
      if (q.kind === 'times' && mistakes === 1) top.append(showFact(q.a, q.b)); // the picture behind the exercise
      const was = whatItIs(q, value);
      if (mistakes === 1) return say(...[was, 'almost'].filter(Boolean));
      b.classList.add('gone');
      b.disabled = true;
      if (mistakes === 2) return say(...[was, 'lookAgain'].filter(Boolean));
      all.find((o) => o.dataset.value === String(q.answer)).classList.add('hint');
      say('hint');
    });
    return b;
  });
  row.append(...all);
  stage.append(row);
}

function askLines(q, stage) {
  const board = document.createElement('div');
  board.className = 'board';
  const byNumber = q.kind === 'matchNumber';
  const column = (side, values) => {
    const col = document.createElement('div');
    col.className = `column ${side}`;
    for (const v of values) {
      const isPicture = side === 'left' && q.kind !== 'matchLetter' && q.kind !== 'matchFinal';
      const shown = q.kind === 'matchFinal' && side === 'left' ? FINALS[v] : v;
      const b = button(isPicture ? 'item picture' : 'item', isPicture && !byNumber ? picture(v) : isPicture ? '' : shown, byNumber && isPicture ? `קבוצה של ${v}` : isPicture ? thingName(v) : '');
      if (byNumber && isPicture) b.append(things(q.thing[0], v, null, Math.max(...values)));
      b.dataset.side = side;
      b.dataset.value = v;
      b.setAttribute('aria-pressed', 'false');
      col.append(b);
    }
    return col;
  };
  board.append(column('right', q.right), column('left', q.left));
  stage.append(board);

  let mistakes = 0;
  let found = 0;
  lines(board, {
    onTouch({ dataset: { side, value } }) {
      if (byNumber) return side === 'right' && say(`n${value}`);
      const { id } = letterInfo(value);
      if (q.kind === 'matchLetter' || q.kind === 'matchFinal') say(`letter${id}`);
      else if (side === 'left') say(`word${id}`); // the letter itself would give the answer away
    },
    onPair(a, b) {
      if (a.dataset.value !== b.dataset.value) {
        mistakes++;
        q.missed ??= byNumber ? Number(a.dataset.value) : a.dataset.value; // this one comes back
        say(mistakes === 1 ? 'almost' : 'lookAgain');
        if (mistakes > 1) {
          const open = board.querySelector('.right .item:not(:disabled)').dataset.value;
          for (const i of board.querySelectorAll(`[data-value="${open}"]`)) i.classList.add('hint');
        }
        return false;
      }
      for (const i of board.querySelectorAll('.hint')) i.classList.remove('hint');
      found++;
      const value = a.dataset.value;
      if (found === q.left.length) {
        right(q, mistakes);
      } else {
        chime();
        say(byNumber ? `n${value}` : `letter${letterInfo(value).id}`);
      }
      return true;
    },
  });
}

// ---- The end of a page: a sticker, a word for the grown-up, sometimes a break ----
const REST_EVERY = 4;
let offered = null;
function finish() {
  const [first, last] = stepsOf(place, room);
  state.places[place][room] = afterPage(progress(), firstTry, last, PAGES[subject()], first, NEED[subject()]);
  const sticker = nextSticker(state.stickers);
  state.stickers.push(sticker);
  save(state);
  pagesNow++;
  show('done');
  $('sticker').innerHTML = picture(sticker);
  $('sticker').dataset.letter = sticker;
  $('talk').textContent = `להורים, לשאול ביחד: ${pickOne(ROOMS[room].talk)}`;
  const onPaper = subject() === 'lines';
  $('paper').hidden = !onPaper;
  const rest = pagesNow % REST_EVERY === 0;
  $('rest').hidden = !rest;
  $('enough').hidden = !rest;
  // After a good page: the lesson of the step that comes now, if it was not seen yet.
  const lesson = firstTry >= PAGES[subject()] - 1 ? lessonHere() : null;
  offered = lesson && !state.lessons[lesson.id] ? lesson : null;
  $('offer').hidden = !offered;
  $('doneRow').hidden = !!offered;
  say('pageDone', ...(offered ? [CLIPS[`offer${offered.id}`] ? `offer${offered.id}` : 'offerNew'] : [onPaper && 'onPaper', rest ? 'moveBreak' : 'another'].filter(Boolean)));
}
$('more').addEventListener('click', newPage);
$('enough').addEventListener('click', () => {
  show('start');
  say('bye');
});
const opsParts = () => (ops === '+' ? ['+'] : ops === '-' ? ['-'] : ['+', '-']);
$('offerYes').addEventListener('click', () => runLesson(offered, { practice: true, parts: opsParts(), back: newPage }));
$('offerLater').addEventListener('click', () => {
  $('offer').hidden = true;
  $('doneRow').hidden = false;
  say('another'); // asked again after the next good page
});

// ---- A lesson: the show, then the child tries ----
const LOOK = 500, THINK = 1000, PART = 350; // the pace of a lesson, in ms
let lessonNow = null;
async function runLesson(lesson, how) {
  lessonNow = [lesson, how];
  show('lesson');
  const mine = visit;
  const alive = () => mine === visit;
  const stage = $('lessonStage');
  stage.replaceChildren();
  delete stage.dataset.answer;
  $('lessonTitle').textContent = lesson.title;
  $('lessonNext').hidden = true;
  const ids = Object.keys(CLIPS).filter((id) => id.startsWith(lesson.id) || id.endsWith(lesson.id));
  prepare([...ids, ...(PLAYS[lesson.id].clips ?? []), 'minusNow', 'warm', 'yourTurn', 'take', 'moreDown', 'howMuch', 'needten', 'also', 'word03', 'word10', 'kamatz02', 'kamatz14', 'join03a', 'join03b', 'lessonDone', 'lessonDone2', 'almost', 'hint', 'lookAgain']);
  // One scene: a moment to look at the change, the words, and a moment to think.
  // `clip` may be a list (the parts of a word): `each(i)` marks a part as it is said.
  const step = async (clip, each) => {
    const clips = [].concat(clip);
    // English is by ear only: its words are never written.
    $('lessonSays').textContent = clips.filter((c) => CLIPS[c].voice !== 'english').map((c) => CLIPS[c].text).join(' ') || '\u00A0';
    await wait(LOOK);
    for (const [i, c] of clips.entries()) {
      if (!alive()) return false;
      if (i) await wait(PART);
      each?.(i);
      const [said] = await Promise.all([say(c), wait(clips.length > 1 ? 0 : 1400)]);
      if (!said || !alive()) return false;
    }
    await wait(THINK);
    return alive();
  };
  let slips = 0;
  // A question of a lesson: a row of answers; help comes as on a page.
  // `shown`: the line written for the grown-up, when the clip itself would give the answer away.
  const choose = ({ answer, clip, options, look = (v) => v, slip, letters, pictures, shown }) => new Promise((done) => {
    if (!alive()) return done(false); // the child left while the last answer was shown
    const row = document.createElement('div');
    row.className = 'options';
    if (!letters) row.dir = 'ltr';
    let mistakes = 0;
    const all = options.map((value) => {
      const b = button(`option${pictures ? ' picture' : letters ? ' letter' : ''}`, look(value));
      b.dataset.value = value;
      b.addEventListener('click', async () => {
        if (row.dataset.over || b.disabled) return;
        if (value === answer) {
          row.dataset.over = 'yes';
          b.classList.add('right');
          chime();
          await wait(700);
          row.remove();
          return done(alive());
        }
        mistakes++;
        slips++;
        b.classList.remove('wrong');
        void b.offsetWidth;
        b.classList.add('wrong');
        slip?.();
        if (mistakes === 1) return say('almost');
        b.classList.add('gone');
        b.disabled = true;
        all.find((o) => o.dataset.value === String(answer)).classList.add('hint');
        say('hint');
      });
      return b;
    });
    row.append(...all);
    stage.append(row);
    stage.dataset.answer = answer; // for the tests, as on a page
    const clips = [].concat(clip);
    $('lessonSays').textContent = shown ?? clips.map((c) => CLIPS[c].text).join(' ');
    // The board has just changed: look first, then the question. An answer may come before it.
    wait(LOOK).then(() => alive() && row.isConnected && !row.dataset.over && !mistakes && say(...clips));
  });

  if (how.warm) {
    if (!(await step('warm'))) return;
    if (!(await PLAYS[lesson.id].tries(stage, Math.random, choose, { ...how, rounds: 1, say }))) return;
    const last = lessonAsked(state.lately[here()], !slips, today());
    if (last) state.lately[here()] = last;
    else delete state.lately[here()];
    save(state);
    await wait(900);
    if (alive()) how.back();
    return;
  }
  if (!(await step(`${lesson.id}Intro`))) return;
  if (!(await PLAYS[lesson.id].watch(stage, step, how))) return;
  state.lessons[lesson.id] = true; // seen to the end: not offered again, and ticked
  save(state);
  if (how.practice) {
    if (!(await step('yourTurn'))) return;
    if (!(await PLAYS[lesson.id].tries(stage, Math.random, choose, { ...how, say }))) return;
    state.lately[here()] = lessonSeen(lesson.id, today());
    save(state);
    await wait(900);
  }
  if (!(await step(lesson.trick ? 'lessonDone' : 'lessonDone2'))) return;
  $('lessonNext').hidden = false;
}
$('lessonNext').addEventListener('click', () => lessonNow?.[1].back());
$('lessonReplay').addEventListener('click', () => lessonNow && runLesson(lessonNow[0], { ...lessonNow[1], warm: false }));
$('lessonAgain').addEventListener('click', () => {
  const lesson = lessonHere();
  if (lesson) runLesson(lesson, { practice: false, parts: opsParts(), back: () => { show('page'); ask(); } });
});

// ---- The book of stickers ----
$('openBook').addEventListener('click', () => {
  show('book');
  $('stickers').replaceChildren(...ALL_LETTERS.map((l) => {
    const li = document.createElement('li');
    const times = state.stickers.filter((s) => s === l).length;
    if (!times) {
      li.className = 'empty';
      li.setAttribute('aria-label', 'מקום למדבקה');
      return li;
    }
    const { id, word } = letterInfo(l);
    const b = button('sticker', picture(l), times > 1 ? `${word}, ${times} מדבקות` : word);
    if (times > 1) b.dataset.times = times;
    b.addEventListener('click', () => say(`word${id}`));
    li.append(b);
    return li;
  }));
  say('book');
});

// ---- For parents: opens after a press of three seconds ----
const gate = $('grown');
let pressing = 0;
const press = () => {
  if (pressing) return;
  gate.classList.add('pressing');
  $('grownHow').textContent = 'להורים: להחזיק לחוץ 3 שניות';
  pressing = setTimeout(() => {
    release();
    parents();
  }, 3000);
};
const release = () => {
  clearTimeout(pressing);
  pressing = 0;
  gate.classList.remove('pressing');
};
gate.addEventListener('pointerdown', press);
for (const e of ['pointerup', 'pointerleave', 'pointercancel', 'keyup', 'blur']) gate.addEventListener(e, release);
gate.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && press());
gate.addEventListener('contextmenu', (e) => e.preventDefault());

// What a level holds, in a few words for the parent.
function levelNote(which, level) {
  const steps = STEPS[which].filter((s) => s.level === level);
  if (LEVEL_NOTES[which]) return `רמה ${level}: ${LEVEL_NOTES[which][level - STEPS[which][0].level]}.`;
  if (which === 'mazes') return `רמה ${level}: מבוך בגודל ${steps[0].cols}×${steps[0].rows}${steps.length > 1 ? ` עד ${steps.at(-1).cols}×${steps.at(-1).rows}` : ''}.`;
  const pieces = steps.map((s) => s.cols * s.rows);
  const [few, many] = [Math.min(...pieces), Math.max(...pieces)];
  return `רמה ${level}: פאזל של ${few}${many > few ? ` עד ${many}` : ''} חלקים${steps.some((s) => s.guide) ? ', עם ציור עזר מתחת' : ''}.`;
}

// The levels of every room of the child's building.
function levelSets() {
  const world = state.world ?? 'gan';
  $('levelSets').replaceChildren(...PLACES[world].rooms.map((id) => {
    const which = subjectOf(world, id);
    const set = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = `רמה ב${ROOMS[id].name}`;
    const box = document.createElement('div');
    box.className = 'levels';
    box.dataset.levels = id;
    const note = document.createElement('p');
    note.className = 'levelNote';
    note.dataset.note = id;
    const now = () => STEPS[which][state.places[world][id].step].level;
    note.textContent = levelNote(which, now());
    const [lo, hi] = levelsOf(world, id);
    box.append(...Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map((level) => {
      const b = button('level', level, `רמה ${level}`);
      b.setAttribute('aria-pressed', String(now() === level));
      b.addEventListener('click', () => {
        state.places[world][id] = { step: STEPS[which].findIndex((s) => s.level === level), good: 0, bad: 0 };
        save(state);
        for (const o of box.children) o.setAttribute('aria-pressed', String(o === b));
        note.textContent = levelNote(which, level);
      });
      return b;
    }));
    set.append(legend, box, note);
    return set;
  }));
}

function parents() {
  show('parents');
  for (const b of document.querySelectorAll('[data-set-world]')) b.setAttribute('aria-pressed', String(b.dataset.setWorld === (state.world ?? 'gan')));
  levelSets();
  $('lessonList').replaceChildren(...LESSONS.map((l) => {
    const b = button('plain', `▶ ${l.title}`);
    b.addEventListener('click', () => runLesson(l, { practice: false, parts: ['+', '-'], back: parents }));
    return b;
  }));
  $('voice').value = state.voice;
  $('music').value = state.music;
  $('taskMusic').checked = state.taskMusic;
  $('still').checked = state.still;
  $('erase').textContent = 'מחיקת ההתקדמות והמדבקות';
  delete $('erase').dataset.sure;
}
for (const b of document.querySelectorAll('[data-set-world]')) {
  b.addEventListener('click', () => {
    state.world = b.dataset.setWorld;
    place = state.world;
    save(state);
    parents();
  });
}
for (const which of ['voice', 'music']) {
  $(which).addEventListener('input', () => {
    state[which] = Number($(which).value);
    setVolume(state);
    save(state);
  });
}
$('voice').addEventListener('change', () => say('welcome')); // to hear how loud it is
for (const which of ['taskMusic', 'still']) {
  $(which).addEventListener('change', () => {
    state[which] = $(which).checked;
    save(state);
    still();
  });
}
$('erase').addEventListener('click', () => {
  if (!$('erase').dataset.sure) {
    $('erase').dataset.sure = 'asked';
    $('erase').textContent = 'בטוחים? לחיצה נוספת תמחק הכול';
    return;
  }
  const keep = { voice: state.voice, music: state.music, world: state.world, taskMusic: state.taskMusic, still: state.still };
  Object.assign(state, fresh(), keep);
  save(state);
  parents();
  $('erase').textContent = 'נמחק';
});

// ---- On the device ----
keepOffline(() => !$('start').hidden);
installButton($('install'), (how) => {
  $('installHow').textContent = how === 'apple' ? 'בספארי: כפתור השיתוף, ואז "הוספה למסך הבית".' : 'בתפריט הדפדפן: "התקנת אפליקציה" או "הוספה למסך הבית".';
});
