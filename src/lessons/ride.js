const look = n => [['Drivers checked', n, n > 1000]];
const want = ['ana', 'app', 'A ride, please', 'ask'];

export default {
  id: 'ride', name: 'A ride app', title: 'Design a ride app',
  intro: 'You press a button and a car comes. Behind it are thousands of moving dots, and one question: who is close?',
  max: 20000, unit: ' drivers', wait: 'Checked to find a car', foot: 'A city with 20,000 drivers and 1,000 map cells, as an example.',
  nodes: {ana: ['Ana', 'sw', 'screen'], car: ['Drivers', 'nw', 'car'], app: ['Ride server', 'c', 'rack'], map: ['Live map', 'ne', 'map'], db: ['Trips', 'e', 'disk'], cal: ['Travel times', 'se', 'rack', 'service']},
  links: [['ana', 'app'], ['car', 'app'], ['app', 'map'], ['app', 'db'], ['app', 'cal']],
  lab: {
    controls: [['n', 'Drivers in the city, in thousands', 1, 20, 1, 20, ''], ['cells', 'Divide the map into cells', false], ['s', 'Drivers report every', 1, 30, 1, 5, ' s']],
    run: v => { const n = v.n * 1000, c = v.cells ? n / 1000 * 7 : n; return {time: look(c), flow: [['car', 'app', 'I’m here', 'rush'], want, ['app', 'map', v.cells ? 'Who is in these 7 cells?' : 'Check every driver', v.cells ? 'ask' : 'slow'], ['map', 'app', 'These are close', 'reply']], say: `${Math.round(n / v.s).toLocaleString('en')} reports arrive each second. In ${v.s} seconds a car in the city drives about ${Math.round(v.s * 30 / 3.6)} metres.`}; },
  },
  steps: [
    {t: 'What must it do?', b: 'Know where the cars are, find a good one, make sure that only one driver gets the ride, and show the car coming. Each of these is a small problem that you can solve.', n: 'Break a big question into small ones. That is half of system design.', flow: [want, ['app', 'car', 'Can you take Ana?', 'ask'], ['car', 'app', 'Yes', 'reply'], ['app', 'ana', 'Your car is coming', 'reply']], time: look(140)},
    {t: 'I’m here. Now I’m here.', b: 'Each driver’s phone sends its place every few seconds. Only the latest one matters, so it is kept in memory and written over each time.', n: 'With 20,000 drivers and a report every 5 seconds, that is 4,000 small messages a second.', flow: [['car', 'app', 'I’m here', 'rush'], ['app', 'map', 'Move these dots', 'ask'], ['car', 'app', 'Now I’m here', 'rush'], ['app', 'map', 'Move them again', 'ask']], time: []},
    {t: 'Who is close?', b: 'The simple way: measure the distance from Ana to every driver. That is 20,000 calculations, for each person who opens the app.', n: 'For a small town, this is fine. Do not build more than you need.', flow: [want, ['app', 'map', 'Check every driver', 'slow'], ['map', 'app', 'Phew. These three.', 'reply']], time: look(20000)},
    {t: 'Lay a net over the map', b: 'Divide the city into cells. Each driver belongs to one cell. To find a car for Ana, look only in her cell and the six around it.', n: 'Uber built a net of hexagons for its maps, called H3. In such a net, all neighbours are equally far away.', flow: [want, ['app', 'map', 'Who is in these 7 cells?', 'ask'], ['map', 'app', '140 drivers', 'reply']], time: look(140)},
    {t: 'Close is not the same as soon', b: 'A car across the river is close, but the bridge is far away. So take the few nearest cars and work out the real driving time for each. Then choose.', n: 'Cheap check first for many, careful check afterwards for a few. You will use this trick again and again.', flow: [['app', 'map', 'Nearest 10?', 'ask'], ['map', 'app', '10 drivers', 'reply'], ['app', 'cal', 'Real driving times?', 'ask'], ['cal', 'app', '3, 4, 9 minutes…', 'reply']], time: look(140)},
    {t: 'One ride, one driver', b: 'Offer the ride to one driver for a few seconds. If there is no answer, ask the next one. The trip is saved with “driver 7, if it is still free”, so it cannot be given away twice.', n: 'It is the same one-step save as the seat in the ticket sale.', flow: [['app', 'car', 'Driver 4: a ride?', 'ask'], ['car', 'app', 'No answer', 'fail'], ['app', 'car', 'Driver 7: a ride?', 'ask'], ['car', 'app', 'Yes!', 'reply'], ['app', 'db', 'Driver 7, if free', 'ask'], ['db', 'app', 'Saved', 'reply']], time: look(140)},
    {t: 'Watch it come closer', b: 'Ana’s app keeps a line open, and the server sends her the new place of her car. The app moves the little car smoothly from one dot to the next.', n: 'Between two reports the app is only guessing. It looks better, and nobody is harmed.', flow: [['car', 'app', 'I’m here', 'ask'], ['app', 'ana', 'The car is here', 'reply'], ['car', 'app', 'Now here', 'ask'], ['app', 'ana', 'Now here', 'reply']], time: []},
    {t: 'Try it yourself', b: 'Look for a car with and without cells. Then change how often drivers report their place.', n: 'More reports mean a smoother map, but more work, and emptier batteries.', lab: 1},
  ],
};
