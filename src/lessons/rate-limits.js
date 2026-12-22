// The server handles 200 requests a second at 5 ms each; ordinary shoppers send 50.
const limitTime = passed => {
  const load = 50 + passed, full = load >= 200;
  return [['Request', 40], ['Limiter', 1], [full ? 'Line, still growing' : 'Line', full ? 900 : Math.round(5 * load / (200 - load)), 1], ['Work', 5], ['Reply', 40]];
};
const shopper = left => [['you', 'gate', 'Show me the lamp', 'ask'], ['gate', 'api', left, 'ask'], ['api', 'gate', 'Lamp page', 'reply'], ['gate', 'you', 'Lamp page', 'reply']];
const flood = ['bot', 'gate', 'Every price, 500 a second', 'rush'];

export default {
  id: 'limit', name: 'Rate limits', title: 'One greedy visitor, everyone waits',
  intro: 'A single script can ask for more than all your shoppers together. Give each visitor a fair allowance.',
  max: 986, wait: 'A shopper waits, on average',
  nodes: {you: ['Shoppers', 'sw', 'crowd'], bot: ['Price scraper', 'nw', 'screen'], gate: ['Rate limiter', 'c', 'gate'], api: ['Shop server', 'ne', 'rack'], count: ['Shared counter', 'se', 'chip']},
  links: [['you', 'gate'], ['bot', 'gate'], ['gate', 'api'], ['gate', 'count']],
  lab: {
    controls: [['bot', 'Scraper requests each second', 0, 500, 10, 200, ''], ['cap', 'Allowance each second', 5, 100, 5, 10, ''], ['on', 'Rate limiter on', true]],
    run: v => {
      const passed = v.on ? Math.min(v.bot, v.cap) : v.bot, refused = v.bot - passed;
      return {
        time: limitTime(passed),
        flow: [...(v.bot ? [['bot', 'gate', `${v.bot} requests a second`, 'rush'], ['gate', 'api', `${passed} let through`, passed > 40 ? 'rush' : 'ask']] : []), ...(refused ? [['gate', 'bot', `${refused} refused`, 'fail']] : []), ...shopper('Allowed')],
        say: passed >= 150 ? 'The server is past its limit. The line grows until shoppers give up.' : `The server handles ${50 + passed} of the 200 requests a second it can manage.`,
      };
    },
  },
  steps: [
    {t: 'A script floods the shop', b: 'Someone runs a script that copies every price, 500 requests a second. The limiter is switched off, so they all reach a server that can handle 200. Shoppers are stuck behind them.', n: 'It is often not an attack. A partner’s script with a bug looks exactly the same.', flow: [flood, ['gate', 'api', 'All 500 let through', 'rush'], ['you', 'gate', 'Show me the lamp', 'ask'], ['gate', 'api', 'Join the line', 'slow']], time: limitTime(500)},
    {t: 'Give everyone an allowance', b: 'Each visitor gets a bucket of 10 tokens, refilled at 5 a second. Every request spends one. An ordinary shopper never notices.', n: 'This is called a token bucket. Look at how real shoppers behave before choosing the numbers.', flow: shopper('Allowed, 9 tokens left'), time: limitTime(5)},
    {t: 'The script runs out', b: 'The script spends its 10 tokens at once. After that only 5 requests a second get through, and the rest are turned away before they reach the server.', n: 'Saying no must be cheap. Refuse at the front door, before any database work.', flow: [flood, ['gate', 'api', '5 let through', 'ask'], ['gate', 'bot', 'Too many requests', 'fail'], ...shopper('Allowed')], time: limitTime(5)},
    {t: 'Short bursts are fine', b: 'Opening the lamp page asks for eight things at the same moment. The shopper has ten tokens saved up, so all eight pass.', n: 'A strict five each second would have broken this page. The bucket’s size sets the burst, and its refill sets the long-term pace.', flow: [['you', 'gate', '8 requests at once', 'rush'], ['gate', 'api', 'All 8 allowed', 'rush'], ['api', 'gate', '8 answers', 'reply'], ['gate', 'you', 'The whole page', 'reply']], time: limitTime(5)},
    {t: 'Say when to come back', b: 'A bare refusal makes scripts try again immediately. The limiter answers with a clear code, 429, and the number of seconds to wait.', n: 'If you write the script, obey that number and add a small random delay, so everyone does not return at the same instant.', flow: [['bot', 'gate', 'Next price', 'ask'], ['gate', 'bot', '429: wait 2 seconds', 'fail'], ['bot', 'gate', 'Next price, 2 s later', 'ask'], ['gate', 'api', 'Allowed', 'ask'], ['api', 'gate', 'Price: $48', 'reply'], ['gate', 'bot', 'Price: $48', 'reply']], time: limitTime(5)},
    {t: 'What if there are several front doors?', b: 'A bigger shop runs several limiters. If each counted alone, a visitor could collect a full allowance at every door. They share one counter instead.', n: 'Decide in advance what happens if the counter is down. Most shops let people in rather than close.', flow: [['you', 'gate', 'Show me the lamp', 'ask'], ['gate', 'count', 'Take 1 token', 'ask'], ['count', 'gate', '9 left', 'reply'], ['gate', 'api', 'Allowed', 'ask'], ['api', 'gate', 'Lamp page', 'reply'], ['gate', 'you', 'Lamp page', 'reply']], time: [['Request', 40], ['Limiter', 1], ['Shared counter', 2], ...limitTime(5).slice(2)]},
    {t: 'Try it yourself', b: 'Turn the limiter off and push the scraper up until the shoppers suffer. Then turn it back on.', n: 'The allowance should fit your most active real customer, with some room to spare.', lab: 1},
  ],
};
