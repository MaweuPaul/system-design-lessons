import Icon from './Icon.jsx';

// The path through a lesson. The line between two steps fills up while the animation plays.
export default function Stepper({lesson, cur, goTo, fill}) {
  return <section id="stepper"><div className="top"><h2>In this lesson</h2><small>Step {cur + 1} of {lesson.steps.length}</small></div>
    <ol>{lesson.steps.map((s, i) => <li key={lesson.id + i}><button className={i < cur ? 'done' : ''} aria-current={i === cur ? 'step' : undefined} aria-label={`Play step ${i + 1}: ${s.t}`} onClick={() => goTo(i)}>
      <i><b key={i === cur ? 'now' : 'rest'} ref={i === cur ? fill : null} style={{transform: `scaleX(${i < cur ? 1 : 0})`}} /></i><span>{i < cur ? <Icon name="done" /> : i + 1}</span><em>{s.t}</em></button></li>)}</ol>
  </section>;
}
