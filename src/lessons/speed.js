const buy = ['you', 'srv', 'Buy a lamp', 'ask'], ok = ['srv', 'you', 'Done', 'reply'], crowd = ['all', 'srv', '20 orders a second', 'rush'];
const save = [['srv', 'db', 'Save', 'ask'], ['db', 'srv', 'Saved', 'reply']];

export default {
  id: 'speed', name: 'Quick or many', title: 'A fast road or a wide road?',
  intro: 'One order takes a fifth of a second. That sounds quick. So why is there a line of people waiting?',
  max: 1200, wait: 'How long one order takes', foot: 'Example: one worker needs 200 ms for one order. Waiting by chance is left out.',
  nodes: {you: ['Ana', 'sw', 'screen'], all: ['Other shoppers', 'nw', 'crowd'], srv: ['Shop server', 'c', 'rack'], line: ['Waiting line', 'ne', 'list'], db: ['Database', 'e', 'disk']},
  links: [['you', 'srv'], ['all', 'srv'], ['srv', 'line'], ['srv', 'db']],
  lab: {
    controls: [['come', 'Orders a second', 1, 60, 1, 20, ''], ['hands', 'Workers side by side', 1, 12, 1, 4, ''], ['ms', 'Time for one order', 50, 500, 50, 200, 'ms']],
    run: v => { const can = v.hands * 1000 / v.ms, over = v.come - can, line = over > 0 ? Math.round(over * 60 / can * 1000) : 0;
      return {time: line ? [['Work', v.ms], ['In line, after one minute', line, 1]] : [['Work', v.ms]], flow: line ? [['all', 'srv', `${v.come} orders a second`, 'rush'], ['srv', 'line', 'Please wait', 'slow'], ...save] : [buy, ...save, ok],
        say: over > 0 ? `${v.hands} × ${1000 / v.ms} = ${+can.toFixed(1)} orders a second. ${+over.toFixed(1)} too many arrive, so the line grows every second.` : `The shop can do ${+can.toFixed(1)} orders a second. About ${+(v.come * v.ms / 1000).toFixed(1)} are being worked on at any moment.`}; },
  },
  steps: [
    {t: 'How long does one take?', b: 'Ana presses Buy. Her answer is back after 200 ms, a fifth of a second. This waiting time is called latency.', n: 'Latency is what one person feels.', flow: [buy, ...save, ok], time: [['Work', 200]]},
    {t: 'How many can you do?', b: 'One worker does one order after another. At 200 ms each, that makes 5 orders a second. This number is called throughput.', n: 'Throughput is what the shop can manage. Latency is about one, throughput is about all.', flow: [['all', 'srv', '5 orders a second', 'ask'], ...save, ['srv', 'all', '5 done', 'reply']], time: [['Work', 200]]},
    {t: 'Then more people come', b: 'Twenty orders arrive each second, but only five can be done. The other fifteen wait in a line. The work is as quick as before, yet everybody waits longer.', n: 'Slow does not always mean slow work. Often it means a long line.', flow: [crowd, ['srv', 'line', 'Please wait', 'slow'], ...save], time: [['Work', 200], ['In line', 900, 1]]},
    {t: 'Make the road wider', b: 'Three more workers join in. Four can work side by side, so the shop does 20 orders a second. The line is gone. One order still takes 200 ms.', n: 'More workers help the crowd. They do not make one order quicker.', flow: [crowd, ...save, ['srv', 'all', '20 done', 'reply']], time: [['Work', 200]]},
    {t: 'Make the road faster', b: 'Or do each order in 50 ms, with a good index or a cache. Ana notices at once. And each worker now does 20 orders a second instead of 5.', n: 'Quicker work helps both numbers. That is why it is worth looking there first.', flow: [buy, ...save, ok], time: [['Work', 50]]},
    {t: 'Put many in one box', b: 'Saving 100 orders in one go is less work than 100 single trips. The shop manages far more. But the first order has to wait until the box is full.', n: 'This is called batching. You get more done, and each one waits a little longer.', flow: [crowd, ['srv', 'line', 'Collect 100', 'slow'], ['srv', 'db', '100 orders at once', 'ask'], ['db', 'srv', 'All saved', 'reply']], time: [['Fill the box', 400, 1], ['Work', 200]]},
    {t: 'A sum worth knowing', b: 'Orders each second, times the seconds each one takes, gives the number inside the shop. Twenty a second at 0.2 seconds each means about four at any moment.', n: 'This is Little’s law. It holds for shops, servers and cafés, as long as the line does not keep growing.', flow: [crowd, ['srv', 'db', '4 at a time', 'ask'], ['db', 'srv', 'Saved', 'reply'], ['srv', 'all', '20 done', 'reply']], time: [['Work', 200]]},
    {t: 'Try it yourself', b: 'Send more orders, add workers, or make the work quicker. When does the line start to grow?', n: 'Keep some room to spare. A shop that is always full has no answer to a surprise.', lab: 1},
  ],
};
