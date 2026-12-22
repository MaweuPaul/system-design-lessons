const open = ['you', 'api', 'Show me the lamp', 'ask'];
const product = [['api', 'db', 'Look up the lamp', 'ask'], ['db', 'api', 'Lamp, $48', 'reply']];
const reviews = [['api', 'brk', 'Get the reviews', 'ask'], ['brk', 'rev', 'Get the reviews', 'ask'], ['rev', 'brk', '212 reviews', 'reply'], ['brk', 'api', '212 reviews', 'reply']];
const hang = [['api', 'brk', 'Get the reviews', 'ask'], ['brk', 'rev', 'Hello? Anyone there?', 'slow']];
const full = ['api', 'you', 'Lamp page with reviews', 'reply'], partial = ['api', 'you', 'Lamp page, no reviews', 'reply'];
const refuse = [['api', 'brk', 'Get the reviews', 'ask'], ['brk', 'api', 'Switched off, skip it', 'fail']];
const time = (name, ms, slow) => [['Request', 40], ['Product', 15], [name, ms, slow], ['Reply', 40]];

export default {
  id: 'breaker', name: 'Circuit breakers', title: 'When a helper stops answering',
  intro: 'The reviews are down. That should cost you the reviews, not the whole shop.',
  max: 1095, wait: 'The visitor has waited',
  nodes: {you: ['Your browser', 'sw', 'screen'], api: ['Shop server', 'c', 'rack'], db: ['Product database', 'ne', 'disk'], brk: ['Circuit breaker', 'se', 'switch'], rev: ['Reviews service', 'e', 'rack']},
  links: [['you', 'api'], ['api', 'db'], ['api', 'brk'], ['brk', 'rev']],
  lab: {
    controls: [['limit', 'Give up on reviews after', 100, 5000, 100, 1000, 'ms'], ['down', 'Reviews service is down', true], ['on', 'Circuit breaker on', false]],
    run: v => !v.down ? {time: time('Reviews', 30), flow: [open, ...product, ...reviews, full], say: 'Everything works, so neither setting costs anything.'}
      : v.on ? {time: time('Breaker says no', 1), flow: [open, ...product, ...refuse, partial], say: 'Once the breaker has switched off, nobody waits for the reviews.'}
      : {time: time('Reviews, gave up', v.limit, 1), flow: [open, ...product, ...hang, partial], say: 'Every visitor waits for the full time limit.'},
  },
  steps: [
    {t: 'A page built from two sources', b: 'The lamp’s price comes from the product database. Its reviews come from a separate service. On a good day both answer quickly.', n: 'List what each page depends on, and mark what it could do without. Here the price is essential and the reviews are not.', flow: [open, ...product, ...reviews, full], time: time('Reviews', 30)},
    {t: 'The reviews service hangs', b: 'It accepts the question and never replies. The shop server keeps waiting, and so does the visitor. Soon every worker on the server is stuck waiting for reviews.', n: 'Slow is worse than broken. An error comes back at once, but silence ties everything up.', flow: [open, ...product, ...hang], time: time('Reviews, no answer', 30000, 1)},
    {t: 'Set a time limit', b: 'The server waits one second for the reviews, then sends the page without them. The visitor can still buy the lamp.', n: 'Base the limit on normal behaviour. If reviews usually take 30 ms, one second is already generous.', flow: [open, ...product, ...hang, partial], time: time('Reviews, gave up', 1000, 1)},
    {t: 'Stop asking for a while', b: 'After five failures in a row, the breaker switches off. For the next 30 seconds the server skips the reviews without trying, so nobody pays that second.', n: 'It also gives the struggling service some peace, which is often what it needs to recover.', flow: [open, ...product, ...refuse, partial], time: time('Breaker says no', 1)},
    {t: 'Test the water', b: 'When the 30 seconds are up, the breaker lets a single request through. It works, so the breaker switches back on and reviews return for everyone.', n: 'If the test fails, the breaker stays off for another 30 seconds. Nobody has to wake up and flip it by hand.', flow: [['brk', 'rev', 'Just one test', 'ask'], ['rev', 'brk', '212 reviews', 'reply'], ['brk', 'api', 'Back on', 'reply']], time: []},
    {t: 'What if everyone tries again?', b: 'Without a breaker, each failed request is repeated three times. The service was already struggling, and now it receives four times the traffic.', n: 'Limit repeats, wait longer before each one and add some randomness. Never repeat at every layer, because the numbers multiply.', flow: [open, ...product, ['api', 'brk', 'Get the reviews', 'ask'], ['brk', 'rev', 'Again! Again! Again!', 'rush'], ['rev', 'brk', 'Overwhelmed', 'fail'], partial], time: time('Four tries', 4000, 1)},
    {t: 'Try it yourself', b: 'Shorten the time limit, then switch the breaker on. Bring the service back and see what each one costs.', n: 'You want both. The time limit protects one visitor, and the breaker protects all the ones after.', lab: 1},
  ],
};
