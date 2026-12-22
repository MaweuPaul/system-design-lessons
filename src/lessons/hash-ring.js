const find = (item, s) => [['you', 'ring', `Who has ${item}?`, 'ask'], ['ring', s, `${item} is yours`, 'ask'], [s, 'you', 'Here it is', 'reply']].slice(0, 2);
const moved = p => (p ? [['Moved', p, 1]] : []);

export default {
  id: 'ring', name: 'Consistent hashing', title: 'Adding a machine without chaos',
  intro: 'You have three caches and need a fourth. Do it the obvious way and three quarters of everything ends up in the wrong place.',
  max: 100, unit: '%', wait: 'Items that had to move', foot: 'Shares are averages. Real ones vary a little.',
  nodes: {you: ['Shop server', 'sw', 'rack'], ring: ['Key ring', 'c', 'turntable', 'ring'], d: ['Cache D (new)', 'nw', 'chip'], a: ['Cache A', 'ne', 'chip'], b: ['Cache B', 'se', 'chip'], c: ['Cache C', 'e', 'chip']},
  links: [['you', 'ring'], ['d', 'ring'], ['ring', 'a'], ['ring', 'b'], ['ring', 'c']],
  lab: {
    controls: [['n', 'Caches before adding one', 2, 50, 1, 3, ''], ['on', 'Use a ring', false]],
    run: v => { const p = Math.round((100 * (v.on ? 1 : v.n)) / (v.n + 1)); return {time: moved(p), flow: [['a', 'ring', v.on ? 'A few items' : 'Nearly everything', v.on ? 'ask' : 'rush'], ['ring', 'd', 'Now yours', v.on ? 'ask' : 'rush']], say: `Going from ${v.n} to ${v.n + 1} caches moves about ${p}% of the items.`}; },
  },
  steps: [
    {t: 'Divide and take the remainder', b: 'With three caches, turn each item’s name into a number, divide by 3 and look at the remainder: 0, 1 or 2. That tells you which cache has it, with no list to keep.', n: 'Turning a name into a steady, random-looking number is called hashing. The same name always gives the same number.', flow: [...find('Lamp', 'a'), ...find('Chair', 'b'), ...find('Rug', 'c')], time: []},
    {t: 'Then you add a fourth', b: 'Now you divide by 4, and nearly every remainder changes. About 75% of the items are suddenly looked for in the wrong cache. They all miss, and the database takes the full load.', n: 'With 100 caches it would be about 99%. The more machines you have, the worse this gets.', flow: [['a', 'ring', 'Wrong place now', 'rush'], ['b', 'ring', 'Wrong place now', 'rush'], ['ring', 'd', 'Reshuffle everything', 'rush']], time: moved(75)},
    {t: 'Put them on a ring', b: 'Picture a clock face. Each cache gets a spot on it, and so does each item. An item belongs to the first cache you meet going clockwise. A new cache takes over only the stretch just before it.', n: 'This is consistent hashing. Going from three to four caches moves about 25%, which is just the new one’s fair share.', flow: [['a', 'ring', 'Hand over a stretch', 'ask'], ['ring', 'd', 'These are yours now', 'ask'], ...find('Lamp', 'd')], time: moved(25)},
    {t: 'Give each cache many spots', b: 'With one spot each, some stretches are long and some are short, so the work is uneven. Give every cache a hundred small spots around the ring and the differences even out.', n: 'These are called virtual nodes. A newcomer then takes a little from everybody instead of a lot from one neighbour.', flow: [['a', 'ring', 'A few from me', 'ask'], ['b', 'ring', 'A few from me', 'ask'], ['c', 'ring', 'A few from me', 'ask'], ['ring', 'd', 'Your fair share', 'ask']], time: moved(25)},
    {t: 'When a machine dies', b: 'Cache C fails. Only its own quarter needs a new home, and thanks to the many small spots it is shared among all the others.', n: 'Without the small spots, one neighbour would receive the whole load and might be the next to fall.', flow: [['ring', 'c', 'Are you there?', 'slow'], ['c', 'ring', 'No answer', 'fail'], ['ring', 'a', 'Take some of these', 'ask'], ['ring', 'b', 'Take some of these', 'ask'], ['ring', 'd', 'Take some of these', 'ask']], time: moved(25)},
    {t: 'What if one item is famous?', b: 'Everyone wants the same lamp. The ring spreads different items, but one item still lives in one cache, and that cache is swamped.', n: 'Keep several copies of a famous item under slightly different names, or hold it for a second in each server’s own memory.', flow: [['you', 'ring', 'The famous lamp', 'rush'], ['ring', 'a', 'Everyone wants this', 'rush']], time: []},
    {t: 'Try it yourself', b: 'Start with more caches, with and without the ring.', n: 'Without a ring, growth hurts more as you get bigger. With one, it hurts less.', lab: 1},
  ],
};
