/* One file per lesson. To add one: create the file, import it here and put it in a group.

 nodes: key: [label, slot, object, machine?]   objects are drawn in src/stage/objects.jsx
 links: [node, node]
 steps: {t: title, b: text, n: tip, flow, time}   the last step uses lab: 1 instead of flow and time
 flow:  [from, to, message, kind]   kind: ask | reply | slow | rush (a crowd) | fail
 time:  [name, ms, slow?]           the wait so far; max is what fills the bar; unit replaces ms
 lab:   controls [id, label, min, max, step, start, unit] or [id, label, true/false]
        run(values) returns {time, flow, say?} */
import order from './order.js';
import indexes from './indexes.js';
import caching from './caching.js';
import edge from './edge.js';
import balancing from './load-balancing.js';
import copies from './database-copies.js';
import limits from './rate-limits.js';
import breaker from './circuit-breaker.js';
import login from './login.js';
import monitor from './monitoring.js';
import databases from './databases.js';
import short from './short-links.js';
import chat from './chat.js';
import feed from './news-feed.js';
import ticket from './ticket-sale.js';
import api from './apis.js';
import files from './files.js';
import release from './releases.js';
import overload from './overload.js';
import ids from './unique-ids.js';
import partition from './partition.js';
import video from './video.js';
import ride from './ride.js';
import monolith from './monolith.js';
import micro from './microservices.js';
import split from './splitting.js';
import sharding from './sharding.js';
import ring from './hash-ring.js';
import streams from './event-streams.js';
import outbox from './outbox.js';
import saga from './saga.js';
import consensus from './consensus.js';

// The learning path: [level, stage, lessons]
export const groups = [
  ['Beginner', 'How a shop works', [order, indexes, caching, balancing]],
  ['Beginner', 'Bigger and tougher', [edge, copies, limits, breaker]],
  ['Beginner', 'Safe and watched', [login, monitor]],
  ['Beginner', 'Everyday skills', [api, files, release]],
  ['Intermediate', 'One app or many', [monolith, micro, split]],
  ['Intermediate', 'More data', [databases, ids, sharding, ring, streams]],
  ['Intermediate', 'Staying correct', [outbox, saga, consensus]],
  ['Intermediate', 'On a bad day', [overload, partition]],
  ['Design it', 'Put it all together', [short, chat, feed, ticket, video, ride]],
];
export const lessons = groups.flatMap(g => g[2]);
export const levelOf = lesson => groups.find(g => g[2].includes(lesson))[0];
