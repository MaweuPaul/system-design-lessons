const small = ['ci', 'unit', '1,000 small checks', 'ask'], mid = ['ci', 'part', '100 middle checks', 'ask'], big = ['ci', 'full', '20 long walks', 'ask'];
const send = ['dev', 'ci', 'My change', 'ask'];

export default {
  id: 'test', name: 'Checking before you ship', title: 'How do you know it still works?',
  intro: 'You change one line in the basket. Is the rest of the shop still fine? Nobody can click through everything by hand, every time.',
  max: 90, unit: ' min', wait: 'Waiting for the answer', foot: 'Example: a small check takes 5 ms, a middle one 1 second and a long one 30 seconds.',
  nodes: {dev: ['You', 'sw', 'crowd', 'developers'], ci: ['Checking machine', 'c', 'gate', 'checks'], unit: ['Small checks', 'nw', 'cards', 'smallcheck'], part: ['With a real database', 'ne', 'disk'], full: ['The whole shop', 'e', 'screen'], live: ['Live shop', 'se', 'rack']},
  links: [['dev', 'ci'], ['ci', 'unit'], ['ci', 'part'], ['ci', 'full'], ['ci', 'live'], ['dev', 'full']],
  lab: {
    controls: [['s', 'Small checks', 0, 5000, 100, 1000, ''], ['m', 'With a real database', 0, 600, 20, 100, ''], ['l', 'Through the whole shop', 0, 200, 10, 20, ''], ['side', 'Machines side by side', 1, 10, 1, 1, '']],
    run: v => { const t = [v.s * 5, v.m * 1000, v.l * 30000].map(x => +(x / 60000 / v.side).toFixed(1)), all = +(t[0] + t[1] + t[2]).toFixed(1);
      return {time: [['Small', t[0]], ['Middle', t[1]], ['Long', t[2], t[2] > 10 ? 1 : 0]], flow: [send, ...(v.s ? [['ci', 'unit', `${v.s.toLocaleString('en')} small`, 'ask']] : []), ...(v.m ? [['ci', 'part', `${v.m} middle`, 'ask']] : []), ...(v.l ? [['ci', 'full', `${v.l} long`, v.l > 50 ? 'slow' : 'ask']] : []), ['ci', 'dev', 'All fine', 'reply']],
        say: !v.s && !v.m && !v.l ? 'Very quick. You have checked nothing at all.' : `${all} minutes. ${all > 15 ? 'So long that people start to skip it.' : v.l ? 'Short enough to wait for.' : 'Quick, but nobody has tried the shop as a customer would.'}`}; },
  },
  steps: [
    {t: 'Clicking through by hand', b: 'You open the shop, search, fill the basket, pay. It takes 45 minutes, and tomorrow you have to do it again. So one day you skip it.', n: 'People are good at finding strange things. They are bad at doing the same thing 200 times.', flow: [['dev', 'full', 'Search', 'ask'], ['dev', 'full', 'Basket', 'ask'], ['dev', 'full', 'Pay', 'ask'], ['full', 'dev', 'Looks fine', 'slow']], time: [['By hand', 45, 1]]},
    {t: 'Small checks', b: 'Write a tiny program that asks: do two lamps at 20 cost 40? It tests one piece alone and takes a few milliseconds. A thousand of them take five seconds.', n: 'These are unit tests. When one fails, you know exactly where to look.', flow: [send, small, ['unit', 'ci', 'All fine', 'reply'], ['ci', 'dev', 'All fine', 'reply']], time: [['Small', 0.1]]},
    {t: 'Do the pieces fit?', b: 'Each piece is fine alone. But the basket saves the price as text, and the database wants a number. Only a check with a real database finds this.', n: 'These are integration tests. They are slower, so write fewer.', flow: [send, mid, ['part', 'ci', 'A price is not a word', 'fail'], ['ci', 'dev', 'Look here', 'fail']], time: [['Small', 0.1], ['Middle', 1.7]]},
    {t: 'Walk through like a customer', b: 'A program opens the real page, clicks, pays with a test card and looks for “Thank you”. This is the closest to real life, and the slowest.', n: 'These are end-to-end tests. Keep them for the few paths that earn your money.', flow: [send, big, ['full', 'ci', 'Thank you', 'reply'], ['ci', 'dev', 'All fine', 'reply']], time: [['Small', 0.1], ['Middle', 1.7], ['Long', 10]]},
    {t: 'Many small, few long', b: 'So build a pyramid: many small checks at the bottom, some middle ones, a few long walks at the top. Turned upside down, it takes ages and breaks all the time.', n: 'A bug found by a long walk? Add a small check for it, so it is caught early next time.', flow: [send, small, ['unit', 'ci', 'Fine', 'reply'], mid, ['part', 'ci', 'Fine', 'reply'], big, ['full', 'ci', 'Fine', 'reply']], time: [['Small', 0.1], ['Middle', 1.7], ['Long', 10]]},
    {t: 'The check that lies', b: 'Yesterday it failed, today it passes, and nobody changed anything. Such a check is called flaky. Soon people say “just run it again”, also when the bug is real.', n: 'It happens to the best. In 2016 Google wrote that almost 16% of its tests were flaky to some degree.', flow: [send, big, ['full', 'ci', 'Failed', 'fail'], ['ci', 'full', 'Again?', 'ask'], ['full', 'ci', 'Fine', 'slow']], time: [['First try', 11.8], ['Once more', 11.8, 1]]},
    {t: 'Every change, by itself', b: 'A machine does all of this for every change, quick checks first. If one fails, it stops, and nothing goes live. If all pass, the change may move on.', n: 'This is continuous integration, or CI. Small changes, often: then you know what broke it.', flow: [send, small, mid, big, ['full', 'ci', 'Fine', 'reply'], ['ci', 'live', 'You may go', 'reply']], time: [['Small', 0.1], ['Middle', 1.7], ['Long', 10]]},
    {t: 'Try it yourself', b: 'Build your own pyramid. Then try 200 long walks, and add machines.', n: 'Aim for an answer before your coffee is ready.', lab: 1},
  ],
};
