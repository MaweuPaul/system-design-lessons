const T = [
  ['Send order', 40],
  ['Reserve stock', 15],
  ['Charge card', 600, 1],
  ['Save order', 20],
  ['Queue email', 5],
  ['Reply', 40],
];
const ask = ['you', 'api', 'Buy 1 lamp', 'ask'],
  stock = [
    ['api', 'db', 'Hold 1 lamp for this order', 'ask'],
    ['db', 'api', 'Held, 4 left', 'reply'],
  ],
  pay = [
    ['api', 'card', 'Charge $48', 'slow'],
    ['card', 'api', 'Approved', 'reply'],
  ],
  save = [
    ['api', 'db', 'Save order 1042 as paid', 'ask'],
    ['db', 'api', 'Saved', 'reply'],
  ],
  queue = ['api', 'q', 'Email the receipt for 1042', 'ask'],
  done = ['api', 'you', 'Thank you, order 1042', 'reply'],
  mail = [['q', 'mail', 'Next job: receipt for 1042', 'ask']];

export default {
  id: 'buy',
  name: 'An online order',
  title: 'What happens when you press Buy',
  intro: 'Follow one online order through every machine it touches, and see which ones keep you waiting.',
  max: 720,
  wait: 'The shopper has waited',
  nodes: {
    you: ['Your browser', 'sw', 'screen'],
    api: ['Shop server', 'c', 'rack'],
    card: ['Card provider', 'nw', 'card'],
    db: ['Database', 'ne', 'disk'],
    q: ['Queue', 'se', 'list'],
    mail: ['Email worker', 'e', 'mail'],
  },
  links: [
    ['you', 'api'],
    ['card', 'api'],
    ['api', 'db'],
    ['api', 'q'],
    ['api', 'mail'],
    ['q', 'mail'],
  ],
  lab: {
    controls: [
      ['pay', 'Card provider takes', 100, 3000, 100, 600, 'ms'],
      ['bg', 'Send the email in the background', true],
    ],
    run: v => {
      const time = T.map(x => [...x]);
      time[2][1] = v.pay;
      if (!v.bg) time[4] = ['Send email', 900, 1];
      return {
        time,
        flow: [
          ask,
          ...stock,
          ...pay,
          ...save,
          ...(v.bg ? [queue, done, ...mail] : [['api', 'mail', 'Send the receipt and wait', 'slow'], ['mail', 'api', 'Sent', 'reply'], done]),
        ],
      };
    },
  },
  steps: [
    {
      t: 'You press Buy',
      b: 'To you it is one click. Behind it, several machines must agree: is the lamp in stock, will the card be accepted, and who remembers the order?',
      n: 'Watch the bar under the diagram. It grows only while the shopper is staring at a spinner.',
      flow: [],
      time: [],
    },
    {
      t: 'The order reaches the server',
      b: 'Your browser sends the basket to the shop server. The server trusts none of it, so it looks up the price itself in case someone edited the page.',
      n: 'Never accept a price from the browser. Accept a product and a quantity.',
      flow: [ask],
      time: T.slice(0, 1),
    },
    {
      t: 'Reserve the stock first',
      b: 'The server asks the database to hold one lamp. The check and the hold happen as a single action, so two shoppers cannot both get the last one.',
      n: 'A hold needs an expiry. If payment never completes, the lamp goes back on sale.',
      flow: stock,
      time: T.slice(0, 2),
    },
    {
      t: 'Charge the card',
      b: 'Now the server calls another company over the internet and waits. This is the slowest part of the order, and the shop does not control it.',
      n: 'Always set a time limit on calls to someone else’s system. After a timeout, check whether the charge went through before trying again.',
      flow: pay,
      time: T.slice(0, 3),
    },
    {
      t: 'Save the order',
      b: 'The card is approved, so the server records the order as paid. From here a crash or restart cannot lose it.',
      n: 'If this save fails, the customer has paid for nothing. Shops run a regular job comparing charges with orders to catch it.',
      flow: save,
      time: T.slice(0, 4),
    },
    {
      t: 'Leave a note for later',
      b: 'A receipt has to be emailed, but the shopper need not wait for it. The server puts a small job on a queue and moves on.',
      n: 'Ask of each task: does the shopper need this result now? If not, queue it.',
      flow: [queue],
      time: T.slice(0, 5),
    },
    {
      t: 'The shopper sees “Thank you”',
      b: 'The reply goes back after 720 ms. Of that, 600 ms was the card provider. Making the database twice as fast would save under 20 ms.',
      n: 'Measure first, then fix the longest segment.',
      flow: [done],
      time: T,
    },
    {
      t: 'The email goes out on its own',
      b: 'A separate worker takes the job from the queue and spends 900 ms sending the email. The shopper’s wait stays at 720 ms.',
      n: 'If the email service is down, the job stays queued and is tried again. The order is unaffected.',
      flow: mail,
      time: T,
    },
    {
      t: 'What if Buy is pressed twice?',
      b: 'The page seems stuck, so the shopper clicks again. Both clicks carry the same order key. The server finds the finished order under that key and returns it, without a second charge.',
      n: 'This is called an idempotency key: repeating the request has the same effect as sending it once.',
      flow: [['you', 'api', 'Buy 1 lamp, same key', 'ask'], ['api', 'db', 'Seen this key before?', 'ask'], ['db', 'api', 'Yes, order 1042', 'reply'], done],
      time: [
        ['Send again', 40],
        ['Find order', 15],
        ['Reply', 40],
      ],
    },
    {
      t: 'Try it yourself',
      b: 'Slow the card provider down, then stop using the queue. See what each choice costs the shopper.',
      n: 'A queue hides work the shopper does not need. It cannot hide the card charge, because they need that answer.',
      lab: 1,
    },
  ],
};
