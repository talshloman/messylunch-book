// English by ear: words to hear and to see, never to read. No letters here on purpose: the
// school teaches reading in Hebrew first (docs/grade2-plan.md). Hebrew words that sound
// almost the same (banana, lemon) come in on purpose too: an easy start.
// Nothing is imported here: narration.js, questions.js and lesson.js all use this list.

// id: what is said. `ipa`: its sounds, American. They are a must: given the word, the reader
// spells it out ("R, E, D"). `like`: the letter of a drawing the game already has (pictures.js).
export const WORDS = {
  red: { say: 'Red.', ipa: 'ɹˈɛd' }, blue: { say: 'Blue.', ipa: 'blˈuː' }, green: { say: 'Green.', ipa: 'ɡɹˈiːn' }, yellow: { say: 'Yellow.', ipa: 'jˈɛloʊ' },
  cat: { say: 'Cat.', ipa: 'kˈæt', like: 'ח' }, dog: { say: 'Dog.', ipa: 'dˈɔːɡ', like: 'כ' }, fish: { say: 'Fish.', ipa: 'fˈɪʃ', like: 'ד' }, bird: { say: 'Bird.', ipa: 'bˈɜːd', like: 'צ' },
  one: { say: 'One.', ipa: 'wˈʌn' }, two: { say: 'Two.', ipa: 'tˈuː' }, three: { say: 'Three.', ipa: 'θɹˈiː' }, four: { say: 'Four.', ipa: 'fˈoːɹ' }, five: { say: 'Five.', ipa: 'fˈaɪv' },
  six: { say: 'Six.', ipa: 'sˈɪks' }, seven: { say: 'Seven.', ipa: 'sˈɛvən' }, eight: { say: 'Eight.', ipa: 'ˈeɪt' }, nine: { say: 'Nine.', ipa: 'nˈaɪn' }, ten: { say: 'Ten.', ipa: 'tˈɛn' },
  eleven: { say: 'Eleven.', ipa: 'ɪlˈɛvən' }, twelve: { say: 'Twelve.', ipa: 'twˈɛlv' }, thirteen: { say: 'Thirteen.', ipa: 'θˌɜːtˈiːn' }, fourteen: { say: 'Fourteen.', ipa: 'fˌoːɹtˈiːn' }, fifteen: { say: 'Fifteen.', ipa: 'fˌɪftˈiːn' },
  sixteen: { say: 'Sixteen.', ipa: 'sˌɪkstˈiːn' }, seventeen: { say: 'Seventeen.', ipa: 'sˌɛvəntˈiːn' }, eighteen: { say: 'Eighteen.', ipa: 'ˌeɪtˈiːn' }, nineteen: { say: 'Nineteen.', ipa: 'nˌaɪntˈiːn' }, twenty: { say: 'Twenty.', ipa: 'twˈɛnti' },
  banana: { say: 'Banana.', ipa: 'bənˈænə', like: 'ב' }, lemon: { say: 'Lemon.', ipa: 'lˈɛmən', like: 'ל' }, water: { say: 'Water.', ipa: 'wˈɔːɾɚ', like: 'מ' }, strawberry: { say: 'Strawberry.', ipa: 'stɹˈɔːbɛɹi', like: 'ת' },
  jump: { say: 'Jump!', ipa: 'ʤˈʌmp' }, sit: { say: 'Sit down.', ipa: 'sˈɪt dˈaʊn' }, stand: { say: 'Stand up.', ipa: 'stˈænd ˈʌp' }, stop: { say: 'Stop!', ipa: 'stˈɑːp' },
};
export const COLORS = { red: '#e8453c', blue: '#3f8fe0', green: '#4fae57', yellow: '#ffd23f' };
// Things that are said with a colour: a red cat, a blue fish.
export const PAINTED = ['cat', 'fish', 'bird'];

// one to twenty, in order: the place in the list and one more is the number.
export const NUMBERS = Object.keys(WORDS).slice(Object.keys(WORDS).indexOf('one'), Object.keys(WORDS).indexOf('twenty') + 1);

// The topics, in the order they are taught. Each is one lesson: four words, or ten numbers,
// which the child already knows in Hebrew.
export const TOPICS = {
  Colors: ['red', 'blue', 'green', 'yellow'],
  Animals: ['cat', 'dog', 'fish', 'bird'],
  Numbers: NUMBERS.slice(0, 10),
  Teens: NUMBERS.slice(10),
  Food: ['banana', 'lemon', 'water', 'strawberry'],
  Actions: ['jump', 'sit', 'stand', 'stop'],
};
// Two words together: 'red:cat'.
export const COUPLES = Object.keys(COLORS).flatMap((c) => PAINTED.map((t) => `${c}:${t}`));

// The clip of a word, or of two words together.
export const clipOf = (id) => `say${id.split(':').map((w) => w[0].toUpperCase() + w.slice(1)).join('')}`;
export const ENGLISH_CLIPS = Object.fromEntries([
  ...Object.entries(WORDS).map(([id, { say, ipa }]) => [clipOf(id), { text: say, voice: 'english', ipa: ipa + say.at(-1) }]),
  ...COUPLES.map((id) => [clipOf(id), { text: `A ${id.replace(':', ' ')}.`, voice: 'english', ipa: `ɐ ${id.split(':').map((w) => WORDS[w].ipa).join(' ')}.` }]),
]);
