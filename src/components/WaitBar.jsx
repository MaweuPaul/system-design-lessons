import {useEffect, useRef} from 'react';
import {motion, useSpring, useTransform} from 'motion/react';

// Slow parts are always orange; the rest take turns.
const COLORS = ['#2563eb', '#08805a', '#93c0fb', '#4fdba5'];
const color = (t, i) => (t[2] ? '#d9480f' : COLORS[i % 4]);
const fmt = n => n.toLocaleString('en');

function Count({value, unit, calm}) {
  const whole = useRef();
  whole.current = Number.isInteger(value);
  const spring = useSpring(value, {stiffness: 90, damping: 20}), text = useTransform(spring, v => fmt(whole.current ? Math.round(v) : +v.toFixed(1)) + unit);
  useEffect(() => { calm ? spring.jump(value) : spring.set(value); }, [value, calm]);
  return <motion.b id="ms">{text}</motion.b>;
}

// The numbers of this step, on top of the diagram: the total first, then what it is made of.
export default function WaitBar({id, label, time, max, unit = ' ms', calm}) {
  const sum = +time.reduce((a, t) => a + t[1], 0).toFixed(1), full = Math.max(max, sum);
  return <div id="wait">
    <div className="chip total"><small>{label}</small><Count key={id} value={sum} unit={unit} calm={calm} />
      <span id="bar">{time.map((t, i) => <motion.i key={id + i} style={{background: color(t, i)}} initial={{width: 0}} animate={{width: `${t[1] / full * 100}%`}} transition={{duration: 0.6, ease: 'easeOut'}} />)}</span></div>
    {time.length > 1 && time.map((t, i) => <motion.div className={`chip ${t[2] ? 'hot' : ''}`} key={id + i + t[0]} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}><small><i style={{background: color(t, i)}} />{t[0]}</small><b>{fmt(t[1])}{unit}</b></motion.div>)}
  </div>;
}
