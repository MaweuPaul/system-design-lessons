const buy = ['you', 'api', 'Buy 1 lamp', 'ask'], thanks = ['api', 'you', 'Thank you', 'reply'];
const both = ['api', 'db', 'Save order and note together', 'ask'], relay = [['db', 'out', 'A new note', 'ask'], ['out', 'q', 'Order 1042 was paid', 'ask']];
const twoTime = [['Request', 40], ['Save order', 20], ['Send message', 5], ['Reply', 40]], boxTime = [['Request', 40], ['Save both', 22], ['Reply', 40]];

export default {
  id: 'outbox', name: 'The outbox', title: 'Saved, but nobody was told',
  intro: 'Saving an order and announcing it are two separate actions. If the server dies between them, your systems disagree.',
  max: 105, wait: 'The shopper has waited',
  nodes: {you: ['Your browser', 'sw', 'screen'], api: ['Shop server', 'c', 'rack'], db: ['Orders database', 'ne', 'disk'], out: ['Outbox', 'e', 'cards', 'outbox'], q: ['Message queue', 'se', 'list']},
  links: [['you', 'api'], ['api', 'db'], ['api', 'q'], ['db', 'out'], ['out', 'q']],
  lab: {
    controls: [['crash', 'Server crashes halfway', true], ['on', 'Use an outbox', false]],
    run: v => v.on ? {time: boxTime, flow: [buy, both, ...(v.crash ? [['api', 'you', 'Crashed', 'fail']] : [thanks]), ...relay], say: v.crash ? 'The order and its note were saved together, so the message still goes out.' : 'The order is saved and announced.'}
      : {time: v.crash ? [] : twoTime, flow: [buy, ['api', 'db', 'Save order 1042', 'ask'], ...(v.crash ? [['api', 'q', 'Crashed before sending', 'fail']] : [['api', 'q', 'Order 1042 was paid', 'ask'], thanks])], say: v.crash ? 'The order exists, but no one was told. No receipt, no parcel.' : 'All fine, because nothing went wrong this time.'},
  },
  steps: [
    {t: 'Two actions, one after the other', b: 'The server saves the order in the database, then puts a message on the queue so the receipt and the parcel get going. Almost always, both work.', n: 'Look for code that changes two systems in a row. That gap is where data goes missing.', flow: [buy, ['api', 'db', 'Save order 1042', 'ask'], ['api', 'q', 'Order 1042 was paid', 'ask'], thanks], time: twoTime},
    {t: 'The server dies in between', b: 'The order is saved. Then the server restarts for an update, one moment too early. The message is never sent, so the customer has paid and nothing arrives.', n: 'With a million orders, a one in a million gap happens once. You will hear about it from the customer.', flow: [buy, ['api', 'db', 'Save order 1042', 'ask'], ['api', 'q', 'Crashed before sending', 'fail']], time: []},
    {t: 'Swapping them does not help', b: 'Send the message first, then save? Now the save can fail after the message has gone. The customer gets a receipt for an order that does not exist.', n: 'No order of two separate actions is safe. This is known as the dual write problem.', flow: [buy, ['api', 'q', 'Order 1042 was paid', 'ask'], ['api', 'db', 'Save failed', 'fail']], time: []},
    {t: 'Write both in one place', b: 'A database can save several things as one: all of them or none. So the server saves the order together with a note saying “tell everyone about 1042”. The notes live in a table called the outbox.', n: 'All or nothing in one database is called a transaction. It is the solid ground this trick stands on.', flow: [buy, both, thanks], time: boxTime},
    {t: 'A messenger empties the outbox', b: 'A small separate program watches the outbox, sends each note to the queue and marks it as sent. If the queue is down, the notes simply wait.', n: 'The outbox is drawn separately, but it is a table inside the orders database. That is what makes the single save possible.', flow: relay, time: boxTime},
    {t: 'What if the messenger crashes?', b: 'It sends the note, then crashes before marking it as sent. After a restart it sends the same note again. Messages can arrive twice, but they are never lost.', n: 'The reader should remember the order numbers it has handled and skip repeats. You met this idea in the first lesson.', flow: [['out', 'q', 'Order 1042 was paid', 'ask'], ['out', 'q', 'Order 1042 was paid, again', 'ask']], time: boxTime},
    {t: 'Try it yourself', b: 'Crash the server with and without the outbox.', n: 'Without an outbox you are relying on luck. It works until it does not.', lab: 1},
  ],
};
