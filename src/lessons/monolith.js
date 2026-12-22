const open = ['you', 'app', 'Buy 1 lamp', 'ask'], ok = ['app', 'you', 'Thank you', 'reply'], save = [['app', 'db', 'Save order and stock', 'ask'], ['db', 'app', 'Both saved', 'reply']];
const time = [['Request', 40], ['Work inside the app', 5], ['Database', 20], ['Reply', 40]];

export default {
  id: 'monolith', name: 'Monoliths', title: 'One program that does it all',
  intro: 'Products, basket, payments and emails in a single app. It sounds old-fashioned, and it is often exactly right.',
  max: 105, wait: 'The shopper has waited',
  nodes: {you: ['Shoppers', 'sw', 'crowd'], team: ['Developers', 'nw', 'crowd', 'developers'], app: ['The shop app', 'c', 'rack', 'monolith'], db: ['One database', 'ne', 'disk'], two: ['Second copy', 'se', 'rack', 'monolith'], photo: ['Photo tool', 'e', 'rack', 'service']},
  links: [['you', 'app'], ['team', 'app'], ['app', 'db'], ['app', 'two'], ['app', 'photo']],
  lab: {
    controls: [['bug', 'The photo tool has a bad bug', true], ['apart', 'Run the photo tool as its own program', false]],
    run: v => { const down = v.bug && !v.apart; return {time: down ? [] : time, flow: [...(v.bug ? [['app', 'photo', 'Resize this photo', 'ask'], ['photo', 'app', v.apart ? 'Photo tool crashed' : 'The whole app crashed', 'fail']] : []), open, down ? ['app', 'you', 'The shop is closed', 'fail'] : ok], say: !v.bug ? 'With no bug, both choices work.' : v.apart ? 'Photos stop working, but people can still buy.' : 'A bug in a side job closes the whole shop.'}; },
  },
  steps: [
    {t: 'Everything in one app', b: 'One program shows the products, fills the basket, takes the payment and sends the email. It has one database. You start it, and the whole shop is open.', n: 'This is called a monolith. The word sounds negative, but it only means “built as one piece”.', flow: [open, ...save, ok], time},
    {t: 'Its parts talk instantly', b: 'When the basket needs a price, it simply asks another part of the same program. No message crosses a network, so it is very fast and nothing gets lost on the way.', n: 'It also makes problems easier to find. You can follow one request from start to finish in one place.', flow: [open, ok], time},
    {t: 'Saving is all or nothing', b: 'The order and the stock live in the same database, so they can be saved as one. Either both change or neither does.', n: 'Remember how much work the outbox and the saga are? In a monolith with one database, you often need neither.', flow: [open, ...save], time},
    {t: 'Too busy? Run copies', b: 'You can start several identical copies of the app and share the visitors between them. Each copy contains everything, even the parts that are not busy.', n: 'A monolith can serve a great many people this way. The shared database is usually the first real limit.', flow: [['you', 'app', 'Half the visitors', 'rush'], ['app', 'two', 'The other half', 'rush'], ok], time},
    {t: 'One release for everyone', b: 'To change one word in an email, you release the entire app. With one team that is easy. With many teams, everyone waits for everyone else’s work to be ready.', n: 'This, more than speed, is why large companies split their apps.', flow: [['team', 'app', 'New email text', 'ask'], ['team', 'app', 'Payments: not ready yet', 'slow'], ['app', 'team', 'Release delayed', 'fail']], time: []},
    {t: 'Keep the rooms tidy', b: 'You can have clear walls inside one app. Payments may only talk to orders through one agreed door. You keep the simple life, and splitting later becomes much easier.', n: 'This is called a modular monolith. It is a good goal for most growing shops.', flow: [['team', 'app', 'A clear wall between parts', 'ask'], open, ok], time},
    {t: 'Try it yourself', b: 'A bug in the photo tool crashes the program it runs in. See what else goes down with it.', n: 'You do not have to split everything. Moving one risky or hungry part out is often enough.', lab: 1},
  ],
};
