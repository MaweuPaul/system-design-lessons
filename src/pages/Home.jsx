import {groups, lessons} from '../lessons/index.js';
import {HUES} from '../lessons/colours.js';
import {exercises} from '../build/exercises.js';
import {machineFor} from '../lessons/machines.js';
import City, {MACHINES} from '../stage/City.jsx';
import Icon from '../components/Icon.jsx';
import Thing from '../components/Thing.jsx';

const LEVELS = {
  Beginner: 'No experience needed. Follow a small online shop as it grows.',
  Intermediate: 'Split the shop up, spread its data and keep it all correct.',
  'Design it': 'Learn to plan on paper, then design twelve well-known systems.',
  Advanced: 'Open the box, and see how Kafka, Redis, Kubernetes and AI search work inside.',
};
// The object that stands for each lesson.
export const FACE = {buy: 'screen', index: 'cards', cache: 'chip', balance: 'turntable', edge: 'globe', copies: 'disk', limit: 'gate', breaker: 'switch', login: 'card', monitor: 'cards', monolith: 'rack', micro: 'turntable', split: 'crowd', data: 'disk', shard: 'disk', ring: 'chip', stream: 'list', outbox: 'mail', saga: 'switch', consensus: 'rack', short: 'globe', chat: 'mail', feed: 'list', ticket: 'crowd', api: 'screen', files: 'crate', release: 'turntable', overload: 'gate', ids: 'stamp', partition: 'globe', video: 'film', ride: 'car', dns: 'book', queue: 'mail', container: 'ship', search: 'lens', lock: 'padlock', backup: 'vault', notify: 'bell', together: 'paper', kafka: 'tape', redis: 'chip', versions: 'layers', storage: 'funnel', quorum: 'disk', clocks: 'clock', bigdata: 'cards', aichat: 'brain', secure: 'padlock', retry: 'clock', webhook: 'bell', regions: 'globe', pay: 'card', crawler: 'book', game: 'screen', suggest: 'layers', tcp: 'crate', cluster: 'ship', vector: 'map', count: 'crowd', speed: 'car', napkin: 'paper', grow: 'rack', transact: 'vault', live: 'bell', nines: 'disk', find: 'book', allow: 'padlock', test: 'gate', plan: 'paper', window: 'clock'};

// The machines of the picture, in the order a click meets them.
const MEET = ['Browser', 'Visitors', 'Edge server', 'Rate limiter', 'Load balancer', 'Server', 'Database', 'Database index', 'Queue'].map(name => MACHINES.find(m => m[0] === name));

export default function Home({seen, built, go, calm, last}) {
  const done = l => Math.min(seen[l.id] || 0, l.steps.length), stop = last && lessons.find(l => l.id === last.id && l.steps[last.cur]);
  const next = stop && last.cur < stop.steps.length - 1 ? stop : lessons.find(l => done(l) < l.steps.length) || lessons[0], at = next === stop ? last.cur : Math.max(0, done(next) - 1);
  const open = (id, cur = 0) => { go(id, cur); scrollTo(0, 0); };
  return <div id="home" role="main"><div className="field" aria-hidden="true" />
    <section id="welcome"><div>
      <h1>See how big websites really work</h1>
      <p>Follow one click through servers, databases and queues. Step by step, in plain words, with moving 3D models.</p>
      <div className="next"><button className="go" onClick={() => open(next.id, at)}>{stop || lessons.some(done) ? `Continue: ${next.name}` : 'Start with lesson 1'} <Icon name="next" /></button>
        <button onClick={() => document.getElementById('path').scrollIntoView({behavior: calm ? 'auto' : 'smooth'})}>See all {lessons.length} lessons</button></div>
    </div><City calm={calm} go={open} /></section>
    <section id="meet"><h2>What each machine does</h2>
      <ul>{MEET.map(([name, kind, , , lesson]) => { const m = machineFor([name, '', kind]); return <li key={name}><Thing bare kind={kind} /><div><h3>{name}</h3><p>{m.what}</p>{kind !== 'crowd' && <p><b>Good for:</b> {m.good.replace(/^[A-Z](?=[a-z])/, c => c.toLowerCase())}</p>}<a href={`#${lesson}-1`}>Lesson: {lessons.find(l => l.id === lesson).name}</a></div></li>; })}</ul></section>
    <div id="path">{Object.entries(LEVELS).map(([level, about]) => { const list = groups.filter(g => g[0] === level).flatMap(g => g[2]);
      return <section key={level} className="level">
        <div className="lead"><h2>{level}</h2><p>{about}</p><small>{list.filter(l => done(l) === l.steps.length).length} of {list.length} finished</small></div>
        {groups.map(([lv, topic, some], n) => lv === level && <section key={topic} className="topic" id={'topic-' + (n + 1)} style={{'--c': HUES[n]}}><h3><i aria-hidden="true">{n + 1}</i>{topic}</h3>
          <ul>{some.map(l => <li key={l.id} className={l === stop ? 'resume' : ''}><a href={`#${l.id}-${l === stop ? last.cur + 1 : 1}`}><Thing bare kind={FACE[l.id]} /><b>{l.name}</b><small>{l === stop ? `You stopped at step ${last.cur + 1}` : done(l) === l.steps.length ? 'Finished' : done(l) ? `${done(l)} of ${l.steps.length} steps seen` : `${l.steps.length} steps`}</small><span className="meter"><i style={{width: `${done(l) / l.steps.length * 100}%`}} /></span></a></li>)}</ul></section>)}
      </section>; })}
      <section className="level"><div className="lead"><h2>Practice</h2><p>Choose machines, connect them and send visitors through. See what holds and what breaks.</p><small>{exercises.filter(e => built[e.id]).length} of {exercises.length - 1} solved</small></div>
        <section className="topic" id={'topic-' + (groups.length + 1)} style={{'--c': HUES.at(-1)}}><h3><i aria-hidden="true"><Icon name="tools" /></i>Build it yourself</h3>
          <ul>{exercises.map((e, i) => <li key={e.id}><a href={`#build-${i + 1}`}><Thing bare kind={e.thing} /><b>{e.name}</b><small>{built[e.id] ? 'Solved' : e.level}</small></a></li>)}</ul></section></section></div>
  </div>;
}
