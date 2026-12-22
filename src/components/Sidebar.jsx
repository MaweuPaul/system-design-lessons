import {useEffect, useRef} from 'react';
import {groups, lessons} from '../lessons/index.js';
import {exercises} from '../build/exercises.js';
import Icon from './Icon.jsx';

// The whole course, always at hand on wide screens. On small ones the menu in the header does this job.
export default function Sidebar({place, seen, built}) {
  const steps = l => Math.min(seen[l.id] || 0, l.steps.length), done = l => steps(l) === l.steps.length, all = lessons.filter(done).length;
  const tree = useRef();
  useEffect(() => { const on = tree.current.querySelector('[aria-current]'), box = tree.current; if (on?.offsetParent) { const y = on.getBoundingClientRect().top - box.getBoundingClientRect().top; if (y < 0 || y > box.clientHeight - 50) box.scrollTop += y - box.clientHeight / 2; } }, [place.id, place.cur]);
  return <aside id="side" aria-label="Course">
    <div className="top"><b>Course</b><small>{lessons.length} lessons</small></div>
    <div className="tree" ref={tree}>
      {groups.map(([level, name, list], i) => { const here = list.some(l => l.id === place.id);
        return <div key={name}>{groups[i - 1]?.[0] !== level && <small className="lv">{level}</small>}
          <details key={name + here} open={here}><summary><Icon name="folder" /><span>{name}</span><small>{list.filter(done).length}/{list.length}</small></summary>
            {list.map(l => <a key={l.id} href={`#${l.id}-1`} aria-current={l.id === place.id ? 'page' : undefined}><i className={done(l) ? 'full' : steps(l) ? 'half' : ''}>{done(l) && <Icon name="done" />}</i>{l.name}</a>)}
          </details></div>; })}
      <small className="lv">Practice</small>
      <details key={'b' + (place.id === 'build')} open={place.id === 'build'}><summary><Icon name="tools" /><span>Build it yourself</span><small>{exercises.filter(e => built[e.id]).length}/{exercises.filter(e => e.goals).length}</small></summary>
        {exercises.map((e, i) => <a key={e.id} href={`#build-${i + 1}`} aria-current={place.id === 'build' && place.cur === i ? 'page' : undefined}><i className={built[e.id] ? 'full' : ''}>{built[e.id] && <Icon name="done" />}</i>{e.name}</a>)}
      </details>
    </div>
    <div className="sum"><span>Your progress</span><b>{all} / {lessons.length}</b><span className="meter"><i style={{width: `${all / lessons.length * 100}%`}} /></span></div>
  </aside>;
}
