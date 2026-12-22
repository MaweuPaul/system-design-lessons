const wait = (label, ms) => [['Request', 40], [label, ms], ['Reply', 40]];
const click = [['you', 'app', 'Open sho.rt/k7Qp2Zx', 'ask'], ['app', 'mem', 'Where to?', 'ask']];
const go = ['app', 'you', 'Go to that long address', 'reply'];
const big = n => (n >= 1e12 ? `${+(n / 1e12).toFixed(1)} trillion` : n >= 1e9 ? `${+(n / 1e9).toFixed(1)} billion` : n >= 1e6 ? `${+(n / 1e6).toFixed(1)} million` : n.toLocaleString('en'));

export default {
  id: 'short', name: 'A link shortener', title: 'Design a link shortener',
  intro: 'A long address goes in, a tiny one comes out. It is a small idea that uses many things you have learned.',
  max: 100, wait: 'The visitor has waited',
  nodes: {you: ['Visitors', 'sw', 'crowd'], maker: ['Link maker', 'nw', 'screen'], app: ['Link server', 'c', 'rack'], mem: ['Memory store', 'se', 'chip'], db: ['Links database', 'ne', 'disk'], count: ['Click counter', 'e', 'list']},
  links: [['you', 'app'], ['maker', 'app'], ['app', 'mem'], ['app', 'db'], ['app', 'count'], ['count', 'db']],
  lab: {
    controls: [['n', 'Characters in the code', 3, 8, 1, 7, ''], ['d', 'New links each day, in millions', 1, 100, 1, 10, ''], ['hot', 'The link is in memory', true]],
    run: v => { const all = 62 ** v.n, days = all / (v.d * 1e6); return {time: wait(v.hot ? 'Memory' : 'Database', v.hot ? 1 : 20), flow: v.hot ? [...click, ['mem', 'app', 'Found', 'reply'], go] : [...click, ['mem', 'app', 'Not here', 'fail'], ['app', 'db', 'Where to?', 'ask'], ['db', 'app', 'Found', 'reply'], go], say: `${v.n} characters give ${big(all)} codes. They last ${days < 1 ? 'less than a day' : days < 730 ? `${Math.round(days)} days` : `about ${Math.round(days / 365).toLocaleString('en')} years`}.`}; },
  },
  steps: [
    {t: 'First, what must it do?', b: 'Turn a long address into a short one. Send anyone who opens the short one to the right place, quickly. Perhaps count the clicks. Write this down before you draw anything.', n: 'In a design interview, start here too. Ask what is needed, and how many people will use it.', flow: [['maker', 'app', 'A very long address', 'ask'], ['app', 'maker', 'sho.rt/k7Qp2Zx', 'reply'], ['you', 'app', 'Open it', 'ask'], go], time: wait('Find it', 20)},
    {t: 'How short can it be?', b: 'Each character is a small letter, a capital or a digit: 62 choices. Seven of them give 62 × 62 × … seven times, or about 3.5 trillion codes.', n: 'With 10 million new links a day, that lasts for more than 900 years. Six characters would last about 15.', flow: [['maker', 'app', 'Make it short', 'ask'], ['app', 'db', 'k7Qp2Zx = long address', 'ask'], ['db', 'app', 'Saved', 'reply'], ['app', 'maker', 'sho.rt/k7Qp2Zx', 'reply']], time: wait('Save it', 20)},
    {t: 'Two links, one code?', b: 'If you choose codes at random, you might pick one that is taken. Tell the database that codes must be unique. It refuses the second one, and you simply try another.', n: 'You could also count upwards and never repeat. But then anyone can guess the next link.', flow: [['app', 'db', 'Save k7Qp2Zx', 'ask'], ['db', 'app', 'Already taken', 'fail'], ['app', 'db', 'Save Rt81mBc', 'ask'], ['db', 'app', 'Saved', 'reply']], time: wait('Two tries', 40)},
    {t: 'Someone opens the link', b: 'The server looks up the code and answers: “go to this address instead”. The browser goes there by itself. This is called a redirect.', n: 'The new address travels in a part of the answer called the Location header.', flow: [['you', 'app', 'Open sho.rt/k7Qp2Zx', 'ask'], ['app', 'db', 'Where to?', 'ask'], ['db', 'app', 'The long address', 'reply'], go], time: wait('Database', 20)},
    {t: 'Moved for good, or just for now?', b: 'A 301 answer means “moved for good”, and browsers may remember it. A 302 means “for now”, so they normally ask you again next time.', n: 'With 301 you have less work, but you miss repeat clicks and cannot easily change the target. To count clicks, choose 302.', flow: [['you', 'app', 'Open it', 'ask'], ['app', 'you', '302: go there for now', 'reply'], ['you', 'app', 'Open it again', 'ask'], ['app', 'you', '302: go there for now', 'reply']], time: wait('Find it', 20)},
    {t: 'Popular links stay in memory', b: 'A link is made once and may be opened a million times. Keep the popular ones in memory. A link rarely changes, so the copies are easy to keep right.', n: 'This is the caching lesson again. If somebody edits a link, delete its copy.', flow: [...click, ['mem', 'app', 'Found', 'reply'], go], time: wait('Memory', 1)},
    {t: 'Count without slowing down', b: 'Do not make the visitor wait while you add one to a counter. Put a “clicked” note in a queue and answer at once. Another program adds them up later.', n: 'The number on the dashboard may be a few seconds old. For clicks, nobody minds.', flow: [...click, ['app', 'count', 'Clicked!', 'ask'], go, ['count', 'db', '1,000 more clicks', 'ask']], time: wait('Memory', 1)},
    {t: 'Try it yourself', b: 'Change the length of the code and the number of new links. How long until you run out?', n: 'One more character gives 62 times as many codes.', lab: 1},
  ],
};
