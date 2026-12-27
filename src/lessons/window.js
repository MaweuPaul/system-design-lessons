const late = (cut, wait, bad) => [['Until the minute is over', cut], ...(wait ? [['Wait for stragglers', wait, bad]] : [])];
const sale = (n, k = 'ask') => ['shops', 'pipe', n, k];

export default {
  id: 'window', name: 'Sums that never end', title: 'How much did we sell this minute?',
  intro: 'Orders arrive day and night, without an end. You cannot wait for the last one before you add them up. So where do you cut?',
  max: 120, unit: ' s', wait: 'The answer is ready after', foot: 'Example: we want the sales of every minute.',
  nodes: {shops: ['Shop tills', 'sw', 'crowd', 'crowd'], train: ['A till on a train', 'nw', 'screen'], pipe: ['Adding machine', 'c', 'clock', 'window'], log: ['All orders', 'se', 'tape', 'log'], board: ['Sales board', 'e', 'screen', 'report'], night: ['The night job', 'ne', 'cards', 'planner']},
  links: [['shops', 'pipe'], ['train', 'pipe'], ['pipe', 'board'], ['shops', 'log'], ['log', 'night'], ['night', 'board'], ['pipe', 'log']],
  lab: {
    controls: [['cut', 'Length of a window', 10, 300, 10, 60, 's'], ['wait', 'Wait for stragglers', 0, 120, 5, 10, 's'], ['late', 'The train’s order is late by', 0, 180, 5, 30, 's']],
    run: v => { const ok = v.late <= v.wait; return {time: late(v.cut, v.wait, v.wait > 60 ? 1 : 0), flow: [sale('Orders'), ['train', 'pipe', `${v.late} s late`, ok ? 'ask' : 'fail'], ['pipe', 'board', ok ? 'Everything counted' : 'One order missing', ok ? 'reply' : 'slow']], say: `The answer comes ${v.cut + v.wait} seconds after the window opened. ${ok ? 'The late order is in it.' : 'The late order missed it. It must be added afterwards, or it is lost.'}`}; },
  },
  steps: [
    {t: 'Wait for the night', b: 'Write down all orders, and at midnight one big job adds them up. It is simple and exact. But the answer to “how is today going?” comes tomorrow.', n: 'This is called batch processing. For wages and invoices it is just right.', flow: [['shops', 'log', 'Orders, all day', 'ask'], ['log', 'night', 'The whole day', 'slow'], ['night', 'board', 'Yesterday: 4,120', 'reply']], time: [['Until midnight', 86400, 1]]},
    {t: 'Count as they come', b: 'Or keep a running sum. Each order is added the moment it arrives. The board is never more than a blink behind.', n: 'This is called stream processing. A stream is a list that never ends.', flow: [sale('A lamp'), ['pipe', 'board', '1 sold', 'reply'], sale('A chair'), ['pipe', 'board', '2 sold', 'reply']], time: [['A blink', 0.2]]},
    {t: 'Cut time into windows', b: 'A sum that only grows says little. So cut time into pieces: one box for each minute. When the minute is over, close the box and write down the sum.', n: 'Such a box is called a window. These sit side by side and all have the same length.', flow: [sale('12:00:14'), sale('12:00:51'), ['pipe', 'board', '12:00 had 2', 'reply'], sale('12:01:03')], time: late(60)},
    {t: 'Other ways to cut', b: '“The last five minutes, every minute” gives windows that overlap. “One visit” has no fixed length: it ends when the visitor has been quiet for half an hour.', n: 'They are called sliding windows and session windows. The question decides which one you need.', flow: [sale('One click'), sale('Another click'), sale('…quiet…', 'slow'), ['pipe', 'board', 'One visit, 2 clicks', 'reply']], time: late(60)},
    {t: 'The order from the train', b: 'A till on a train sells tea at 12:00, inside a tunnel. The order arrives at 12:01. Which minute does it belong to? The one in which it happened.', n: 'There are two clocks: when it happened, and when it arrived. For honest sums use the first.', flow: [['train', 'pipe', 'Tea, sold 12:00:40', 'slow'], ['pipe', 'board', 'Belongs to 12:00', 'reply']], time: late(60)},
    {t: 'How long do you wait?', b: 'So do not close the box at once. Wait ten more seconds. After that you say: I think I have everything up to 12:01. Then the sum goes out.', n: 'This “I have everything up to here” is called a watermark. It is a good guess, not a promise.', flow: [sale('12:00:51'), ['train', 'pipe', 'Tea, sold 12:00:40', 'ask'], ['pipe', 'board', '12:00 had 3', 'reply']], time: late(60, 10)},
    {t: 'And if it is even later?', b: 'Another order arrives an hour late. You can throw it away, or correct the board: 12:00 had 4, not 3. Decide this before it happens.', n: 'Keep the list of all orders too. If a sum was wrong, you can play it all again.', flow: [['train', 'pipe', 'Sorry, one hour late', 'slow'], ['pipe', 'board', 'Correction: 4', 'reply'], ['pipe', 'log', 'Keep it', 'ask']], time: late(60, 10)},
    {t: 'Try it yourself', b: 'Change the window, the waiting time, and how late the train is.', n: 'Quick or complete: every second you wait makes the sum a bit better, and a bit older.', lab: 1},
  ],
};
