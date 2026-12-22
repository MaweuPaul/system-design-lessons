const ok = [['Request', 40], ['Shop', 10], ['Payments', 60], ['Reply', 40]], bad = [['Request', 40], ['Shop', 10], ['Payments', 850, 1], ['Reply', 40]];
const buy = ['you', 'app', 'Buy 1 lamp', 'ask'];

export default {
  id: 'monitor', name: 'Monitoring', title: 'Finding out before your customers do',
  intro: 'A system can be broken while every machine looks fine. Learn what to measure, what to write down, and when to wake someone up.',
  max: 940, wait: 'The shopper has waited',
  nodes: {you: ['Shoppers', 'sw', 'crowd'], team: ['Person on call', 'nw', 'screen', 'developers'], app: ['Shop server', 'c', 'rack'], pay: ['Payments service', 'se', 'rack', 'service'], mon: ['Monitoring', 'ne', 'cards', 'monitoring']},
  links: [['you', 'app'], ['app', 'pay'], ['app', 'mon'], ['pay', 'mon'], ['mon', 'team']],
  lab: {
    controls: [['p', 'Requests that are slow', 0, 10, 0.5, 2, '%'], ['ms', 'How slow they are', 500, 5000, 100, 3000, ' ms']],
    run: v => { const fast = Math.round((100 - v.p) * 0.5), slow = Math.round(v.p * v.ms / 100); return {w: 'Average wait', time: [['Quick requests', fast], ['Slow requests', slow, 1]], flow: [buy, ['app', 'pay', 'Charge $48', v.p ? 'slow' : 'ask'], ['app', 'mon', `Average ${fast + slow} ms`, 'ask']], say: v.p ? `The average is ${fast + slow} ms. Yet ${v.p * 10} of every 1,000 people wait ${v.ms.toLocaleString('en')} ms.` : 'Everyone waits 50 ms, so the average tells the truth.'}; },
  },
  steps: [
    {t: 'Everything looks fine', b: 'Every server is switched on. But payments have become slow, and shoppers are giving up. Without measuring, the first sign is an angry email.', n: '“Is it running?” is a poor question. Ask “can people buy?” instead.', flow: [buy, ['app', 'pay', 'Charge $48', 'slow'], ['app', 'you', 'Still waiting…', 'fail']], time: bad},
    {t: 'Count four things', b: 'Each service reports a few numbers: how long requests take, how many arrive, how many fail, and how full the machine is. Drawn over time, they show when something changed.', n: 'Google’s engineers call these the four golden signals: latency, traffic, errors and saturation.', flow: [['app', 'mon', '150 ms, 0 errors', 'ask'], ['pay', 'mon', '60 ms, 40% full', 'ask']], time: ok},
    {t: 'Averages hide people', b: 'Of 100 requests, 99 take 50 ms and one takes 5 seconds. The average is about 100 ms, which looks fine. One person in a hundred still has a terrible time.', n: 'Look at the slowest 1% as well. It is often called p99.', flow: [['you', 'app', '99 quick ones', 'rush'], ['you', 'app', '1 very slow one', 'slow'], ['app', 'mon', 'Average: fine', 'ask']], time: [['Average', 100]]},
    {t: 'Write down what happened', b: 'A number says something is wrong. A log says what. It is a line with a time and a message, such as “10:42:07, order 1042, payment timed out”.', n: 'Never write passwords or card numbers into logs. Many people and tools can read them.', flow: [buy, ['app', 'pay', 'Charge $48', 'slow'], ['app', 'mon', 'Order 1042 timed out', 'fail']], time: bad},
    {t: 'Follow one order', b: 'Give every request its own number and pass it along. Afterwards you can see its whole journey and how long each stop took. Look at the bar: payments took nearly all of it.', n: 'This is a trace, and each stop is a span. It is most useful when a request visits many services.', flow: [['you', 'app', 'Request 7f3', 'ask'], ['app', 'pay', '7f3: charge $48', 'slow'], ['pay', 'mon', '7f3: 850 ms', 'ask'], ['app', 'mon', '7f3: 900 ms in all', 'ask']], time: bad},
    {t: 'Wake people only when it matters', b: 'An alert at 3 am should mean that customers are suffering and a person can do something. “Too many orders are failing” is a good one. “The processor is busy” usually is not.', n: 'If alerts are often ignored, the important one will be ignored too. Delete the noisy ones.', flow: [['app', 'mon', '5% of orders fail', 'fail'], ['mon', 'team', 'Orders are failing', 'ask'], ['team', 'mon', 'What changed?', 'ask'], ['mon', 'team', 'Payments, 02:50', 'reply']], time: bad},
    {t: 'Decide how good is good enough', b: 'Perfect is impossible and very expensive. Choose a target, such as 99.9% of requests working. Over 30 days, that is like 43 minutes of being fully down.', n: 'What is left over is your error budget. If there is plenty, release faster. If it is gone, slow down and repair.', flow: [['app', 'mon', '99.95% worked', 'ask'], ['mon', 'team', 'Half the budget left', 'reply']], time: ok},
    {t: 'Try it yourself', b: 'Quick requests take 50 ms. Make a few of them slow, and see how little the average tells you.', n: 'Always ask: “how many people is that?”', lab: 1},
  ],
};
