const visit = (s, n) => [
  ['you', 'lb', `Visitor ${n}`, 'ask'],
  ['lb', s, `Visitor ${n}, over to you`, 'ask'],
  [s, 'lb', 'Page ready', 'reply'],
  ['lb', 'you', 'Here is your page', 'reply'],
];
const lineT = (rate, n) => {
  const each = rate / n,
    full = each >= 100;
  return [
    ['Request', 40],
    ['Balancer', 1],
    [full ? 'Line, still growing' : 'Line', full ? 3000 : Math.round((10 * each) / (100 - each)), 1],
    ['Work', 10],
    ['Reply', 40],
  ];
};

export default {
  id: 'balance',
  name: 'Load balancing',
  title: 'How a shop survives a sale',
  intro: 'One server is fine until everyone arrives at once. Share the visitors out and watch the line shrink.',
  max: 281,
  wait: 'Average wait',
  nodes: {
    you: ['Visitors', 'sw', 'crowd'],
    lb: ['Load balancer', 'c', 'turntable'],
    a: ['Server A', 'ne', 'rack'],
    b: ['Server B', 'se', 'rack'],
    c: ['Server C', 'e', 'rack'],
  },
  links: [
    ['you', 'lb'],
    ['lb', 'a'],
    ['lb', 'b'],
    ['lb', 'c'],
  ],
  lab: {
    controls: [
      ['rate', 'Visitors each second', 20, 280, 10, 150, ''],
      ['n', 'Servers running', 1, 3, 1, 2, ''],
    ],
    run: v => {
      const p = Math.round(v.rate / v.n);
      return {
        time: lineT(v.rate, v.n),
        flow: ['a', 'b', 'c'].slice(0, v.n).flatMap((s, i) => visit(s, i + 1)),
        say:
          p >= 100
            ? `Each server gets ${p} visitors a second but can serve only 100. The line grows until visitors give up; 3,000 ms is just where this bar stops.`
            : `Each server is ${p}% busy.`,
      };
    },
  },
  steps: [
    {
      t: 'A quiet day, one server',
      b: 'Fifty people a second visit the shop. Server A needs 10 ms for each, so it can serve 100 a second. It is half busy and the line is short.',
      n: 'The load balancer is the shop’s front door. Visitors only ever know its address.',
      flow: visit('a', 1),
      time: lineT(50, 1),
    },
    {
      t: 'The sale begins',
      b: 'Now 95 people arrive each second. The server can still keep up on paper, but visitors arrive in clumps and the average line grows from 10 ms to 190 ms.',
      n: 'Waiting climbs steeply as a server nears 100% busy. Plan to run well below that.',
      flow: [
        ['you', 'lb', '95 visitors a second', 'rush'],
        ['lb', 'a', 'All of them to server A', 'rush'],
        ['a', 'lb', 'Page ready, after a line', 'reply'],
        ['lb', 'you', 'Here is your page', 'reply'],
      ],
      time: lineT(95, 1),
    },
    {
      t: 'Add two more servers',
      b: 'The load balancer hands each new visitor to the next server in turn. Each one is now about a third busy, and the line almost disappears.',
      n: 'Taking turns is called round robin. If some requests are much heavier, send each one to the least busy server.',
      flow: [...visit('a', 1), ...visit('b', 2), ...visit('c', 3)],
      time: lineT(95, 3),
    },
    {
      t: 'Server A stops answering',
      b: 'The load balancer checks on every server every few seconds. Server A misses several checks in a row, so it is taken out of the rotation.',
      n: 'Wait for a few missed checks. Reacting to a single one would remove healthy servers over a brief hiccup.',
      flow: [
        ['lb', 'a', 'Are you well?', 'slow'],
        ['a', 'lb', 'No answer', 'fail'],
        ['lb', 'b', 'Are you well?', 'ask'],
        ['b', 'lb', 'Yes', 'reply'],
        ['lb', 'c', 'Are you well?', 'ask'],
        ['c', 'lb', 'Yes', 'reply'],
      ],
      time: [],
    },
    {
      t: 'The others take over',
      b: 'Servers B and C share the visitors. Each is just under half busy, and the average wait rises by only 4 ms.',
      n: 'Keep enough spare room to lose one server at your busiest hour.',
      flow: [...visit('b', 1), ...visit('c', 2)],
      time: lineT(95, 2),
    },
    {
      t: 'What if the basket disappears?',
      b: 'A shopper adds a lamp and server A remembers it in its own memory. Their next click lands on server B, which has never heard of the basket.',
      n: 'Keep baskets and sign-ins in a store that all servers share. Then any server can answer any visitor.',
      flow: [
        ['you', 'lb', 'Add a lamp to my basket', 'ask'],
        ['lb', 'a', 'Add a lamp', 'ask'],
        ['a', 'lb', 'Basket: 1 lamp', 'reply'],
        ['you', 'lb', 'Show my basket', 'ask'],
        ['lb', 'b', 'Show the basket', 'ask'],
        ['b', 'lb', 'Basket is empty', 'fail'],
      ],
      time: lineT(95, 3),
    },
    {
      t: 'Try it yourself',
      b: 'Set the size of the crowd and the number of servers. Find the point where the line takes off.',
      n: 'More servers help only while the servers are the limit. If they all wait on one database, that is the next thing to fix.',
      lab: 1,
    },
  ],
};
