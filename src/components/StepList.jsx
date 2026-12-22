import {motion} from 'motion/react';
import Icon from './Icon.jsx';

export default function StepList({lesson, cur, go}) {
  return <section id="steps"><h2>In this lesson</h2>
    <ol>{lesson.steps.map((s, i) => <li key={lesson.id + i}>
      <button className={i < cur ? 'done' : ''} aria-current={i === cur ? 'step' : undefined} onClick={() => go(lesson.id, i)}>{i === cur && <motion.i layoutId="step" />}<span>{i < cur ? <Icon name="done" /> : i + 1}</span><em>{i + 1}. {s.t}</em></button></li>)}</ol>
  </section>;
}
