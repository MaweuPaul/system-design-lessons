import {useEffect, useId, useMemo, useRef, useState} from 'react';
import {lessons} from '../lessons/index.js';
import {guides} from '../lessons/guides.js';
import {exercises} from '../build/exercises.js';
import Icon from './Icon.jsx';

const makeIndex = () => [
  ...lessons.map(l => ({text: l.name, more: l.title, kind: 'Lesson', to: `#${l.id}-1`, hay: `${l.name} ${l.title} ${l.intro}`})),
  ...exercises.map((e, i) => ({text: e.name, more: e.title, kind: 'Exercise', to: `#build-${i + 1}`, hay: `${e.name} ${e.title} build exercise`})),
  ...lessons.flatMap(l => guides[l.id].words.map(([w, m]) => ({text: w, more: m, kind: 'Word', to: `#${l.id}-1`, hay: w}))),
  ...lessons.flatMap(l => l.steps.map((s, i) => ({text: s.t, more: l.name, kind: 'Step', to: `#${l.id}-${i + 1}`, hay: `${s.t} ${s.b} ${s.n}`}))),
].map(x => ({...x, hay: x.hay.toLowerCase(), low: x.text.toLowerCase()}));

export default function Search({onVisit}) {
  const [q, setQ] = useState(''), [open, setOpen] = useState(false), index = useMemo(() => open ? makeIndex() : [], [open]), list = useId(), [at, setAt] = useState(0), box = useRef();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const score = x => (x.low.startsWith(words[0]) ? 0 : words.every(w => x.low.includes(w)) ? 1 : 2);
  const hits = words.length ? index.filter(x => words.every(w => x.hay.includes(w))).sort((a, b) => score(a) - score(b)).slice(0, 8) : [];
  useEffect(() => {
    const key = e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); box.current.focus(); box.current.select(); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  const visit = hit => { if (!hit) return; location.hash = hit.to; setQ(''); setOpen(false); box.current.blur(); onVisit?.(); };
  const shown = open && words.length > 0;
  const onKey = e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setAt(a => (a + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % (hits.length || 1)); }
    if (e.key === 'Enter') visit(hits[at]);
    if (e.key === 'Escape') { setOpen(false); box.current.blur(); }
  };
  return <div className="search" role="search" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <Icon name="search" /><input ref={box} value={q} placeholder="Search lessons and words" aria-label="Search lessons and words" role="combobox" aria-autocomplete="list" aria-expanded={shown} aria-controls={list} aria-activedescendant={shown && hits[at] ? list + at : undefined} autoComplete="off" onFocus={() => setOpen(true)} onChange={e => { setQ(e.target.value); setAt(0); setOpen(true); }} onKeyDown={onKey} /><kbd>Ctrl K</kbd>
    {shown && <div className="hits" id={list} role="listbox" aria-label="Results">{hits.map((h, i) => <a role="option" id={list + i} aria-selected={i === at} tabIndex="-1" key={h.kind + h.to + h.text} href={h.to} className={i === at ? 'at' : ''} onClick={e => { e.preventDefault(); visit(h); }}><b>{h.text}</b><small>{h.kind}</small><span>{h.more}</span></a>)}
      {!hits.length && <p role="status">Nothing found for “{q}”. Try a single word, such as “cache”.</p>}</div>}
  </div>;
}
