import {useEffect, useRef, useState} from 'react';
import {motion, useAnimationFrame} from 'motion/react';
import {Arrival, Confetti} from './Arrival.jsx';
import Block from './Block.jsx';
import {Box} from './iso.jsx';
import {KINDS, REST, lengthOf, place, travel, view} from './layout.js';

const GRID = Array.from({length: 44}, (_, i) => `M${i * 60 - 1020} 0l1080 540M${i * 60 - 420} 0l-1080 540`).join('');
const CROWD = [0, 1, 2, 3, 4, 5, 6];
const lower = s => s.replace(/^./, c => c.toLowerCase());
const ease = t => { const r = Math.max(0, Math.min(1, t)); return r * r * (3 - 2 * r); };

export default function Stage({lesson, flow, playing, speed, runKey, calm, party, onPick, picked, children, cur, goTo, readTime, onEnd, ended}) {
  const box = useRef(), trail = useRef(), bubble = useRef(), dots = useRef([]), held = useRef(0), over = useRef(false), fill = useRef();
  const [narrow, setNarrow] = useState(innerWidth < 600);
  const [at, setAt] = useState({hop: 0, landed: false});
  const v = view(narrow), pos = k => place(lesson.nodes[k][1], narrow);

  useEffect(() => {
    const ro = new ResizeObserver(() => setNarrow(box.current.clientWidth < 560));
    ro.observe(box.current);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    over.current = false;
    held.current = calm ? 600 : 0; // with reduced motion, rest halfway along the first hop
    setAt({hop: 0, landed: false});
  }, [runKey, calm]);

  const hop = Math.min(at.hop, flow.length - 1), now = flow[hop], look = KINDS[now?.[3]];
  const size = narrow ? 14 : 16, bw = now ? now[2].length * size * 0.54 + 26 : 0;

  useAnimationFrame((_, dt) => {
    // Each step plays once. In a whole lesson it also waits until there was time to read.
    const total = Math.max(lengthOf(flow), readTime);
    if (playing && !over.current) held.current = Math.min(total, held.current + Math.min(100, dt) * speed);
    if (fill.current) fill.current.style.transform = `scaleX(${held.current / total})`;
    if (held.current >= total && !over.current) { over.current = true; onEnd(); }
    if (!flow.length || !trail.current) return;
    let e = held.current, i = 0;
    while (i < flow.length - 1 && e >= travel(flow[i][3]) + REST) e -= travel(flow[i++][3]) + REST;
    const [a, b, , kind] = flow[i], A = pos(a), B = pos(b), r = Math.min(1, e / travel(kind));
    const on = (t, side = 0) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t + side];
    const [x, y] = on(ease(r));
    CROWD.forEach(n => {
      const g = dots.current[n];
      if (!g) return;
      // A crowd spreads out along the road; otherwise the followers are a fading tail.
      const rush = kind === 'rush', t = ease(rush ? r * 1.45 - n * 0.075 : r - n * 0.035);
      const [px, py] = on(t, rush ? Math.sin(n * 2.4) * 13 : 0), k = rush ? 0.8 : 1 - n * 0.13;
      g.setAttribute('transform', `translate(${px} ${py + 4 - Math.abs(Math.sin(e / 130 + n)) * (r < 1 ? 5 : 0)}) scale(${k * (narrow ? 0.85 : 1)})`);
      g.setAttribute('opacity', n === 0 || (rush && t > 0 && t < 1) ? 1 : r < 1 && !rush ? 0.5 - n * 0.07 : 0);
    });
    trail.current.setAttribute('d', `M${A}L${x} ${y}`);
    const half = bw / 2 + 6;
    bubble.current.setAttribute('transform', `translate(${Math.max(v.x + half, Math.min(v.x + v.w - half, x))} ${Math.max(v.y + 20, y - (narrow ? 62 : 84))})`);
    const landed = r === 1;
    if (i !== at.hop || landed !== at.landed) setAt({hop: i, landed});
  });

  const state = k => {
    if (!now) return '';
    if (k === now[1]) return now[3] === 'slow' || now[3] === 'rush' ? 'wait' : now[3] === 'fail' && at.landed ? 'fail' : 'on';
    return k === now[0] ? (now[3] === 'fail' ? 'fail' : 'on') : '';
  };
  const target = now && pos(now[1]), order = Object.entries(lesson.nodes).sort((a, b) => pos(a[0])[1] - pos(b[0])[1]);
  return (
    <div id="stage" ref={box} className={playing || ended ? '' : 'paused'}>
      <svg viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`} role="group" aria-label={'Diagram: ' + Object.values(lesson.nodes).map(n => n[0]).join(', ')}>
        <path d={GRID} className="grid" />
        {lesson.links.map(([a, b]) => {
          const fwd = now?.[0] === a && now?.[1] === b, back = now?.[0] === b && now?.[1] === a;
          return <g key={lesson.id + a + b}><path className="road" d={`M${pos(a)}L${pos(b)}`} /><path className={`link ${fwd ? 'on' : back ? 'on back' : ''}`} d={`M${pos(a)}L${pos(b)}`} /></g>;
        })}
        {now && <>
          <path ref={trail} stroke={look.fill} strokeWidth="5" strokeLinecap="round" fill="none" />
          {at.landed && [0, 1].map(i => <motion.ellipse key={`${runKey}-${hop}-${i}`} cx={target[0]} cy={target[1] + 8} fill="none" stroke={look.fill} strokeWidth="4"
            initial={{rx: 50, ry: 25, opacity: 1}} animate={{rx: narrow ? 95 : 150, ry: narrow ? 47 : 75, opacity: 0}} transition={{duration: 0.9, delay: i * 0.16, ease: 'easeOut'}} />)}
          {CROWD.toReversed().map(n => <g key={n} ref={g => { dots.current[n] = g; }}>
            {n === 0 && now[3] === 'slow' && <ellipse className="halo" rx="16" ry="8" fill="#d9480f" />}
            <Box w={15} d={15} h={14} c={[look.fill, ...look.side]} />
          </g>)}
        </>}
        {order.map(([k, n], i) => <Block key={lesson.id + k} node={n} at={pos(k)} order={i} narrow={narrow} state={state(k)} picked={k === picked} onPick={() => onPick(k)} />)}
        {now && at.landed && !calm && <Arrival key={`${runKey}-${hop}`} kind={now[3]} x={target[0]} y={target[1]} color={look.fill} />}
        {party && !calm && <Confetti key={party} view={v} />}
        {now && <g ref={bubble} className="bubble">
          <motion.g key={`${runKey}-${hop}`} initial={{scale: 0.5, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{type: 'spring', stiffness: 420, damping: 20}}>
            <path d="M-7 13h14L0 23z" fill={look.fill} /><rect x={-bw / 2} y="-16" width={bw} height="32" rx="8" fill={look.fill} />
            <text textAnchor="middle" y={size * 0.35} fontSize={size} fontWeight="600" fill="#fff">{now[2]}</text>
          </motion.g>
        </g>}
      </svg>
      <p id="tip">Click any machine to learn about it</p>
      <div id="timeline" role="group" aria-label="Steps in this lesson">{lesson.steps.map((s, i) => <button key={lesson.id + i} onClick={() => goTo(i)} title={`${i + 1}. ${s.t}`} aria-label={`Play step ${i + 1}: ${s.t}`} aria-current={i === cur ? 'step' : undefined}><i><b key={i === cur ? 'now' : 'rest'} ref={i === cur ? fill : null} style={{transform: `scaleX(${i < cur ? 1 : 0})`}} /></i></button>)}</div>
      <div id="ctl"><p id="cap">{now ? `${lesson.nodes[now[0]][0]} to ${lower(lesson.nodes[now[1]][0])}` : 'Nothing sent yet'}</p>{children}</div>
    </div>
  );
}
