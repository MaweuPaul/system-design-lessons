const home = [['On your own screen', 1]], far = [['To the server', 60], ['Put in order', 2], ['To Ben', 60]];
const ana = ['ana', 'srv', 'Add “red” at 4', 'ask'], ben = ['ben', 'srv', 'Delete letter 9', 'ask'];

export default {
  id: 'together', name: 'A shared document', title: 'Design a shared document',
  intro: 'Two people type in the same sentence at the same time, and neither loses a letter. It looks like magic, but it is careful bookkeeping.',
  max: 1000, wait: 'Until the letter is visible',
  nodes: {ana: ['Ana', 'nw', 'screen'], ben: ['Ben', 'sw', 'screen'], srv: ['Document server', 'c', 'paper', 'sharedoc'], log: ['List of changes', 'ne', 'list', 'changelog'], snap: ['Saved pages', 'e', 'disk'], tab: ['Ana’s tablet, offline', 'se', 'screen']},
  links: [['ana', 'srv'], ['ben', 'srv'], ['srv', 'log'], ['log', 'snap'], ['srv', 'tab'], ['srv', 'snap']],
  lab: {
    controls: [['ms', 'Time to the server and back', 10, 1000, 10, 200, ' ms'], ['now', 'Show your own letters at once', false]],
    run: v => ({w: 'Until you see your own letter', time: v.now ? home : [['To the server and back', v.ms, v.ms > 150]], flow: [ana, ['srv', 'log', 'Change 57', 'ask'], ['srv', 'ana', 'Confirmed', 'reply'], ['srv', 'ben', 'Change 57', 'reply']], say: v.now ? `Typing feels instant. Ben sees it after about ${v.ms} ms.` : v.ms > 150 ? 'Every letter appears late. Nobody can write like this.' : 'A short delay, and still a little annoying.'}),
  },
  steps: [
    {t: 'Last one wins, everyone loses', b: 'Ana and Ben both open the page. Ana saves the whole page, then Ben saves the whole page. Ben’s version covers Ana’s, and her work is gone.', n: 'It is the lost lamp from “Two people at once”, but with sentences.', flow: [['ana', 'srv', 'The whole page', 'ask'], ['ben', 'srv', 'The whole page', 'ask'], ['srv', 'ana', 'Your text is gone', 'fail']], time: far},
    {t: 'Send the change, not the page', b: 'Instead, send only what happened: “add red at position 4”. That is tiny, and two small changes in different places do not get in each other’s way.', n: 'Changes travel over an open line, like the one in the chat app.', flow: [ana, ['srv', 'log', 'Change 57', 'ask'], ['srv', 'ben', 'Add “red” at 4', 'reply']], time: far},
    {t: 'Your own letters come first', b: 'If you had to wait for the server after each letter, typing would feel like walking through mud. So your letter appears at once, and is sent in the background.', n: 'The page trusts that all will be well, and corrects itself if not. This is an optimistic update.', flow: [ana, ['srv', 'ana', 'Confirmed: change 57', 'reply']], time: home},
    {t: 'Position 9 is no longer position 9', b: 'Ben wants to delete letter 9. But Ana has just put three letters in front of it, so his letter is now number 12. The server adjusts his change before using it.', n: 'This is operational transformation. Google Docs is the famous example.', flow: [ana, ben, ['srv', 'log', '9 becomes 12', 'ask'], ['srv', 'ana', 'Delete letter 12', 'reply']], time: far},
    {t: 'Or give each letter a name', b: 'Another way: every letter gets its own fixed name. Ben says “delete letter b7”, wherever it is now. Changes can then arrive in any order, and everyone ends up with the same text.', n: 'Data that merges by itself like this is called a CRDT. It works even without a server in the middle.', flow: [['ana', 'srv', 'New letters a1, a2, a3', 'ask'], ['ben', 'srv', 'Delete b7', 'ask'], ['srv', 'ana', 'Delete b7', 'reply'], ['srv', 'ben', 'New a1, a2, a3', 'reply']], time: far},
    {t: 'Writing on a plane', b: 'Ana’s tablet has no connection. She keeps writing, and the tablet keeps a list of changes. When she lands, it sends the list and gets what Ben did meanwhile.', n: 'The program can merge the letters. Whether the sentence still makes sense, only people can judge.', flow: [['tab', 'srv', 'No connection', 'fail'], ['tab', 'srv', 'Back! 84 changes', 'rush'], ['srv', 'tab', 'And 31 from Ben', 'reply']], time: []},
    {t: 'Not the whole story every time', b: 'After a year, a page has a hundred thousand changes. Replaying them all to open it would be slow. So save the finished page now and then, and replay only what came after.', n: 'The list also gives you a history: who wrote what, and a way back to yesterday.', flow: [['log', 'snap', 'The page at 100,000', 'ask'], ['ben', 'srv', 'Open the page', 'ask'], ['snap', 'srv', 'Page at 100,000', 'reply'], ['log', 'srv', 'And 12 changes since', 'reply'], ['srv', 'ben', 'Here it is', 'reply']], time: []},
    {t: 'Try it yourself', b: 'Move the server further away. Then show your own letters at once.', n: 'What feels quick is often a matter of what you show first.', lab: 1},
  ],
};
