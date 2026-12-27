import {useState} from 'react';
import {motion} from 'motion/react';
import Block from './Block.jsx';
import Icon from '../components/Icon.jsx';
import {Box} from './iso.jsx';

// The home page picture: nine machines on a grid of roads, with packages travelling between them.
const at = (i, j) => [(i - j) * 150, (i + j) * 75];
const MACHINES = [
  ['Edge server', 'globe', 0, 0, 'edge'], ['Rate limiter', 'gate', 1, 0, 'limit'], ['Visitors', 'crowd', 0, 1, 'buy'],
  ['Database index', 'cards', 2, 0, 'index'], ['Load balancer', 'turntable', 1, 1, 'balance'], ['Browser', 'screen', 0, 2, 'login'],
  ['Database', 'disk', 2, 1, 'copies'], ['Server', 'rack', 1, 2, 'micro'], ['Queue', 'list', 2, 2, 'stream'],
];
const ROADS = [0, 1, 2].flatMap(k => [[at(0, k), at(2, k)], [at(k, 0), at(k, 2)]]);
const TRIPS = [
  [[0, 2], [0, 1], [1, 1], [2, 1], [2, 0]], [[0, 0], [1, 0], [1, 1], [1, 2]], [[2, 2], [1, 2], [0, 2]], [[2, 0], [2, 1], [2, 2]], [[1, 1], [0, 1], [0, 0]],
];
const PAINT = [['var(--ask)', 'var(--ask2)', 'var(--ask3)'], ['var(--reply)', 'var(--reply2)', 'var(--reply3)'], ['var(--hot)', 'var(--hot2)', 'var(--hot3)']];

export default function City({calm, go}) {
  const [still, setStill] = useState(false);
  return <div className="city-box"><svg className="city" viewBox="-385 -92 770 480" role="group" aria-label="A map of machines. Each one opens a lesson.">
    {ROADS.map(([a, b]) => <g key={a + '-' + b}><path className="road" d={`M${a}L${b}`} /><path className="link" d={`M${a}L${b}`} /></g>)}
    {!calm && !still && TRIPS.map((trip, i) => { const stops = trip.map(s => at(...s)), hops = trip.length - 1;
      return <motion.g key={i} initial={{x: stops[0][0], y: stops[0][1]}} animate={{x: stops.map(s => s[0]), y: stops.map(s => s[1])}} transition={{duration: hops * 1.7, delay: i * 0.6, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5, ease: 'easeInOut'}}><Box w={18} d={18} h={16} c={PAINT[i % 3]} /></motion.g>; })}
    {MACHINES.map(([label, kind, i, j, lesson], n) => <Block key={label} node={[label, '', kind]} at={at(i, j)} order={n} state="" onPick={() => go(lesson, 0)} />)}
  </svg>{!calm && <button onClick={() => setStill(!still)}><Icon name={still ? 'play' : 'pause'} />{still ? 'Move' : 'Pause'}</button>}</div>;
}
