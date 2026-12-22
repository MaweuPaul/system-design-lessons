const show1 = ['you', 'api', 'Show the reviews', 'ask'],
  got = ['api', 'you', 'Here are the reviews', 'reply'],
  post = ['you', 'api', 'Post my review', 'ask'],
  write = [
    ['api', 'main', 'Save the review', 'ask'],
    ['main', 'api', 'Saved', 'reply'],
  ],
  sync = ['main', 'copy', 'New review to copy', 'ask'],
  mine = ['you', 'api', 'Show my review', 'ask'];
const readT = (n, ms, slow) => [
  ['Request', 40],
  [n, ms, slow],
  ['Reply', 40],
];

export default {
  id: 'copies',
  name: 'Database copies',
  title: 'When one database is not enough',
  intro: 'Most visitors only read. Give them a copy to read from, and learn why it is sometimes a moment behind.',
  max: 160,
  wait: 'The visitor has waited',
  nodes: {you: ['Your browser', 'sw', 'screen'], api: ['Shop server', 'c', 'rack'], main: ['Main database', 'ne', 'disk'], copy: ['Read copy', 'se', 'disk']},
  links: [
    ['you', 'api'],
    ['api', 'main'],
    ['api', 'copy'],
    ['main', 'copy'],
  ],
  lab: {
    controls: [
      ['lag', 'The copy is behind by', 0, 5000, 250, 2000, 'ms'],
      ['gap', 'You refresh after', 0, 5000, 250, 1000, 'ms'],
      ['own', 'Read my own changes from the main database', false],
    ],
    run: v => {
      const ok = v.own || v.gap >= v.lag,
        s = v.own ? 'main' : 'copy';
      return {
        time: v.own ? readT('Main database', 40) : readT('Read copy', 20),
        flow: [
          post,
          ...write,
          ['api', 'you', 'Thanks for the review', 'reply'],
          ...(v.gap >= v.lag ? [sync] : []),
          mine,
          ['api', s, 'Find their review', 'ask'],
          [s, 'api', ok ? 'Found it' : 'No such review', ok ? 'reply' : 'fail'],
          ['api', 'you', ok ? 'Here is your review' : 'No review yet', 'reply'],
          ...(v.gap < v.lag ? [sync] : []),
        ],
        say: ok ? 'Your review is there when you refresh.' : 'Your review seems to be missing when you refresh.',
      };
    },
  },
  steps: [
    {
      t: 'One database does everything',
      b: 'Reading reviews, posting reviews, taking orders: it all lands on one database. As the shop gets busier, every request waits longer for its turn.',
      n: 'Before adding machines, check for a slow query. A missing index is a much cheaper fix.',
      flow: [show1, ['api', 'main', 'Get the reviews', 'slow'], ['main', 'api', '212 reviews', 'reply'], got],
      time: readT('Busy database', 80, 1),
    },
    {
      t: 'Send the readers to a copy',
      b: 'Far more people read reviews than write them. A second database holds the same data and answers the readers, so the main one has room to breathe.',
      n: 'You can add more copies as readers grow. This does nothing for writes.',
      flow: [show1, ['api', 'copy', 'Get the reviews', 'ask'], ['copy', 'api', '212 reviews', 'reply'], got],
      time: readT('Read copy', 20),
    },
    {
      t: 'All changes go to the main one',
      b: 'A new review is saved in the main database, which then passes it on to the copy. With one place for changes, two databases can never disagree about who is right.',
      n: 'The visitor gets their reply before the copy is updated. That keeps saving fast, and causes the next problem.',
      flow: [post, ...write, ['api', 'you', 'Thanks for the review', 'reply'], sync],
      time: readT('Save review', 20),
    },
    {
      t: 'The copy is a moment behind',
      b: 'You post a review and refresh at once. The page reads from the copy, which has not heard about it yet. Your review seems to be lost.',
      n: 'The delay is called replication lag. It is usually tiny, but grows when the main database is busy.',
      flow: [mine, ['api', 'copy', 'Find their review', 'ask'], ['copy', 'api', 'No such review', 'fail'], ['api', 'you', 'No review yet', 'reply'], sync],
      time: readT('Read copy', 20),
    },
    {
      t: 'Show people their own changes',
      b: 'For a short while after you post, the server reads your pages from the main database. You see your review immediately. Everyone else can wait a second.',
      n: 'Do the same wherever a stale answer costs money, such as the last lamp in stock.',
      flow: [mine, ['api', 'main', 'Find their review', 'ask'], ['main', 'api', 'Found it', 'reply'], ['api', 'you', 'Here is your review', 'reply']],
      time: readT('Main database', 40),
    },
    {
      t: 'What if the main database fails?',
      b: 'The server waits one second, gives up and asks the visitor to try again. The copy is then promoted to be the new main database.',
      n: 'Anything the copy had not received yet can be lost. A copy is also not a backup: it repeats an accidental delete too.',
      flow: [
        post,
        ['api', 'main', 'Save the review', 'slow'],
        ['api', 'you', 'Please try again shortly', 'fail'],
        ['api', 'copy', 'You are the main database now', 'ask'],
      ],
      time: [
        ['Request', 40],
        ['Time limit', 1000, 1],
        ['Reply', 40],
      ],
    },
    {
      t: 'Try it yourself',
      b: 'Post a review, then refresh. Change how far behind the copy is and how soon you look.',
      n: 'Reading from the main database costs 20 ms more here, but the answer is always current.',
      lab: 1,
    },
  ],
};
