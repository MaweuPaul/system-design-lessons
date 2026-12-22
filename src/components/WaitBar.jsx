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

export default function WaitBar({id, label, time, max, unit = ' ms', foot = 'Timings are illustrative. Real ones vary widely.', calm}) {
  const sum = +time.reduce((a, t) => a + t[1], 0).toFixed(1), full = Math.max(max, sum);
  return <section id="wait">
    <div className="top"><span>{label}</span><Count key={id} value={sum} unit={unit} calm={calm} /></div>
    <div id="bar">{time.map((t, i) => <motion.i key={id + i} style={{background: color(t, i)}} initial={{width: 0}} animate={{width: `${t[1] / full * 100}%`}} transition={{duration: 0.6, ease: 'easeOut'}} />)}</div>
    <div id="key">{time.map((t, i) => <motion.span key={id + i + t[0]} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}><i style={{background: color(t, i)}} />{t[0]} <b>{fmt(t[1])}</b></motion.span>)}</div>
    <small>{foot}</small>
  </section>;
}
