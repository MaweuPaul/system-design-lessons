const go = ['you', 'co', 'Book my trip', 'ask'], flight = [['co', 'fly', 'Hold a seat', 'ask'], ['fly', 'co', 'Seat 12A held', 'reply']];
const hotel = [['co', 'hot', 'Hold a room', 'ask'], ['hot', 'co', 'Room held', 'reply']], card = [['co', 'card', 'Charge $640', 'slow'], ['card', 'co', 'Paid', 'reply']];
const undoFlight = [['co', 'fly', 'Release seat 12A', 'ask'], ['fly', 'co', 'Released', 'reply']], undoHotel = [['co', 'hot', 'Release the room', 'ask'], ['hot', 'co', 'Released', 'reply']];
const sorry = ['co', 'you', 'Sorry, not booked', 'fail'], booked = ['co', 'you', 'Your trip is booked', 'reply'];
const F = ['Hold seat', 200], H = ['Hold room', 150], C = ['Charge card', 600, 1], req = ['Request', 40], rep = ['Reply', 40], undo = n => [`Undo ${n}`, 100];
const outcomes = [
  {time: [req, F, H, C, rep], flow: [go, ...flight, ...hotel, ...card, booked], say: 'Everything worked, so nothing is undone.'},
  {time: [req, F, rep], flow: [go, flight[0], ['fly', 'co', 'No seats left', 'fail'], sorry], say: 'The first step failed, so there is nothing to undo.'},
  {time: [req, F, H, undo('seat'), rep], flow: [go, ...flight, hotel[0], ['hot', 'co', 'Hotel is full', 'fail'], ...undoFlight, sorry], say: 'The seat is released.'},
  {time: [req, F, H, C, undo('room'), undo('seat'), rep], flow: [go, ...flight, ...hotel, card[0], ['card', 'co', 'Card declined', 'fail'], ...undoHotel, ...undoFlight, sorry], say: 'The room and the seat are released, newest first.'},
];

export default {
  id: 'saga', name: 'Sagas', title: 'A trip booked in three places',
  intro: 'A flight, a hotel and a payment live in three separate systems. There is no single undo button, so you build one.',
  max: 1230, wait: 'The traveller has waited',
  nodes: {you: ['Your browser', 'sw', 'screen'], log: ['Progress log', 'nw', 'cards', 'progress'], co: ['Trip coordinator', 'c', 'rack', 'coordinator'], fly: ['Flights', 'ne', 'globe', 'service'], hot: ['Hotels', 'se', 'disk', 'service'], card: ['Card provider', 'e', 'card']},
  links: [['you', 'co'], ['log', 'co'], ['co', 'fly'], ['co', 'hot'], ['co', 'card']],
  lab: {controls: [['fail', 'Step that fails (0 is none)', 0, 3, 1, 2, '']], run: v => outcomes[v.fail]},
  steps: [
    {t: 'Three systems, one trip', b: 'A coordinator books the trip one step at a time: hold a seat, hold a room, charge the card. Each system saves its own part and knows nothing about the others.', n: 'A transaction works inside one database. Across separate systems, you need another way to keep things straight.', flow: outcomes[0].flow, time: outcomes[0].time},
    {t: 'The hotel is full', b: 'The seat is already held when the hotel says no. The coordinator goes back and releases the seat, and tells the traveller it did not work out.', n: 'This chain of steps, each with its own undo, is called a saga. The undo steps are called compensating actions.', flow: outcomes[2].flow, time: outcomes[2].time},
    {t: 'Put the hard-to-undo step last', b: 'A held seat is easy to release. A card payment is not: refunds take days and upset people. So the coordinator charges only once everything else is in place.', n: 'That is the point of no return. Steps before it can be undone. Steps after it, like sending the tickets, must be repeated until they work.', flow: [...flight, ...hotel, ...card, booked], time: outcomes[0].time},
    {t: 'What if the undo fails?', b: 'The coordinator asks for the seat to be released, and the flight system is down. It keeps trying, waiting longer each time. If that fails for long enough, a person gets a task.', n: 'An undo has to be safe to repeat, because you will not always know whether the last attempt worked.', flow: [['co', 'fly', 'Release seat 12A', 'slow'], ['fly', 'co', 'No answer', 'fail'], ...undoFlight], time: []},
    {t: 'What if the coordinator crashes?', b: 'It writes every step in a log before moving on. After a restart it reads the log, sees that the seat is held and the room is not, and continues from there.', n: 'Without this log, half-finished trips would stay that way forever.', flow: [['co', 'log', 'Seat held', 'ask'], ['co', 'log', 'Crashed', 'fail'], ['log', 'co', 'Last step: seat held', 'reply'], ...hotel], time: []},
    {t: 'Others can see the middle', b: 'While your trip is being booked, someone else sees that seat as taken. A minute later it may be free again. A saga does not hide its unfinished work.', n: 'Give the middle a name people understand, such as “held for 10 minutes”, instead of showing it as sold.', flow: [['co', 'fly', 'Is 12A free?', 'ask'], ['fly', 'co', 'Held for 10 minutes', 'reply'], ['co', 'you', 'Try again shortly', 'reply']], time: []},
    {t: 'Try it yourself', b: 'Choose which step fails: 1 is the flight, 2 the hotel and 3 the card. Watch what gets undone.', n: 'The later the failure, the more there is to undo. Put the steps most likely to fail first.', lab: 1},
  ],
};
