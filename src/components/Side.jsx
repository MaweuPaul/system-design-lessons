import {guides} from '../lessons/guides.js';
import Icon from './Icon.jsx';

const sum = t => +(t || []).reduce((a, x) => a + x[1], 0).toFixed(1), used = s => new Set((s?.flow || []).flatMap(f => [f[0], f[1]]));

// What is different from the step before: machines that join in or rest, and the number under the title.
export function Changed({lesson, step, cur}) {
  const before = lesson.steps[cur - 1];
  if (!before || step.lab) return null;
  const now = used(step), was = used(before), name = k => lesson.nodes[k][0], a = sum(before.time), b = sum(step.time), unit = lesson.unit ?? ' ms';
  const rows = [...[...now].filter(k => !was.has(k)).map(k => ['+', name(k)]), ...[...was].filter(k => !now.has(k)).map(k => ['−', `${name(k)} rests`])].slice(0, 4);
  if (a !== b && a && b) rows.push([b > a ? '↑' : '↓', `${lesson.wait}: ${b.toLocaleString('en')}${unit}, was ${a.toLocaleString('en')}${unit}`]);
  return rows.length ? <div className="changed"><h3>What changed</h3><ul>{rows.map(([sign, text]) => <li key={text}><i className={sign === '−' ? 'off' : sign === '↑' ? 'up' : ''}>{sign}</i>{text}</li>)}</ul></div> : null;
}

// The key words, ticked once you reach the step that explains them.
export function Learn({lesson, reached}) {
  const text = lesson.steps.map(s => `${s.t} ${s.b} ${s.n}`.toLowerCase());
  return <section id="learn"><h2>You’ll learn</h2>{guides[lesson.id].words.map(([word, meaning]) => {
    const stem = word.toLowerCase().slice(0, Math.max(3, word.length - 2)), i = text.findIndex(t => t.includes(stem)), ok = reached > (i < 0 ? lesson.steps.length - 1 : i);
    return <details key={lesson.id + word}><summary><i className={ok ? 'full' : ''}>{ok && <Icon name="done" />}</i>{word}</summary><p>{meaning}</p></details>; })}
  </section>;
}
