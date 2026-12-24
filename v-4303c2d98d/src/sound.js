// Voice and music. Browsers allow sound only after a tap, so nothing starts before start().
import { CLIPS } from './narration.js';

let ctx, voiceOut, musicOut, duck;
let current = null; // what is being said now
let volume = { voice: 1, music: 0.5 };
let musicHere = true; // off on the pages of questions, unless a grown-up wants it there
const buffers = new Map();

export function start() {
  if (ctx) return void ctx.resume();
  const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!Context) return;
  ctx = new Context();
  voiceOut = ctx.createGain();
  voiceOut.connect(ctx.destination);
  musicOut = ctx.createGain();
  duck = ctx.createGain();
  duck.connect(musicOut).connect(ctx.destination);
  setVolume(volume);
  document.addEventListener('visibilitychange', () => (document.hidden ? ctx.suspend() : ctx.resume()));
  nextNote = ctx.currentTime + 0.3;
  setInterval(playAhead, 200);
}

export function setVolume(v) {
  volume = { voice: v.voice, music: v.music };
  if (!ctx) return;
  voiceOut.gain.value = volume.voice;
  musicOut.gain.setTargetAtTime(musicHere ? volume.music * 0.5 : 0, ctx.currentTime, 0.4);
}

// Music on or off for this screen: it fades, and the tune goes on where it was.
export function musicOn(on) {
  musicHere = on;
  document.documentElement.dataset.music = on ? 'on' : 'off'; // for the tests
  setVolume(volume);
}

function fetchClip(id) {
  if (!buffers.has(id)) {
    const loading = fetch(new URL(`../audio/${id}.aac`, import.meta.url))
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`${id}: ${r.status}`))))
      .then((data) => new Promise((ok, no) => ctx.decodeAudioData(data, ok, no)));
    loading.catch(() => buffers.delete(id)); // a lost connection: try again next time
    buffers.set(id, loading);
  }
  return buffers.get(id);
}
export const prepare = (ids) => ctx && ids.forEach((id) => fetchClip(id).catch(() => {}));

export function hush() {
  current?.stop();
  current = null;
  duck?.gain.setTargetAtTime(1, ctx.currentTime, 0.3);
}

const GAP = 250; // between two clips: the ear needs it to tell them apart

// Says the clips one after another, with a short rest between them. A new sentence always cuts the one before it.
// Resolves to true when everything was said, false when it was cut.
// Without sound the game goes on: the same words are written on the screen.
export async function say(...ids) {
  hush();
  document.documentElement.dataset.saying = ids.join(' '); // for the tests
  if (!ctx) return true;
  let source = null;
  const mine = { cut: false, stop() { this.cut = true; source?.stop(); } };
  current = mine;
  duck.gain.setTargetAtTime(0.25, ctx.currentTime, 0.08);
  for (const [i, id] of ids.entries()) {
    if (!CLIPS[id]) throw new Error(`no clip ${id}`);
    if (i) await new Promise((r) => setTimeout(r, GAP));
    const buffer = await fetchClip(id).catch(() => null);
    if (mine.cut) return false;
    if (!buffer) continue;
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(voiceOut);
    await new Promise((done) => {
      source.onended = done;
      source.start();
    });
    if (mine.cut) return false;
  }
  if (current === mine) hush();
  return true;
}

// ---- Music: a slow music box, written for this game. ----
const BEAT = 0.62;
// Notes of the scale over C: 0 is C5. null is a rest. One entry is one beat.
const TUNE = [
  4, null, 2, 4, 7, null, 4, null, 9, null, 7, 4, 2, null, null, null,
  4, null, 2, 0, 2, null, 4, null, 2, null, 0, -3, 0, null, null, null,
  7, null, 9, 7, 12, null, 9, null, 7, null, 4, 7, 9, null, null, null,
  7, null, 4, 2, 4, null, 2, null, 0, null, -3, 2, 0, null, null, null,
];
const BASS = [-24, -15, -19, -17, -24, -15, -17, -24, -15, -19, -24, -19, -24, -15, -17, -24];
let nextNote = 0;
let beat = 0;

const hz = (n) => 523.25 * 2 ** (n / 12);
function bell(pitch, at, loud, long) {
  for (const [times, part] of [[1, 1], [2, 0.25], [3.01, 0.08]]) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = pitch * times;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(loud * part, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, at + long / times ** 0.5);
    o.connect(g).connect(duck);
    o.start(at);
    o.stop(at + long + 0.05);
  }
}
function playAhead() {
  if (ctx.state !== 'running') return;
  if (nextNote < ctx.currentTime) nextNote = ctx.currentTime + 0.05; // the page slept
  while (nextNote < ctx.currentTime + 0.6) {
    if (volume.music > 0) {
      const note = TUNE[beat % TUNE.length];
      if (note !== null) bell(hz(note), nextNote, 0.16, 1.9);
      if (beat % 4 === 0) bell(hz(BASS[(beat / 4) % BASS.length]), nextNote, 0.2, 2.6);
      if (beat % 4 === 2) bell(hz(BASS[((beat - 2) / 4) % BASS.length] + 12), nextNote, 0.07, 1.6);
    }
    nextNote += BEAT;
    beat++;
  }
}

// A soft "plink" for a right answer: no sound of failure anywhere.
export function chime() {
  if (!ctx || !volume.voice) return;
  [0, 4, 7].forEach((n, i) => bell(hz(n + 12), ctx.currentTime + i * 0.09, 0.14, 0.9));
}
