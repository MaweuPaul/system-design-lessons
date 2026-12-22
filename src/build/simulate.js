// The machines you can build with. "each" is what one machine manages in a second. All numbers are simple examples.
export const KINDS = {
  users: {name: 'Visitors', thing: 'crowd', at: [110, 290], about: 'Everyone who opens your site.'},
  edge: {name: 'Edge network', thing: 'globe', at: [300, 130], cost: 2, about: 'Keeps pictures close to visitors.'},
  lb: {name: 'Load balancer', thing: 'turntable', at: [300, 290], cost: 1, about: 'Shares visitors among servers. Counts as a pair, so it does not fail alone.'},
  server: {name: 'Server', thing: 'rack', at: [490, 290], cost: 2, each: 1000, many: 9, about: '1,000 requests a second each.'},
  files: {name: 'File storage', thing: 'crate', at: [490, 130], cost: 1, about: 'Holds pictures and other files.'},
  cache: {name: 'Cache', thing: 'chip', at: [690, 130], cost: 2, about: 'Answers 9 of 10 questions from memory.'},
  db: {name: 'Database', thing: 'disk', at: [690, 290], cost: 4, each: 2000, about: '2,000 questions a second.'},
  queue: {name: 'Queue', thing: 'list', at: [690, 450], cost: 1, about: 'Holds slow jobs for later.'},
  copy: {name: 'Live copy', thing: 'disk', at: [880, 190], cost: 3, each: 2000, many: 5, about: 'A copy of the database. It can take over.'},
  worker: {name: 'Worker', thing: 'mail', at: [880, 450], cost: 1, each: 40, many: 9, about: 'Does 40 slow jobs a second.'},
};
const PAIRS = 'users-edge users-lb users-server edge-lb edge-server edge-files lb-server server-files server-cache server-db server-queue server-copy db-copy queue-worker worker-files worker-db'.split(' ');
export const pair = (a, b) => PAIRS.find(p => p === `${a}-${b}` || p === `${b}-${a}`);

const ROOM = 0.901; // about 90%, allowing for rounding. Above this a machine has no room left for a busy minute
const JOB = 20; // a slow job done by the server itself costs as much as 20 normal requests
const n = x => Math.round(x).toLocaleString('en');

/* build: {machines: {server: 3, …}, links: ['users-lb', …]}
   load: {rps, reads, pics, jobs, far}, shares between 0 and 1, jobs per second */
function once({machines: m, links}, {rps, reads = 0.9, pics = 0, jobs = 0, far = false}) {
  const on = p => links.includes(p) && p.split('-').every(k => k === 'users' || m[k]);
  const load = {}, flow = {}, wrong = [], say = (at, text) => wrong.push({at, text});
  const send = (p, amount) => { if (amount > 0) flow[p] = (flow[p] || 0) + amount; };

  const viaEdge = on('users-edge'), toLb = on('users-lb') ? 'users-lb' : viaEdge && on('edge-lb') ? 'edge-lb' : '';
  const byLb = toLb && on('lb-server'), direct = on('users-server') ? 'users-server' : viaEdge && on('edge-server') ? 'edge-server' : '';
  const open = !!(byLb || direct), pages = rps * (1 - pics), pictures = rps * pics;

  if (!open) say('users', !m.server ? 'Visitors need a server to talk to.' : m.lb && !on('lb-server') ? 'The load balancer is not connected to a server yet.' : 'No road leads from the visitors to a server. Tap one, then the other, to connect them.');
  const edgeWorks = viaEdge && pictures > 0 && (on('edge-files') || open), missed = edgeWorks ? pictures * 0.1 : 0;
  const atServer = pages + (edgeWorks ? (on('edge-files') ? 0 : missed) : pictures);
  const hasFiles = !pictures || on('edge-files') || on('server-files');
  if (!hasFiles) say('server', 'The pictures have no home. Add file storage and connect it.');

  const later = on('server-queue') && on('queue-worker'), copies = m.server || 0, used = byLb ? copies : Math.min(1, copies);
  if (open && !byLb && copies > 1) say('server', `Without a load balancer, all visitors land on one server. The other ${copies - 1 === 1 ? 'one does' : `${copies - 1} do`} nothing.`);
  const work = atServer + (later ? jobs : jobs * JOB);

  let page = 0;
  if (open) {
    if (viaEdge) send('users-edge', byLb && toLb === 'users-lb' ? pictures : direct === 'users-server' && !byLb ? pictures : rps);
    if (byLb) { send(toLb, toLb === 'users-lb' ? (edgeWorks ? pages : rps) : atServer); send('lb-server', atServer); } else send(direct, atServer);
    if (edgeWorks && on('edge-files')) send('edge-files', missed); else if (on('server-files')) send('server-files', edgeWorks ? missed : pictures);
    load.server = work / (KINDS.server.each * used);
    if (load.server > ROOM) say('server', `${used === 1 ? 'The server gets' : 'The servers get'} ${n(work)} requests’ worth of work, and ${used === 1 ? 'it manages' : 'together they manage'} ${n(used * KINDS.server.each)}. Leave some room, too.`);

    if (!on('server-db')) say('server', m.db ? 'The server is not connected to the database.' : 'There is nowhere to keep the data. Add a database.');
    const asked = pages * reads * (on('server-cache') ? 0.1 : 1), writes = pages * (1 - reads), copy = on('server-copy') && on('db-copy');
    if (on('server-cache')) { load.cache = Math.min(0.8, pages * reads / 50000); send('server-cache', pages * reads); }
    if (on('server-db')) {
      const here = writes + (copy ? 0 : asked);
      load.db = here / KINDS.db.each; send('server-db', here);
      if (load.db > ROOM) say('db', `The database is asked ${n(here)} times a second and manages ${n(KINDS.db.each)}.`);
      if (on('db-copy')) { load.copy = (writes + (copy ? asked / m.copy : 0)) / KINDS.copy.each; send('db-copy', writes || 1); if (copy) send('server-copy', asked); if (load.copy > ROOM) say('copy', 'The live copies are too busy.'); }
      else if (m.copy) say('copy', 'The live copy is not connected to the database, so it copies nothing.');
    }
    if (jobs && later) {
      load.worker = jobs / (KINDS.worker.each * m.worker); send('server-queue', jobs); send('queue-worker', jobs);
      if (load.worker > ROOM) say('worker', `${n(jobs)} jobs arrive each second and the workers manage ${n(KINDS.worker.each * m.worker)}. The queue keeps growing.`);
    } else if (jobs) say('server', m.queue || m.worker ? 'Slow jobs still run in the server. Connect it to the queue, and the queue to the workers.' : 'The server does the slow jobs itself, while the visitor waits.');
    page = (far ? 200 : 40) + 20 + (on('server-cache') ? 5 : 30) + (jobs && !later ? 1500 : 0);
  }
  const busy = Object.values(load).some(x => x > ROOM), ok = open && on('server-db') && hasFiles && !busy;
  const spare = byLb && copies > 1 && work / (KINDS.server.each * (copies - 1)) <= 1;
  return {
    load, flow, wrong, open, page: Math.round(page), picture: pictures ? (edgeWorks ? 20 : far ? 220 : 60) : 0,
    cost: Object.entries(m).reduce((s, [k, c]) => s + (KINDS[k].cost || 0) * c, 0),
    all: ok, serverDown: ok && spare, dbDown: ok && on('db-copy'), jobs: ok && (!jobs || later),
  };
}

const without = ({machines, links}, k) => { const {[k]: n, ...rest} = machines; return {links, machines: n > 1 ? {...rest, [k]: n - 1} : rest}; };
// The same system on a bad day: twice the visitors, an empty cache, one worker fewer.
export function simulate(build, load) {
  const r = once(build, load);
  return {...r, spike: r.all && once(build, {...load, rps: load.rps * 2}).all, cacheDown: r.all && once(without(build, 'cache'), load).all, workerDown: r.jobs && once(without(build, 'worker'), load).jobs};
}

// Goals: [kind, limit]. Each gives a sentence and whether it is met.
export const GOALS = {
  all: () => ['Everyone gets an answer', r => r.all, 'Something is missing or too busy.'],
  page: ms => [`Pages arrive within ${ms} ms`, r => r.open && r.page <= ms && r.all, r => (r.open ? `Now ${n(r.page)} ms, or the site is too busy.` : 'Nobody gets a page yet.')],
  picture: ms => [`Pictures arrive within ${ms} ms`, r => r.all && r.picture <= ms, r => (r.open ? `Now ${n(r.picture)} ms.` : 'Nobody gets a picture yet.')],
  jobs: () => ['Slow jobs run in the background', r => r.jobs, 'Visitors still wait for them, or they pile up.'],
  serverDown: () => ['One server may fail', r => r.serverDown, 'If one fails, the rest cannot carry the load.'],
  dbDown: () => ['The database may fail', r => r.dbDown, 'If it fails, there is nothing to take over.'],
  spike: () => ['Twice as many visitors still fit', r => r.spike, 'With twice the visitors, something gets too busy.'],
  cacheDown: () => ['The cache may fail', r => r.cacheDown, 'Without the cache, the rest is too busy.'],
  workerDown: () => ['One worker may fail', r => r.workerDown, 'With one worker fewer, the queue grows and grows.'],
  cost: max => [`Costs at most ${max} coins an hour`, r => r.cost > 0 && r.cost <= max, r => `Now ${r.cost} coins.`],
};
