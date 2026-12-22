import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {Box} from '../stage/iso.jsx';
import {OBJECTS} from '../stage/objects.jsx';
import {KINDS, pair} from './simulate.js';

const GRID = Array.from({length: 48}, (_, i) => `M${i * 60 - 1100} 0l1320 660M${i * 60 - 500} 0l-1320 660`).join('');
const place = (kind, narrow) => { const [x, y] = KINDS[kind].at; return narrow ? [75 + (y - 130) * 0.78, 74 + (x - 110) * 0.66] : [x, y]; };

// The building site. Tap a machine, then another one, to connect or separate them.
export default function Board({build, result, picked, onPick, calm}) {
  const box = useRef(), [narrow, setNarrow] = useState(innerWidth < 640), {machines, links} = build;
  useEffect(() => { const ro = new ResizeObserver(() => setNarrow(box.current.clientWidth < 600)); ro.observe(box.current); return () => ro.disconnect(); }, []);
  const here = ['users', ...Object.keys(KINDS).filter(k => machines[k])], size = narrow ? 14 : 17, s = narrow ? 0.7 : 1;
  const hot = k => result && result.load[k] > 0.901, trouble = k => result?.wrong.some(w => w.at === k);
  return <div id="board" ref={box}><svg viewBox={narrow ? '0 0 400 660' : '10 40 980 500'} role="group" aria-label="Your system">
    <path d={GRID} className="grid" />
    {links.map(l => { const [a, b] = l.split('-'), A = place(a, narrow), B = place(b, narrow), amount = result?.flow[l] || 0, n = amount ? Math.min(6, 1 + Math.round(Math.log10(amount) * 1.4)) : 0, len = Math.hypot(A[0] - B[0], A[1] - B[1]), dur = len / (narrow ? 90 : 150);
      return <g key={l}><path className="road" d={`M${A}L${B}`} /><path className={`link ${amount ? 'busy' : ''}`} d={`M${A}L${B}`} />
        {!calm && Array.from({length: n}, (_, i) => <g key={`${n}-${narrow}-${i}`}><rect x="-6" y="-6" width="12" height="12" rx="4" fill={hot(b) ? '#d9480f' : '#2563eb'}><animateMotion dur={`${dur}s`} begin={`${-i * dur / n}s`} repeatCount="indefinite" path={`M${A}L${B}`} /></rect>
          <circle r="4.5" fill="#08805a" opacity={hot(b) ? 0 : 1}><animateMotion dur={`${dur}s`} begin={`${-(i + 0.5) * dur / n}s`} repeatCount="indefinite" path={`M${B}L${A}`} /></circle></g>)}</g>; })}
    {here.sort((a, b) => place(a, narrow)[1] - place(b, narrow)[1]).map(k => { const [x, y] = place(k, narrow), kind = KINDS[k], Thing = OBJECTS[kind.thing], load = result?.load[k], can = picked && picked !== k && pair(picked, k), count = machines[k] || 1;
      const label = count > 1 ? `${count} ${kind.name.toLowerCase().replace(/y$/, "ie")}s` : kind.name;
      return <g key={k} transform={`translate(${x} ${y})`} className={`block ${result ? (hot(k) || trouble(k) ? 'fail' : 'on') : ''} ${picked === k ? 'picked' : ''} ${can ? 'can' : ''}`} role="button" tabIndex="0" aria-pressed={picked === k}
        aria-label={`${label}${load !== undefined ? `, ${Math.round(load * 100)}% busy` : ''}${can ? ', can be connected' : ''}`} onClick={() => onPick(k)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(k); } }}>
        <g transform={`scale(${s})`}><path className="shadow" d="M0-26L74 11 0 48-74 11Z" />
          <motion.g initial={{y: -140, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{type: 'spring', stiffness: 170, damping: 14}}><g className="lift">
            {count > 1 && <g transform="translate(12 -7)"><Box w={66} d={66} h={10} /></g>}<Box w={66} d={66} h={10} /><Thing /></g></motion.g></g>
        <text className="label" y={narrow ? 46 : 60} textAnchor="middle" fontSize={size}>{label}</text>
        {load !== undefined && <g className="load" transform={`translate(${narrow ? 26 : 40} ${narrow ? -44 : -70})`}><rect x="-4" y="-13" width={narrow ? 48 : 64} height="26" rx="13" fill="#fff" stroke={hot(k) ? '#d9480f' : '#c3d5f7'} strokeWidth="2" /><text x={narrow ? 20 : 28} y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill={hot(k) ? '#b93a08' : '#066b4a'}>{Math.round(load * 100)}%</text></g>}
      </g>; })}
  </svg></div>;
}
