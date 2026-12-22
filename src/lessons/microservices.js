const open = ['you', 'door', 'Show me the lamp', 'ask'], page = ['door', 'you', 'Lamp page', 'reply'];
const call = (s, q, a) => [['door', s, q, 'ask'], [s, 'door', a, 'reply']];
const all = [...call('prod', 'Name and price?', 'Lamp, $48'), ...call('stock', 'How many left?', '4 left'), ...call('rev', 'Any reviews?', '212 reviews')];
const time = (label, ms, slow = 1) => [['Request', 40], ['Front door', 2], [label, ms, slow], ['Reply', 40]];

export default {
  id: 'micro', name: 'Microservices', title: 'Many small programs, one shop',
  intro: 'Split the app into small services and teams can move freely. In return, everything now happens over a network.',
  max: 232, wait: 'The shopper has waited',
  nodes: {you: ['Shoppers', 'sw', 'crowd'], team: ['Reviews team', 'nw', 'crowd', 'developers'], door: ['Front door', 'c', 'turntable', 'gateway'], prod: ['Products service', 'ne', 'rack', 'service'], rev: ['Reviews service', 'e', 'rack', 'service'], stock: ['Stock service', 'se', 'rack', 'service']},
  links: [['you', 'door'], ['door', 'prod'], ['door', 'rev'], ['door', 'stock'], ['team', 'door']],
  lab: {
    controls: [['n', 'Calls needed for one page', 1, 30, 1, 6, ''], ['par', 'Make the calls at the same time', false]],
    run: v => ({time: time(v.par ? 'Slowest call' : `${v.n} calls in turn`, v.par ? 5 : v.n * 5), flow: v.par ? [open, ['door', 'prod', 'All asked at once', 'rush'], ['door', 'rev', 'All asked at once', 'rush'], page] : [open, ...all, page], say: v.par ? 'You wait for only one call. This works if no call needs another’s answer.' : `${v.n} ${v.n === 1 ? 'call' : 'calls'} of 5 ms each, one after another.`}),
  },
  steps: [
    {t: 'One service for each job', b: 'Products, stock and reviews each become a small program of their own. A front door receives every request and asks the right services.', n: 'Split by what the business does, such as stock or payments. Do not split by technical layer.', flow: [open, ...all, page], time: time('3 calls in turn', 15)},
    {t: 'Each one owns its data', b: 'The stock service keeps its own records, and nobody else may open them. If you need a number, you ask. So the stock team can reorganise its data without breaking anyone.', n: 'Two services sharing one set of tables are not really separate. Changing one can break the other.', flow: [...call('stock', 'How many left?', '4 left'), ...call('rev', 'Any reviews?', '212 reviews')], time: []},
    {t: 'Teams stop waiting', b: 'The reviews team releases a new version on Tuesday afternoon. Nobody else has to do anything. This independence is the main reason to choose microservices.', n: 'It works only if services keep their promises. If you change an answer’s format, support the old one for a while.', flow: [['team', 'door', 'New reviews version', 'ask'], ['door', 'rev', 'Released', 'ask'], open, page], time: []},
    {t: 'Grow only what is busy', b: 'During a sale, people mostly look at products. You run ten copies of the products service and leave the others alone.', n: 'Services also fit different needs. One may want a lot of memory, another a fast processor.', flow: [['you', 'door', 'Everyone is browsing', 'rush'], ['door', 'prod', 'Ten copies share this', 'rush'], page], time: time('3 calls in turn', 15)},
    {t: 'The price: every call can fail', b: 'A question inside one program takes almost no time. Between services it crosses the network. It is far slower, and sometimes no answer comes back.', n: 'Give each call a time limit, and decide what to show without it. The circuit breaker lesson covers this.', flow: [open, ['door', 'rev', 'Any reviews?', 'slow'], ['rev', 'door', 'No answer', 'fail'], ['door', 'you', 'Lamp page, no reviews', 'reply']], time: time('Gave up on reviews', 150)},
    {t: 'No more saving it all at once', b: 'An order now touches stock, payments and delivery, each with its own data. No single save covers all three, so for a moment they may disagree.', n: 'You will need the outbox and saga lessons here. This is the hardest part of microservices.', flow: [['door', 'stock', 'Take 1 lamp', 'ask'], ['stock', 'door', 'Taken', 'reply'], ['door', 'prod', 'Mark as sold', 'slow'], ['prod', 'door', 'No answer', 'fail']], time: []},
    {t: 'So, which should you choose?', b: 'Start with a well-organised monolith. Split when teams keep getting in each other’s way, or when one part has very different needs. Early on, you do not yet know where the good borders are.', n: 'Martin Fowler noticed that almost all the success stories he had heard began as a monolith that grew too big.', flow: [open, ...all, page], time: time('3 calls in turn', 15)},
    {t: 'Try it yourself', b: 'Raise the number of calls a page needs. Then make them at the same time.', n: 'Many small calls in a row are the classic microservices mistake.', lab: 1},
  ],
};
