import {motion} from 'motion/react';
import {inside} from '../lessons/inside.js';

const list = s => s.split(';').map(x => x.trim());
const width = s => s.length * 6.4 + 18;

// Three left to right columns: the first box, the second, then all the others stacked.
function boxesOf(text) {
  const all = list(text).map(s => [s.slice(0, s.indexOf(' ')), s.slice(s.indexOf(' ') + 1)]), rest = all.length - 2;
  return Object.fromEntries(all.map(([k, label], i) => [k, {label, x: [54, 180][i] ?? 306, y: i < 2 ? 100 : 100 + (i - 2 - (rest - 1) / 2) * 66}]));
}

export const actLength = (kind, act) => list(inside[kind][1][act]).filter(s => s.includes('>')).length * 1000 + 2200;

export default function Inside({kind, act, calm}) {
  const [text, acts] = inside[kind], boxes = boxesOf(text), keys = Object.keys(boxes), parts = list(acts[act]);
  let turn = 0;
  const moves = [], lit = {}, bust = {}, notes = {};
  for (const p of parts) {
    const move = p.match(/^(\w)>(\w) (.*)$/), note = p.match(/^(\w)=(.*)$/);
    if (move) moves.push({a: boxes[move[1]], b: boxes[move[2]], label: move[3], at: turn++});
    else if (note) notes[note[1]] = {text: note[2], at: turn};
    else (p[0] === '*' ? lit : bust)[p[1]] = true;
  }
  return <svg className="inside" viewBox="0 0 360 200" role="img" aria-label={keys.map(k => boxes[k].label).join(', ')}>
    {keys.slice(1).map((k, i) => { const from = boxes[keys[i ? 1 : 0]]; return <path key={k} className="wire" d={`M${from.x} ${from.y}L${boxes[k].x} ${boxes[k].y}`} />; })}
    {keys.map(k => { const {x, y, label} = boxes[k], w = 92; return <g key={k} className={bust[k] ? 'bust' : lit[k] ? 'lit' : ''}>
      <rect className="box" x={x - w / 2} y={y - 17} width={w} height="34" rx="9" /><text x={x} y={y + 4.5}>{label}</text>
      {notes[k] && <motion.text key={act + notes[k].text} className="say" x={x} y={y + 31} initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: calm ? 0 : notes[k].at}}>{notes[k].text}</motion.text>}
    </g>; })}
    {moves.map(({a, b, label, at}, i) => { const w = width(label), edge = v => Math.max(w / 2 + 4, Math.min(356 - w / 2, v)), up = 30, mid = [(a.x + b.x) / 2, (a.y + b.y) / 2 - up];
      return calm ? <g key={i} className="msg" transform={`translate(${edge(mid[0])} ${22 + i * 22})`}><rect className="pill" x={-w / 2} y="-10" width={w} height="20" rx="10" /><text y="4">{label}</text></g>
        : <motion.g key={`${act}-${i}`} className="msg" initial={{x: edge(a.x), y: a.y - up, opacity: 0}} animate={{x: [edge(a.x), edge(a.x), edge(b.x), edge(b.x)], y: [a.y - up, a.y - up, b.y - up, b.y - up], opacity: [0, 1, 1, 0]}} transition={{delay: at, duration: 1.5, times: [0, 0.15, 0.75, 1], ease: 'easeInOut'}}>
          <rect className="pill" x={-w / 2} y="-10" width={w} height="20" rx="10" /><text y="4">{label}</text></motion.g>; })}
  </svg>;
}
