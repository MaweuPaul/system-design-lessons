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
import names from './names.js';
import queues from './queues.js';
import containers from './containers.js';
import search from './search.js';
import locks from './locks.js';
import backups from './backups.js';
import notify from './notifications.js';
import together from './shared-document.js';
import kafka from './kafka.js';
import redis from './redis.js';
import versions from './versions.js';
import storage from './storage.js';
import quorum from './quorum.js';
import clocks from './clocks.js';
import bigdata from './big-data.js';
import aichat from './ai-chat.js';
import monolith from './monolith.js';
import micro from './microservices.js';
import split from './splitting.js';
import sharding from './sharding.js';
import ring from './hash-ring.js';
import streams from './event-streams.js';
import outbox from './outbox.js';
import saga from './saga.js';
import consensus from './consensus.js';
import secure from './secure.js';
import retry from './retry.js';
import webhook from './webhook.js';
import regions from './regions.js';
import pay from './payments.js';
import crawler from './crawler.js';
import game from './game.js';
import suggest from './suggest.js';
import tcp from './tcp.js';
import cluster from './cluster.js';
import vector from './vector.js';
import count from './counting.js';
import speed from './speed.js';
import napkin from './napkin.js';
import grow from './grow.js';
import transact from './transact.js';
import live from './live.js';
import nines from './nines.js';
import find from './find.js';
import allow from './allow.js';
import test from './test.js';
import plan from './plan.js';
import windows from './window.js';

// The learning path: [level, stage, lessons]
export const groups = [
  ['Beginner', 'How a shop works', [order, names, indexes, caching, queues, balancing, speed, grow]],
  ['Beginner', 'Bigger and tougher', [edge, copies, limits, retry, breaker]],
  ['Beginner', 'Safe and watched', [secure, login, allow, monitor, nines]],
  ['Beginner', 'Everyday skills', [api, live, files, containers, test, release]],
  ['Intermediate', 'One app or many', [monolith, micro, find, split]],
  ['Intermediate', 'More data', [databases, locks, transact, search, ids, sharding, ring, streams, windows]],
  ['Intermediate', 'Staying correct', [outbox, webhook, saga, consensus]],
  ['Intermediate', 'On a bad day', [overload, partition, backups, regions]],
  ['Design it', 'Before you draw', [napkin, plan]],
  ['Design it', 'Put it all together', [short, chat, notify, feed, suggest, ticket, pay, video, ride, together, crawler, game]],
  ['Advanced', 'Open the box', [kafka, redis, versions, storage, tcp]],
  ['Advanced', 'Many machines, one answer', [quorum, clocks, cluster]],
  ['Advanced', 'Too much to read', [bigdata, count, vector, aichat]],
];
export const lessons = groups.flatMap(g => g[2]);
export const levelOf = lesson => groups.find(g => g[2].includes(lesson))[0];
