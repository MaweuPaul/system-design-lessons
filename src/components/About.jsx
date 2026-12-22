import Thing from './Thing.jsx';
import {guides} from '../lessons/guides.js';

export default function About({lesson, onPick}) {
  const {what, parts} = guides[lesson.id];
  return <section id="about"><h2>What this system does</h2><p className="what">{what}</p>
    <ul>{Object.entries(lesson.nodes).map(([k, [label, , kind]]) => <li key={lesson.id + k}><button onClick={() => onPick(k)}><Thing kind={kind} /><span><b>{label}</b><span>{parts[k]}</span><u>Learn about it</u></span></button></li>)}</ul>
  </section>;
}
