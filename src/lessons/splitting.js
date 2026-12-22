const oldWay = q => [['you', 'door', q, 'ask'], ['door', 'old', q, 'ask']];
const answer = ['door', 'you', 'Here you are', 'reply'];
const share = p => (p ? [['New search', p]] : []);

export default {
  id: 'split', name: 'Splitting an app', title: 'Moving house without closing the shop',
  intro: 'You have a big app and want services. Do not rebuild it all at once. Move one room at a time while customers keep shopping.',
  max: 100, unit: '%', wait: 'Searches on the new service', foot: 'The percentages are examples. Choose steps that suit your own traffic.',
  nodes: {you: ['Shoppers', 'sw', 'crowd'], team: ['Developers', 'nw', 'crowd', 'developers'], door: ['Front door', 'c', 'turntable', 'gateway'], old: ['Old shop app', 'ne', 'rack', 'monolith'], neu: ['New search service', 'se', 'rack', 'service'], data: ['Search data', 'e', 'disk']},
  links: [['you', 'door'], ['team', 'door'], ['door', 'old'], ['door', 'neu'], ['old', 'data'], ['data', 'neu']],
  lab: {
    controls: [['p', 'Searches sent to the new service', 0, 100, 5, 5, '%'], ['bad', 'The new service has a bug', true]],
    run: v => ({time: share(v.p), flow: [...(v.p < 100 ? [...oldWay('Find a lamp'), answer] : []), ...(v.p ? [['you', 'door', 'Find a lamp', 'ask'], ['door', 'neu', `${v.p}% go here`, 'ask'], v.bad ? ['neu', 'door', 'Something broke', 'fail'] : ['neu', 'door', '3 lamps', 'reply']] : [])], say: v.bad ? (v.p ? `Of 1,000 searches, ${(v.p * 10).toLocaleString('en')} hit the bug. Send them back to the old app while you fix it.` : 'Nobody notices the bug, because no one is sent there.') : v.p === 100 ? 'You can now delete search from the old app.' : 'All good so far. Raise it a little.'}),
  },
  steps: [
    {t: 'The tempting big rewrite', b: 'The team wants to build a whole new shop and switch over in one night. Meanwhile the old shop keeps changing, so the new one is always behind. The big night keeps moving.', n: 'Rewrites are risky because you learn whether they work only at the very end.', flow: [['team', 'door', 'New shop: nearly done', 'slow'], ...oldWay('Find a lamp'), answer], time: []},
    {t: 'First, add a front door', b: 'Put a small program in front of the old app. For now it passes everything straight through. Shoppers notice nothing, but you can now decide where each request goes.', n: 'All traffic goes through it, so run more than one copy and keep it simple.', flow: [...oldWay('Find a lamp'), answer], time: share(0)},
    {t: 'Move one small thing', b: 'Build search as a separate service, and leave everything else in the old app. Search is a good first choice: it is useful, and a mistake there costs nobody money.', n: 'Pick something with few ties to the rest. Payments can wait until you have practised.', flow: [['team', 'door', 'Search is ready to try', 'ask'], ['door', 'neu', 'A test search', 'ask'], ['neu', 'door', '3 lamps', 'reply']], time: share(0)},
    {t: 'Send a few people first', b: 'The front door sends 5% of searches to the new service and the rest to the old app. Compare the two: errors, speed and results.', n: 'This is called a canary release. Keep each shopper on the same side, so results do not change between clicks.', flow: [...oldWay('Find a lamp'), answer, ['you', 'door', 'Find a lamp', 'ask'], ['door', 'neu', '5% go here', 'ask'], ['neu', 'door', '3 lamps', 'reply']], time: share(5)},
    {t: 'Something breaks: go back', b: 'The new search cannot handle accents, and “café” finds nothing. You switch the front door back, and seconds later everyone is on the old search again.', n: 'Being able to undo quickly matters more than being perfect. Test the way back before you need it.', flow: [['you', 'door', 'Find café tables', 'ask'], ['door', 'neu', 'Find café tables', 'ask'], ['neu', 'door', 'Nothing found', 'fail'], ['door', 'old', 'Back to the old app', 'ask']], time: share(0)},
    {t: 'The data has to move too', b: 'The new search needs product details. The old app still owns them and announces each change, and the new service keeps its own searchable copy.', n: 'At any moment, only one side may change a piece of data. Two owners will end up disagreeing.', flow: [['old', 'data', 'The lamp is now $52', 'ask'], ['data', 'neu', 'Update your copy', 'ask']], time: share(50)},
    {t: 'Repeat, or stop', b: 'All searches now use the new service, so you delete the old search code. Then you choose the next room. The old app shrinks piece by piece, and you may stop whenever it is small enough.', n: 'This is the strangler fig pattern, named after a plant that slowly grows around a tree.', flow: [['you', 'door', 'Find a lamp', 'ask'], ['door', 'neu', 'All searches', 'rush'], ['neu', 'door', '3 lamps', 'reply'], answer], time: share(100)},
    {t: 'Try it yourself', b: 'The new service has a bug. Raise the share slowly and see how many shoppers it reaches.', n: 'Small steps keep mistakes small.', lab: 1},
  ],
};
