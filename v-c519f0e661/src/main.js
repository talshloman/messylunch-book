// The screens, and the way between them.
import { CLIPS, hasNumber, letterInfo } from './narration.js';
import { askBuild, askMaze, askPuzzle } from './boards.js';
import { installButton, keepOffline } from './install.js';
import { lines } from './lines.js';
import { icon, messy, picture } from './pictures.js';
import { afterPage, fresh, load, nextSticker, save } from './progress.js';
import { ALL_LETTERS, FINALS, PAGES, STEPS, TOP_LEVEL, makePage } from './questions.js';
import { chime, hush, prepare, say, setVolume, start } from './sound.js';

const $ = (id) => document.getElementById(id);
const state = load();
let subject = 'math';
let page = []; // the questions
let at = 0;
let firstTry = 0;
let visit = 0; // grows on every move, so late sounds and timers know they are late

for (const el of document.querySelectorAll('[data-messy]')) el.innerHTML = messy();
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML = icon(el.dataset.icon);
setVolume(state);

function show(id) {
  visit++;
  hush();
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id;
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
const thingName = (letter) => letterInfo(letter).word;

// ---- Start and choice ----
$('go').addEventListener('click', () => {
  start();
  choose('welcome', 'choose');
});
function choose(...words) {
  show('choose');
  $('grownHow').textContent = '';
  say(...words);
}
for (const b of document.querySelectorAll('[data-home]')) b.addEventListener('click', () => choose('choose'));
for (const b of document.querySelectorAll('[data-subject]')) {
  b.addEventListener('click', async () => {
    subject = b.dataset.subject;
    const mine = ++visit;
    await say(subject);
    if (mine === visit) newPage();
  });
}

// ---- A page of five questions ----
function newPage() {
  show('page');
  page = makePage(subject, state[subject].step);
  at = 0;
  firstTry = 0;
  $('dots').replaceChildren(...page.map(() => document.createElement('li')));
  prepare([...new Set(page.flatMap((q) => [...q.say, ...facts(q)]))].concat('almost', 'hint', 'lookAgain', 'praise1', 'praise2', 'praise3', 'praise4', 'pageDone'));
  ask();
}
// What is worth hearing once the answer is found.
function facts(q) {
  if (q.kind === 'find' || q.kind === 'first') return [`letter${letterInfo(q.answer).id}`];
  if (['readWord', 'pictureWord', 'build'].includes(q.kind)) return [`word${letterInfo(q.answer[0]).id}`];
  return ['count', 'sum', 'take', 'written', 'sequence'].includes(q.kind) && hasNumber(q.answer) ? [`n${q.answer}`] : [];
}
function ask() {
  visit++;
  const q = page[at];
  [...$('dots').children].forEach((d, i) => (d.className = i < at ? 'past' : i === at ? 'now' : ''));
  // The written line is for the grown-up beside the child. The child hears it.
  $('prompt').textContent = q.say.map((id) => CLIPS[id].text).join(' ');
  const stage = $('stage');
  stage.className = q.kind;
  stage.dataset.answer = q.answer ?? '';
  stage.replaceChildren();
  const game = { right, say, chime };
  if (q.kind === 'build') askBuild(q, stage, game);
  else if (q.kind === 'maze') askMaze(q, stage, game);
  else if (q.kind === 'puzzle') askPuzzle(q, stage, game);
  else (q.options ? askChoice : askLines)(q, stage);
  say(...q.say);
}
$('again').addEventListener('click', () => say(...page[at].say));

async function right(q, mistakes) {
  const mine = ++visit;
  if (!mistakes) firstTry++;
  chime();
  $('dots').children[at].className = 'past';
  await Promise.all([say(...facts(q), `praise${1 + Math.floor(Math.random() * 4)}`), wait(1100)]);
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
  for (let i = 0; i < count; i++) {
    const one = document.createElement(counter ? 'button' : 'span');
    one.innerHTML = picture(letter);
    if (counter) {
      one.type = 'button';
      one.className = 'thing';
      one.setAttribute('aria-label', thingName(letter));
      one.addEventListener('click', () => {
        if (one.dataset.counted) return say(`n${one.dataset.counted}`);
        one.dataset.counted = ++counter.n;
        say(`n${counter.n}`);
      });
    }
    grid.append(one);
  }
  box.append(grid);
  return box;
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
  if (q.kind === 'written' || q.kind === 'sequence') {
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
  if (q.kind === 'pictureWord') top.append(button('asked', picture(q.answer), 'תמונה'));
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
  if (top.children.length) stage.append(top);

  const row = document.createElement('div');
  row.className = 'options';
  if (typeof q.answer === 'number' && q.kind !== 'more') row.dir = 'ltr';
  let mistakes = 0;
  let over = false;
  const looks = (value) => (q.kind === 'more' ? '' : q.kind === 'readWord' ? picture(value) : q.kind === 'pictureWord' ? thingName(value) : value);
  const all = q.options.map((value) => {
    const b = button('option', looks(value), q.kind === 'more' ? `קבוצה של ${value}` : q.kind === 'readWord' ? 'תמונה' : '');
    if (q.kind === 'more') b.append(things(thing, value, null, q.answer));
    b.dataset.value = value;
    b.addEventListener('click', () => {
      if (over) return;
      if (value === q.answer) {
        over = true;
        b.classList.add('right');
        return right(q, mistakes);
      }
      mistakes++;
      b.classList.remove('wrong');
      void b.offsetWidth; // starts the small shake again
      b.classList.add('wrong');
      if (mistakes === 1) return say('almost');
      b.classList.add('gone');
      b.disabled = true;
      all.find((o) => o.dataset.value === String(q.answer)).classList.add('hint');
      say(mistakes === 2 ? 'hint' : 'almost');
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

// ---- The sticker, and the book ----
function finish() {
  state[subject] = afterPage(state[subject], firstTry, STEPS[subject].length - 1, PAGES[subject]);
  const sticker = nextSticker(state.stickers);
  state.stickers.push(sticker);
  save(state);
  show('done');
  $('sticker').innerHTML = picture(sticker);
  $('sticker').dataset.letter = sticker;
  say('pageDone', 'another');
}
$('more').addEventListener('click', newPage);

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

function parents() {
  show('parents');
  for (const box of document.querySelectorAll('[data-levels]')) {
    const which = box.dataset.levels;
    box.replaceChildren(...Array.from({ length: TOP_LEVEL }, (_, i) => i + 1).map((level) => {
      const b = button('level', level, `רמה ${level}`);
      b.setAttribute('aria-pressed', String(STEPS[which][state[which].step].level === level));
      b.addEventListener('click', () => {
        state[which] = { step: STEPS[which].findIndex((s) => s.level === level), good: 0, bad: 0 };
        save(state);
        for (const o of box.children) o.setAttribute('aria-pressed', String(o === b));
      });
      return b;
    }));
  }
  $('voice').value = state.voice;
  $('music').value = state.music;
  $('erase').textContent = 'מחיקת ההתקדמות והמדבקות';
  delete $('erase').dataset.sure;
}
for (const which of ['voice', 'music']) {
  $(which).addEventListener('input', () => {
    state[which] = Number($(which).value);
    setVolume(state);
    save(state);
  });
}
$('voice').addEventListener('change', () => say('welcome')); // to hear how loud it is
$('erase').addEventListener('click', () => {
  if (!$('erase').dataset.sure) {
    $('erase').dataset.sure = 'asked';
    $('erase').textContent = 'בטוחים? לחיצה נוספת תמחק הכול';
    return;
  }
  const { voice, music } = state;
  Object.assign(state, fresh(), { voice, music });
  save(state);
  parents();
  $('erase').textContent = 'נמחק';
});

// ---- On the device ----
keepOffline(() => !$('start').hidden);
installButton($('install'), (how) => {
  $('installHow').textContent = how === 'apple' ? 'בספארי: כפתור השיתוף, ואז "הוספה למסך הבית".' : 'בתפריט הדפדפן: "התקנת אפליקציה" או "הוספה למסך הבית".';
});
