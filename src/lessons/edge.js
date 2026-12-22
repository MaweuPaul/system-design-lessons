const far = [['you', 'shop', 'Hello, can we talk?', 'slow'], ['shop', 'you', 'Yes, securely', 'reply'], ['you', 'shop', 'Show me the lamp', 'slow'], ['shop', 'you', 'Lamp page', 'reply']];
const near = who => [[who, 'edge', 'Lamp photo, please', 'ask'], ['edge', who, 'Here is my copy', 'reply']];
const fetchOnce = [['you', 'edge', 'Lamp photo, please', 'ask'], ['edge', 'shop', 'I need the lamp photo', 'slow'], ['shop', 'edge', 'Lamp photo', 'reply'], ['edge', 'you', 'Lamp photo', 'reply']];
const firstTime = [['Connect to edge', 20], ['There and back', 10], ['Edge to shop', 200, 1], ['Read file', 5]];
const nearTime = [['Connect to edge', 20], ['There and back', 10]];

export default {
  id: 'edge', name: 'Edge servers', title: 'The shop is on the other side of the world',
  intro: 'No server is fast enough to beat distance. Keep copies close to the visitor instead.',
  max: 650, wait: 'The visitor has waited',
  nodes: {you: ['Browser in Sydney', 'sw', 'screen'], shop: ['Shop in Virginia', 'nw', 'rack'], edge: ['Sydney edge', 'c', 'globe'], pal: ['Browser in Canberra', 'se', 'screen']},
  links: [['you', 'shop'], ['you', 'edge'], ['edge', 'shop'], ['pal', 'edge']],
  lab: {
    controls: [['trip', 'Round trip to the shop', 10, 300, 10, 200, 'ms'], ['on', 'Serve the photo from the edge', false]],
    run: v => ({
      time: v.on ? nearTime : [['Open connection', v.trip * 2, 1], ['There and back', v.trip, 1], ['Read file', 5]],
      flow: v.on ? near('you') : far.map(f => [f[0], f[1], f[2].replace('Show me the lamp', 'Lamp photo, please').replace('Lamp page', 'Lamp photo'), f[3]]),
      say: v.on ? 'The distance to the shop no longer matters for this photo.' : 'The visitor pays for that round trip three times.',
    }),
  },
  steps: [
    {t: 'Three trips across the ocean', b: 'A visitor in Sydney opens the shop in Virginia. One round trip takes about 200 ms. Opening a secure connection uses two of them, and asking for the page uses a third.', n: 'Two is for modern security (TLS 1.3). Older setups need three. Finding the site’s address comes first and is left out here.', flow: far, time: [['Open connection', 400, 1], ['There and back', 200, 1], ['Build page', 50]]},
    {t: 'A faster server barely helps', b: 'The shop buys a server that builds pages twice as fast. The visitor in Sydney saves 25 ms out of 650.', n: 'Test your site from where your visitors are, not only from your own desk.', flow: far, time: [['Open connection', 400, 1], ['There and back', 200, 1], ['Build page', 25]]},
    {t: 'Put a server near the visitor', b: 'An edge server in Sydney answers instead. The first time someone wants the lamp photo, the edge fetches it from Virginia and keeps a copy.', n: 'A network of these servers is called a CDN, short for content delivery network. You rent one rather than build it.', flow: fetchOnce, time: firstTime},
    {t: 'The neighbour gets it at once', b: 'Someone in Canberra opens the same photo. The edge already has it, so nothing crosses the ocean. The wait is 30 ms.', n: 'Photos, styles and scripts are the same for everyone, so start with those.', flow: near('pal'), time: nearTime},
    {t: 'Personal pages still travel', b: 'Your basket is yours alone, so the edge passes that request to the shop. It is still quicker than before, because the edge keeps a connection to the shop open.', n: 'Never let the edge store a page with someone’s basket or address on it. The next visitor could be shown it.', flow: [['you', 'edge', 'Show my basket', 'ask'], ['edge', 'shop', 'Show their basket', 'slow'], ['shop', 'edge', 'Basket: do not store', 'reply'], ['edge', 'you', 'Your basket', 'reply']], time: [['Connect to edge', 20], ['There and back', 10], ['Edge to shop', 200, 1], ['Build page', 50]]},
    {t: 'What if the photo changes?', b: 'The shop replaces the lamp photo, but edges around the world still hold the old one. Giving the new photo a new name makes every edge fetch it.', n: 'Put a version in the file name, like lamp-v2.jpg. Then copies can be kept for a year without going stale.', flow: [['you', 'edge', 'lamp-v2.jpg, please', 'ask'], ['edge', 'shop', 'I do not have v2', 'slow'], ['shop', 'edge', 'lamp-v2.jpg', 'reply'], ['edge', 'you', 'The new photo', 'reply']], time: firstTime},
    {t: 'Try it yourself', b: 'Move the visitor closer or further away, then serve the photo from the edge.', n: 'A visitor next door to the shop gains little. The further away they are, the more an edge helps.', lab: 1},
  ],
};
