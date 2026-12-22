const add = ['app', 'q', 'Make receipt 1042', 'ask'], thanks = ['app', 'you', 'Thank you', 'reply'], buy = ['you', 'app', 'Buy 1 lamp', 'ask'];
const time = [['Request', 40], ['Save and note it', 15], ['Reply', 40]];

export default {
  id: 'queue', name: 'Queues and workers', title: 'Do it soon, not right now',
  intro: 'Some work has to happen, but nobody needs to wait for it. Put it in a line, say thank you, and let someone else pick it up.',
  max: 1595, wait: 'The shopper has waited',
  nodes: {you: ['Shopper', 'sw', 'screen'], app: ['Shop server', 'c', 'rack'], q: ['Queue', 'ne', 'list'], a: ['Worker A', 'e', 'mail'], b: ['Worker B', 'se', 'mail'], dead: ['Problem box', 'nw', 'crate', 'dead']},
  links: [['you', 'app'], ['app', 'q'], ['q', 'a'], ['q', 'b'], ['q', 'dead']],
  lab: {
    controls: [['in', 'New jobs each minute', 10, 300, 10, 120, ''], ['w', 'Workers', 1, 10, 1, 1, '']],
    run: v => { const can = v.w * 40, d = v.in - can; return {time, flow: [['app', 'q', `${v.in} jobs a minute`, 'rush'], ['q', 'a', 'Next job', d > 0 ? 'slow' : 'ask'], ...(v.w > 1 ? [['q', 'b', 'Next job', 'ask']] : [])], say: d > 0 ? `${v.w} ${v.w === 1 ? 'worker does' : 'workers do'} ${can} jobs a minute. After an hour, ${(d * 60).toLocaleString('en')} jobs are waiting.` : `${v.w} ${v.w === 1 ? 'worker does' : 'workers do'} up to ${can} jobs a minute, so the line stays short.`}; },
  },
  steps: [
    {t: 'Everything while you wait', b: 'The server saves the order, makes the receipt, sends the email and tells the warehouse. The shopper looks at a spinning circle the whole time.', n: 'Ask for each piece of work: does the shopper need this before we say thank you?', flow: [buy, ['app', 'you', 'Making the receipt…', 'slow'], thanks], time: [['Request', 40], ['Save order', 15], ['Receipt and email', 1500, 1], ['Reply', 40]]},
    {t: 'Write it down and move on', b: 'The server puts a note in a line: “make receipt 1042”. Then it says thank you right away. A worker takes the note and does the job a moment later.', n: 'A queue separates the two sides. The server does not need to know who does the work, or when.', flow: [buy, add, thanks, ['q', 'a', 'Make receipt 1042', 'ask']], time},
    {t: 'A line soaks up the rush', b: 'At noon, 500 orders arrive in one minute. The workers keep their usual speed, and the line gets longer. By one o’clock it is empty again.', n: 'Watch how long the oldest note has been waiting. It tells you more than the number of notes.', flow: [['app', 'q', '500 receipts', 'rush'], ['q', 'a', 'One by one', 'ask'], ['a', 'q', 'Next, please', 'reply']], time},
    {t: 'More hands', b: 'If the line stays long, add workers. Each note goes to one of them, so they share the work without talking to each other.', n: 'They may finish in another order than the notes arrived. If order matters, a stream may suit you better.', flow: [['q', 'a', 'Receipt 1042', 'ask'], ['q', 'b', 'Receipt 1043', 'ask'], ['b', 'q', 'Done', 'reply'], ['a', 'q', 'Done', 'reply']], time},
    {t: 'What if a worker falls over?', b: 'Worker A takes a note and crashes. The queue has only hidden the note, not thrown it away. When no “done” comes in time, the note appears again and B takes it.', n: 'Choose this time a bit longer than the job normally takes. Otherwise two workers do the same job.', flow: [['q', 'a', 'Receipt 1042', 'ask'], ['a', 'q', 'Crashed', 'fail'], ['q', 'b', 'Receipt 1042', 'ask'], ['b', 'q', 'Done', 'reply']], time},
    {t: 'So the same note can come twice', b: 'Perhaps A had sent the email just before it crashed. Now B sends it again. Workers should check first: has receipt 1042 already gone out?', n: 'Most queues promise “at least once”, not “exactly once”. Make each job safe to repeat.', flow: [['q', 'b', 'Receipt 1042', 'ask'], ['b', 'q', 'Already sent, skip it', 'reply']], time},
    {t: 'Notes that never work', b: 'One note has a broken address. Every worker tries it, fails and puts it back, for ever. After a few tries, move it to a separate box where a person can look at it.', n: 'This is called a dead-letter queue. Set an alarm on it, or nobody will ever look.', flow: [['q', 'a', 'Receipt 1050', 'ask'], ['a', 'q', 'Failed', 'fail'], ['q', 'b', 'Receipt 1050', 'ask'], ['b', 'q', 'Failed', 'fail'], ['q', 'dead', 'For a person', 'ask']], time},
    {t: 'Try it yourself', b: 'Change how many jobs arrive and how many workers there are. Each worker does 40 a minute.', n: 'A line that only grows is not a line. It is a warning.', lab: 1},
  ],
};
