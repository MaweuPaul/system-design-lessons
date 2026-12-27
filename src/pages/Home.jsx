import {Fragment} from 'react';
import {groups, lessons} from '../lessons/index.js';
import {exercises} from '../build/exercises.js';
import City from '../stage/City.jsx';
import Icon from '../components/Icon.jsx';
import Thing from '../components/Thing.jsx';

const LEVELS = {
  Beginner: 'No experience needed. Follow a small online shop as it grows.',
  Intermediate: 'Split the shop up, spread its data and keep it all correct.',
  'Design it': 'Learn to plan on paper, then design twelve well-known systems.',
  Advanced: 'Open the box, and see how Kafka, Redis, Kubernetes and AI search work inside.',
};
// The object that stands for each lesson.
const FACE = {buy: 'screen', index: 'cards', cache: 'chip', balance: 'turntable', edge: 'globe', copies: 'disk', limit: 'gate', breaker: 'switch', login: 'card', monitor: 'cards', monolith: 'rack', micro: 'turntable', split: 'crowd', data: 'disk', shard: 'disk', ring: 'chip', stream: 'list', outbox: 'mail', saga: 'switch', consensus: 'rack', short: 'globe', chat: 'mail', feed: 'list', ticket: 'crowd', api: 'screen', files: 'crate', release: 'turntable', overload: 'gate', ids: 'stamp', partition: 'globe', video: 'film', ride: 'car', dns: 'book', queue: 'mail', container: 'ship', search: 'lens', lock: 'padlock', backup: 'vault', notify: 'bell', together: 'paper', kafka: 'tape', redis: 'chip', versions: 'layers', storage: 'funnel', quorum: 'disk', clocks: 'clock', bigdata: 'cards', aichat: 'brain', secure: 'padlock', retry: 'clock', webhook: 'bell', regions: 'globe', pay: 'card', crawler: 'book', game: 'screen', suggest: 'layers', tcp: 'crate', cluster: 'ship', vector: 'map', count: 'crowd', speed: 'car', napkin: 'paper', grow: 'rack', transact: 'vault', live: 'bell', nines: 'disk', find: 'book', allow: 'padlock', test: 'gate', plan: 'paper', window: 'clock'};

export default function Home({seen, built, go, calm}) {
  const done = l => Math.min(seen[l.id] || 0, l.steps.length), started = lessons.some(done), next = lessons.find(l => done(l) < l.steps.length) || lessons[0];
  const open = (id, cur = 0) => { go(id, cur); scrollTo(0, 0); };
  return <div id="home" role="main">
    <section id="welcome"><div>
      <h1>See how big websites really work</h1>
      <p>Follow one click through servers, databases and queues. Step by step, in plain words, with moving 3D models.</p>
      <div className="next"><button className="go big" onClick={() => open(next.id, Math.max(0, done(next) - 1))}>{started ? `Continue: ${next.name}` : 'Start with lesson 1'} <Icon name="next" /></button>
        <button className="big" onClick={() => document.getElementById('path').scrollIntoView({behavior: calm ? 'auto' : 'smooth'})}>See all {lessons.length} lessons</button></div>
    </div><City calm={calm} go={open} /></section>
    <div id="path">{Object.entries(LEVELS).map(([level, about], i) => { const list = groups.filter(g => g[0] === level).flatMap(g => g[2]);
      return <section key={level} className={`level c${i}`}>
        <div className="lead"><h2>{level}</h2><p>{about}</p><small>{list.filter(l => done(l) === l.steps.length).length} of {list.length} finished</small></div>
        {groups.filter(g => g[0] === level).map(([, stage, some]) => <Fragment key={stage}><h3 className="stage-name">{stage}</h3><ul>{some.map(l => <li key={l.id}><a href={`#${l.id}-1`}><Thing kind={FACE[l.id]} /><span><b>{l.name}</b><small>{done(l) ? `${done(l)} of ${l.steps.length} steps seen` : `${l.steps.length} steps`}</small><span className="meter"><i style={{width: `${done(l) / l.steps.length * 100}%`}} /></span></span></a></li>)}</ul></Fragment>)}
      </section>; })}
      <section className="level c4" id="practice"><div className="lead"><h2>Build it yourself</h2><p>Choose machines, connect them and send visitors through. See what holds and what breaks.</p><small>{exercises.filter(e => built[e.id]).length} of {exercises.length - 1} solved</small></div>
        <ul>{exercises.map((e, i) => <li key={e.id}><a href={`#build-${i + 1}`}><Thing kind={e.thing} /><span><b>{e.name}</b><small>{built[e.id] ? 'Solved' : e.level}</small></span></a></li>)}</ul></section></div>
  </div>;
}
