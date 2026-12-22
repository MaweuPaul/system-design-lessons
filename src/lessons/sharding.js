// 1,800 requests a second; each database handles 1,000 at 10 ms of work.
const load = (n, popular = 0) => {
  const busy = (1800 * popular + (1800 * (1 - popular)) / n) / 1000, full = busy >= 1;
  return {busy, full, time: [['Request', 40], ['Pick shard', 1], [full ? 'Line, still growing' : 'Line', full ? 900 : Math.round((10 * busy) / (1 - busy)), 1], ['Work', 10], ['Reply', 40]]};
};
const ask = n => ['you', 'api', `Orders of customer ${n}`, 'ask'], reply = ['api', 'you', 'Here are the orders', 'reply'];
const one = (n, s) => [ask(n), ['api', s, `Customer ${n} lives here`, 'ask'], [s, 'api', '3 orders', 'reply'], reply];

export default {
  id: 'shard', name: 'Sharding', title: 'When the data no longer fits',
  intro: 'Read copies help readers, but every change still lands on one database. At some point you have to split the data itself.',
  max: 991, wait: 'The customer has waited',
  nodes: {you: ['Customers', 'sw', 'crowd'], api: ['Shop server', 'c', 'rack'], a: ['Shard 1', 'ne', 'disk'], b: ['Shard 2', 'se', 'disk'], c: ['Shard 3', 'e', 'disk']},
  links: [['you', 'api'], ['api', 'a'], ['api', 'b'], ['api', 'c']],
  lab: {
    controls: [['n', 'Number of shards', 1, 3, 1, 2, ''], ['pop', 'Traffic from one huge customer', 0, 60, 5, 0, '%']],
    run: v => { const r = load(v.n, v.pop / 100); return {time: r.time, flow: ['a', 'b', 'c'].slice(0, v.n).flatMap((s, i) => (i === 0 && v.pop > 20 ? [['you', 'api', 'The huge customer', 'rush'], ['api', s, 'All of it goes here', 'rush']] : one(i + 1, s))), say: r.full ? 'The busiest shard gets more than it can handle, so its line never ends.' : `The busiest shard is ${Math.round(r.busy * 100)}% busy.`}; },
  },
  steps: [
    {t: 'One database is full', b: 'The shop now gets 1,800 requests a second, many of them changes. The database manages 1,000. Read copies cannot help with changes, so the line keeps growing.', n: 'Splitting data makes everything harder afterwards. Try indexes, caching, read copies and a bigger machine first.', flow: [['you', 'api', '1,800 requests a second', 'rush'], ['api', 'a', 'All of them', 'rush']], time: load(1).time},
    {t: 'Split by customer', b: 'Each customer’s orders go to one of three databases, called shards. The customer number decides which. Every shard now does a third of the work.', n: 'The value that decides is the shard key. Changing it later usually means moving all the data, so take your time over it.', flow: [...one(1, 'a'), ...one(2, 'b'), ...one(3, 'c')], time: load(3).time},
    {t: 'A bad key ruins it', b: 'Suppose you split by month instead. Every new order belongs to this month, so one shard does all the work while the others sit idle.', n: 'A good key has many different values, never changes and spreads the work evenly. Dates and counters that only go up are poor choices.', flow: [['you', 'api', 'New orders, all this month', 'rush'], ['api', 'c', 'December goes here', 'rush']], time: load(1).time},
    {t: 'Some questions need everyone', b: 'Asking for one customer’s orders touches one shard. Asking for today’s best seller touches all three, and the answer is only as fast as the slowest.', n: 'Choose the key to match your most common question. Keep a separate summary for the others.', flow: [['you', 'api', 'What is the best seller?', 'ask'], ['api', 'a', 'Count yours', 'ask'], ['api', 'b', 'Count yours', 'ask'], ['api', 'c', 'Count yours', 'slow'], ['c', 'api', 'Here is my count', 'reply'], ['api', 'you', 'The lamp', 'reply']], time: [['Request', 40], ['Slowest of 3 shards', 90, 1], ['Combine', 5], ['Reply', 40]]},
    {t: 'What if one customer is huge?', b: 'One company places more than half of all orders. The key is fine, but that customer’s shard drowns while the others are calm.', n: 'This is a hot shard. You can give the giant its own shard, or add a second value to the key so its orders spread out.', flow: [['you', 'api', 'The huge customer', 'rush'], ['api', 'a', 'All of it goes here', 'rush'], ...one(2, 'b')], time: load(3, 0.55).time},
    {t: 'Try it yourself', b: 'Add shards until the line disappears. Then let one customer grow.', n: 'More shards fix a busy shop. They do not fix one very busy customer.', lab: 1},
  ],
};
