const write = ['you', 'a', 'Price is now $52', 'ask'], ok = ['a', 'you', 'Saved for good', 'reply'];
const time = [['Request', 40], ['Leader saves', 2], ['Majority saves', 10], ['Reply', 40]];
const names = ['b', 'c', 'd', 'e'];

export default {
  id: 'consensus', name: 'Consensus', title: 'Who is in charge here?',
  intro: 'Copies need a leader, and leaders fail. The hard part is agreeing on a new one without ever ending up with two.',
  max: 392, wait: 'The change has taken',
  nodes: {you: ['Shop server', 'sw', 'rack'], a: ['Server A', 'c', 'disk', 'member'], b: ['Server B', 'nw', 'disk', 'member'], c: ['Server C', 'ne', 'disk', 'member'], d: ['Server D', 'e', 'disk', 'member'], e: ['Server E', 'se', 'disk', 'member']},
  links: [['you', 'a'], ['b', 'a'], ['a', 'c'], ['a', 'd'], ['a', 'e'], ['b', 'c'], ['c', 'd'], ['c', 'e']],
  lab: {
    controls: [['n', 'Servers in the group', 3, 5, 1, 5, ''], ['down', 'Servers that have failed', 0, 3, 1, 1, '']],
    run: v => { const need = Math.floor(v.n / 2) + 1, up = v.n - v.down, good = up >= need, rest = names.slice(0, v.n - 1), alive = rest.slice(0, up - 1);
      return {time: good ? time : [], flow: [write, ...rest.map(k => (alive.includes(k) ? ['a', k, 'Save this', 'ask'] : ['a', k, 'No answer', 'fail'])), good ? ok : ['a', 'you', 'Cannot save right now', 'fail']], say: `A majority of ${v.n} is ${need}, and ${up} ${up === 1 ? 'is' : 'are'} running. ${good ? 'Changes are accepted.' : 'The group stops accepting changes.'}`}; },
  },
  steps: [
    {t: 'Five servers, one leader', b: 'Five servers hold the same data. To avoid arguments, one of them is the leader. Every change goes to it, and it passes the change on to the others.', n: 'These groups are usually small and hold precious things: settings, locks, or who is in charge of what. They are not for everyday data.', flow: [write, ...names.map(k => ['a', k, 'Price is now $52', 'ask'])], time: []},
    {t: 'Three out of five is enough', b: 'The leader waits until a majority has saved the change, counting itself. With three of five it is final. Two slow servers hold nobody up and catch up later.', n: 'Any two majorities share at least one server. So whoever leads next has been told about every final change.', flow: [write, ['a', 'b', 'Save this', 'ask'], ['b', 'a', 'Saved', 'reply'], ['a', 'c', 'Save this', 'ask'], ['c', 'a', 'Saved', 'reply'], ok], time},
    {t: 'The leader disappears', b: 'The leader normally sends a steady “still here”. When it goes quiet, server C stands for election and asks for votes. With its own vote and two more, it becomes the leader.', n: 'Each server waits a slightly different, random time before standing. Otherwise they would all stand at once and split the vote.', flow: [['a', 'c', 'Silence', 'fail'], ['c', 'b', 'Vote for me?', 'ask'], ['b', 'c', 'Yes', 'reply'], ['c', 'd', 'Vote for me?', 'ask'], ['d', 'c', 'Yes', 'reply'], ['c', 'e', 'I am the leader now', 'ask']], time: [['Request', 40], ['No leader', 300, 1], ...time.slice(1)]},
    {t: 'The network splits in two', b: 'A cable fails. A and B can talk to each other, and so can C, D and E. The old leader A has only two of five, so it can finish nothing. The other side has three and carries on.', n: 'Two leaders both accepting changes is called split brain. The majority rule makes it impossible for both to succeed.', flow: [write, ['a', 'b', 'Save this', 'ask'], ['a', 'c', 'Cannot reach C', 'fail'], ['a', 'you', 'Cannot save right now', 'fail'], ['c', 'd', 'I am the leader now', 'ask'], ['c', 'e', 'I am the leader now', 'ask']], time: []},
    {t: 'The old leader comes back', b: 'The cable is fixed. A hears from C, whose election was more recent. It steps down at once, throws away what it never finished and copies what it missed.', n: 'Elections are numbered, and the higher number always wins. That settles any dispute without discussion.', flow: [['c', 'a', 'Election 8: I lead', 'ask'], ['a', 'c', 'Mine was 7. I follow', 'reply'], ['c', 'a', 'Here is what you missed', 'rush']], time: []},
    {t: 'Why not four servers?', b: 'A majority of three is two, so one may fail. A majority of four is three, so again only one may fail. The fourth server costs money and gains nothing. Five survives two failures.', n: 'That is why these groups have three or five members. Put them in separate buildings, or one power cut takes them all.', flow: names.map(k => ['a', k, 'Still here', 'ask']), time: []},
    {t: 'Try it yourself', b: 'Change the size of the group and break some servers.', n: 'Stopping is the safe choice. A group that cannot agree should refuse rather than guess.', lab: 1},
  ],
};
