const DAY = 86400, rate = n => Math.round(n / DAY);
const visit = ['all', 'web', '10 million pages a day', 'ask'];

export default {
  id: 'napkin', name: 'Sums on a napkin', title: 'How big will it be, roughly?',
  intro: 'Before you draw a single machine, do a few quick sums. Five minutes with a napkin can save months of work.',
  max: 600, unit: '', wait: 'Pages every second', foot: 'Example: a shop with a million visitors a day.',
  nodes: {you: ['You, with a pen', 'sw', 'crowd', 'developers'], nap: ['The napkin', 'c', 'paper', 'estimate'], all: ['Visitors', 'nw', 'crowd'], web: ['Web servers', 'ne', 'rack'], store: ['Photo storage', 'e', 'crate'], mem: ['Memory', 'se', 'chip']},
  links: [['you', 'nap'], ['all', 'web'], ['nap', 'web'], ['nap', 'store'], ['nap', 'mem'], ['web', 'store']],
  lab: {
    controls: [['mil', 'Visitors a day, in millions', 1, 100, 1, 1, ''], ['pages', 'Pages each', 1, 50, 1, 10, ''], ['peak', 'Busiest hour, times normal', 1, 10, 1, 3, '×'], ['one', 'Pages one server can do a second', 50, 1000, 50, 100, '']],
    run: v => { const mean = rate(v.mil * 1e6 * v.pages), top = mean * v.peak, n = Math.ceil(top / v.one);
      return {time: [['On average', mean], ['Extra when busy', top - mean, v.peak > 1 ? 1 : 0]], flow: [['all', 'web', `${top.toLocaleString('en')} a second`, v.peak > 1 ? 'rush' : 'ask'], ['nap', 'web', `${n.toLocaleString('en')} ${n === 1 ? 'server' : 'servers'}`, 'reply']], say: `${v.mil} million × ${v.pages} ÷ 86,400 is about ${mean.toLocaleString('en')} a second, and ${top.toLocaleString('en')} when busy. That needs ${n.toLocaleString('en')} ${n === 1 ? 'server' : 'servers'}, and one spare.`}; },
  },
  steps: [
    {t: 'Close enough is good enough', b: 'You do not need the exact number. You need to know: is it ten, a thousand, or a million? Each of those leads to a different drawing.', n: 'Round boldly. A day has 86,400 seconds. Call it 100,000 when you do it in your head.', flow: [['you', 'nap', 'Ten? A thousand?', 'ask'], ['nap', 'you', 'About a hundred', 'reply']], time: []},
    {t: 'From a day to a second', b: 'A million people look at ten pages each. That is ten million pages a day. Divide by 86,400 seconds: about 116 pages every second.', n: 'A million a day sounds huge. Per second it is only about twelve.', flow: [visit, ['nap', 'web', '116 a second', 'reply']], time: [['On average', rate(1e7)]]},
    {t: 'People do not come evenly', b: 'At night it is quiet, and in the evening everybody comes. Guess that the busiest hour is three times the average. So plan for about 350 a second.', n: 'Always plan for the busy hour, never for the average.', flow: [['all', 'web', 'Everyone at 8 pm', 'rush'], ['nap', 'web', '348 a second', 'reply']], time: [['On average', 116], ['Extra when busy', 232, 1]]},
    {t: 'How many servers?', b: 'You measured that one server can do 100 pages a second. For 348 you need four. Add one more, so that one may break.', n: 'Measure one real server. Guessing this number is where napkins go wrong.', flow: [['nap', 'web', '4 servers and a spare', 'ask'], ['all', 'web', '348 a second', 'rush'], ['web', 'all', 'All served', 'reply']], time: [['On average', 116], ['Extra when busy', 232, 1]]},
    {t: 'How much will you keep?', b: 'People add 100,000 photos a day, of 2 MB each. That is 200 GB a day, and 73 TB after a year. It will not fit on one disk of a normal server.', n: 'Think in years. And count the extra copies too: three copies make it 219 TB.', flow: [['all', 'web', '100,000 photos', 'ask'], ['web', 'store', '200 GB a day', 'slow'], ['nap', 'store', '73 TB a year', 'reply']], time: []},
    {t: 'Near is quick, far is slow', b: 'Some times are worth knowing. Finding something in memory: 100 nanoseconds. A trip to the next server and back: half a millisecond. That is 5,000 times longer.', n: 'The old, famous list of these numbers is still useful. Trust the differences, not the digits.', flow: [['nap', 'mem', 'In memory: 0.0001 ms', 'ask'], ['mem', 'nap', 'Here', 'reply'], ['nap', 'web', 'Next server: 0.5 ms', 'slow']], time: []},
    {t: 'What the napkin tells you', b: 'The pages need a handful of servers: easy. The photos grow without end: that is the hard part. Now you know where to spend your thinking.', n: 'Write your guesses next to the sums. When a guess turns out wrong, you can redo it in a minute.', flow: [['nap', 'web', 'Easy', 'reply'], ['nap', 'store', 'Think about this one', 'slow'], ['nap', 'you', 'Start with the photos', 'reply']], time: []},
    {t: 'Try it yourself', b: 'Change the visitors, the pages and the busy hour. How many servers would you need?', n: 'Look for the number that changes the answer most. That is the one to check.', lab: 1},
  ],
};
