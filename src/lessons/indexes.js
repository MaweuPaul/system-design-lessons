const open = ['you', 'api', 'Show order 1042', 'ask'], shown = ['api', 'you', 'Here is order 1042', 'reply'];
const scan = [['api', 'db', 'Check all 1,000,000 rows', 'slow'], ['db', 'api', 'Found it', 'reply']];
const lookup = [['api', 'idx', 'Where is 1042?', 'ask'], ['idx', 'db', 'Go straight to its row', 'ask'], ['db', 'api', 'Found it', 'reply']];
const scanTime = (ms = 800) => [['Request', 40], ['Read every row', ms, 1], ['Reply', 40]];
const lookupTime = [['Request', 40], ['Search index', 1], ['Fetch row', 1], ['Reply', 40]];

export default {
  id: 'index', name: 'Database indexes', title: 'Finding one order in a million',
  intro: 'The same question can take 800 ms or 2 ms. The difference is whether the database knows where to look.',
  max: 880, wait: 'The visitor has waited',
  nodes: {you: ['Your browser', 'sw', 'screen'], api: ['Shop server', 'c', 'rack'], idx: ['Index', 'ne', 'cards'], db: ['Orders table', 'se', 'disk']},
  links: [['you', 'api'], ['api', 'idx'], ['idx', 'db'], ['api', 'db']],
  lab: {
    controls: [['rows', 'Orders in the table', 10000, 5000000, 10000, 1000000, ''], ['on', 'Use an index', false]],
    run: v => ({
      time: v.on ? lookupTime : scanTime(Math.round(v.rows / 1250)),
      flow: v.on ? [open, ...lookup, shown] : [open, ['api', 'db', `Check all ${v.rows.toLocaleString('en')} rows`, 'slow'], scan[1], shown],
      say: v.on ? `At most about ${Math.ceil(Math.log2(v.rows))} comparisons to find the order.` : `${v.rows.toLocaleString('en')} rows read to find one order.`,
    }),
  },
  steps: [
    {t: 'The database reads everything', b: 'You open order 1042. With nothing to guide it, the database checks every one of a million rows to be sure it has found the right one.', n: 'This is called a full table scan. It goes unnoticed in testing, where the table is tiny, and hurts once the shop is busy.', flow: [open, ...scan, shown], time: scanTime()},
    {t: 'Add an index', b: 'An index is a sorted list of order numbers, each pointing to its row. Because it is sorted, every comparison rules out half of what is left. About 20 are enough for a million orders.', n: 'The index lives inside the database. It is drawn separately here so you can see it working.', flow: [open, ...lookup, shown], time: lookupTime},
    {t: 'The sorting order matters', b: 'An index sorted by customer and then date finds one customer’s orders at once. Ask it for everyone’s orders from Tuesday and it is little help.', n: 'It works like a phone book: easy to search by surname, useless by first name. Put the column you always search by first.', flow: [['you', 'api', 'All orders from Tuesday', 'ask'], ['api', 'idx', 'Which are from Tuesday?', 'ask'], ['idx', 'api', 'I am sorted by customer', 'fail'], ['api', 'db', 'Check all 1,000,000 rows', 'slow'], ['db', 'api', '2,310 orders', 'reply']], time: scanTime()},
    {t: 'Every index slows down saving', b: 'A new order has to be added to the table and to every index on it. With six indexes, that is seven writes for one order.', n: 'Remove indexes nobody uses. Most databases can tell you how often each one is read.', flow: [['you', 'api', 'Place a new order', 'ask'], ['api', 'db', 'Save the row', 'ask'], ['api', 'idx', 'Update 6 indexes', 'rush'], ['api', 'you', 'Order placed', 'reply']], time: [['Request', 40], ['Save row', 5], ['Update 6 indexes', 12, 1], ['Reply', 40]]},
    {t: 'What if most rows match?', b: 'Someone asks for every order that was not cancelled, which is nearly all of them. Hopping between index and table for each one would be slower, so the database reads the whole table.', n: 'An index pays off when it narrows the search a lot. For big reports, show a page at a time or work the totals out in advance.', flow: [['you', 'api', 'All orders not cancelled', 'ask'], ['api', 'db', 'Read the whole table', 'slow'], ['db', 'api', '950,000 orders', 'rush']], time: scanTime()},
    {t: 'Try it yourself', b: 'Grow the table with the index off, then switch it on and grow it again.', n: 'Without an index the wait grows with the table. With one it barely moves.', lab: 1},
  ],
};
