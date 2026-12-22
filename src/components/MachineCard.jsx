import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {guides} from '../lessons/guides.js';
import {lessons} from '../lessons/index.js';
import {machineFor} from '../lessons/machines.js';
import Icon from './Icon.jsx';
import Inside, {actLength} from './Inside.jsx';

// The mini lesson for one machine. It takes the place of the step panel until you go back.
export default function MachineCard({lesson, id, step, calm, playing, close, go}) {
  const node = lesson.nodes[id], kind = node[3] || node[2], m = machineFor(node), box = useRef(), [show, setShow] = useState({act: 0, round: 0});
  const more = m.lessons.filter(l => l !== lesson.id).map(l => lessons.find(x => x.id === l));
  useEffect(() => { box.current.focus({preventScroll: true}); const {top} = box.current.getBoundingClientRect();
    if (top < 60 || top > innerHeight * 0.6) box.current.scrollIntoView({behavior: calm ? 'auto' : 'smooth'}); // on a phone it sits below the diagram
  }, []);
  useEffect(() => {
    if (calm || !playing) return;
    const t = setTimeout(() => setShow(s => ({act: (s.act + 1) % 3, round: s.round + 1})), actLength(kind, show.act));
    return () => clearTimeout(t);
  }, [show, playing, calm]);
  return <motion.section id="panel" className="machine" ref={box} tabIndex="-1" aria-labelledby="machine-name" style={{outline: 'none'}} initial={{opacity: 0, x: 24}} animate={{opacity: 1, x: 0}}>
    <button className="backto" onClick={close}><Icon name="next" /> Back to step {step}</button>
    <h2 id="machine-name">{m.name}</h2><p>{m.what}</p>
    <Inside key={show.round} kind={kind} act={show.act} calm={calm} />
    <ol className="how">{m.how.map((s, i) => <li key={s}><button className={i === show.act ? 'lit' : ''} aria-pressed={i === show.act} onClick={() => setShow({act: i, round: show.round + 1})}><span>{i + 1}</span>{s}</button></li>)}</ol>
    <p className="here"><b>Here, “{node[0]}”:</b> {guides[lesson.id].parts[id]}</p>
    <h3>Good for</h3><p>{m.good}</p>
    <h3>Watch out</h3><p>{m.watch}</p>
    {more.length > 0 && <><h3>Full lessons about it</h3><div className="next">{more.map(l => <button key={l.id} className="go" onClick={() => go(l.id)}>{l.name}</button>)}</div></>}
  </motion.section>;
}
