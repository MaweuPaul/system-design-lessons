const wait = (...hops) => hops.map((h, i) => [h, [20, 25, 25, 30][i], h === 'Site’s own book']);
const ask = ['you', 'res', 'Where is shop.com?', 'ask'], tell = ['res', 'you', '203.0.113.7', 'reply'];
const all = [['res', 'root', 'Who knows .com?', 'ask'], ['root', 'res', 'Ask the .com book', 'reply'], ['res', 'com', 'Who knows shop.com?', 'ask'], ['com', 'res', 'Ask their own book', 'reply'], ['res', 'own', 'Where is shop.com?', 'ask'], ['own', 'res', '203.0.113.7', 'reply']];
const long = wait('Your provider', 'Root', '.com', 'Site’s own book'), short = [['Your provider', 20]];

export default {
  id: 'dns', name: 'Finding a website', title: 'How a name becomes an address',
  intro: 'You type shop.com, but computers find each other by number. A worldwide phone book connects the two, usually before you notice.',
  max: 100, wait: 'Finding the address took',
  nodes: {you: ['Your browser', 'sw', 'screen'], res: ['Your provider’s helper', 'c', 'rack', 'resolver'], root: ['Root book', 'nw', 'book'], com: ['.com book', 'ne', 'book'], own: ['Shop’s own book', 'e', 'book'], site: ['shop.com', 'se', 'rack']},
  links: [['you', 'res'], ['res', 'root'], ['res', 'com'], ['res', 'own'], ['you', 'site']],
  lab: {
    controls: [['ttl', 'Remember the answer for', 1, 1440, 1, 60, ' min'], ['known', 'Someone asked a moment ago', true]],
    run: v => ({time: v.known ? short : long, flow: v.known ? [ask, tell] : [ask, ...all, tell], say: `${v.known ? 'The helper still knows the answer. ' : ''}If the shop moves, some people may go to the old address for up to ${v.ttl < 120 ? `${v.ttl} ${v.ttl === 1 ? 'minute' : 'minutes'}` : `${Math.round(v.ttl / 60)} hours`}.`}),
  },
  steps: [
    {t: 'Names are for people', b: 'Every computer on the internet has a number, such as 203.0.113.7. Nobody can remember those. So we use names, and look up the number when we need it.', n: 'The system that does this is called DNS, the domain name system.', flow: [ask, tell, ['you', 'site', 'Hello, 203.0.113.7', 'ask'], ['site', 'you', 'Welcome to the shop', 'reply']], time: short},
    {t: 'Ask someone who will find out', b: 'Your browser does not search by itself. It asks a helper, usually run by your internet provider. If the helper does not know, it starts asking around.', n: 'This helper is called a resolver. You can choose another one in your settings.', flow: [ask, ['res', 'root', 'Who knows .com?', 'ask'], ['root', 'res', 'Ask the .com book', 'reply']], time: wait('Your provider', 'Root')},
    {t: 'From the big book to the small one', b: 'The root book knows who looks after .com. The .com book knows who looks after shop.com. The shop’s own book knows the number. Each one only has to know the next step.', n: 'No single computer holds the whole list. That is why it can be so enormous.', flow: [ask, ...all, tell], time: long},
    {t: 'Remember it for next time', b: 'The helper keeps the answer for a while. The next person who asks gets it at once. So do you, because your computer remembers it too.', n: 'It is the caching lesson again. The answer itself says how long it may be kept. This is its time to live, or TTL.', flow: [ask, tell, ['you', 'site', 'Hello', 'ask'], ['site', 'you', 'Welcome back', 'reply']], time: short},
    {t: 'Moving to a new address', b: 'The shop moves to another server and changes its book. But helpers around the world still remember the old number. For a while, some visitors go to the old place.', n: 'Shorten the time to live a day before you move. Keep the old server running until everyone has noticed.', flow: [ask, ['res', 'you', 'The old number', 'reply'], ['you', 'site', 'Hello?', 'ask'], ['site', 'you', 'We have moved', 'fail']], time: short},
    {t: 'One name, several addresses', b: 'The book can hold more than one number for a name. It can also give different answers in different places, so that people in Tokyo are sent to a server near them.', n: 'Many edge networks use this to bring you to a server that is close.', flow: [ask, ['res', 'own', 'Asking from Tokyo', 'ask'], ['own', 'res', 'Then use this one', 'reply'], tell], time: wait('Your provider', 'Root')},
    {t: 'If the book is closed', b: 'The shop works perfectly, but its book does not answer. Nobody can find the number, so for new visitors the shop has disappeared.', n: 'Always have at least two name servers. And do not forget to pay for your name each year.', flow: [ask, ['res', 'own', 'Where is shop.com?', 'slow'], ['own', 'res', 'No answer', 'fail'], ['res', 'you', 'I can’t find it', 'fail']], time: []},
    {t: 'Try it yourself', b: 'Choose how long answers may be remembered. Then see what a first visitor has to go through.', n: 'Long means quick and calm. Short means that you can change your mind.', lab: 1},
  ],
};
