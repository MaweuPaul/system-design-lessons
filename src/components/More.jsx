import {useState} from 'react';
import {guides} from '../lessons/guides.js';

const read = id => { try { return localStorage.getItem('lesson-notes-' + id) || ''; } catch { return ''; } };

function Notes({id}) {
  const [text, setText] = useState(() => read(id));
  const change = e => { setText(e.target.value); try { localStorage.setItem('lesson-notes-' + id, e.target.value); } catch { /* storage is off */ } };
  return <div><h2><label htmlFor="notes">Your notes</label></h2>
    <textarea id="notes" rows="7" value={text} onChange={change} placeholder="What would you explain to a friend?" /><small>Kept in this browser only.</small></div>;
}

export default function More({lesson}) {
  const {words, sources} = guides[lesson.id];
  return <section id="more">
    <div><h2>Words worth knowing</h2><dl>{words.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl></div>
    <div><h2>Learn more</h2><ul>{sources.map(([title, from, why, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{title}</a><small>{from}</small><p>{why}</p></li>)}</ul></div>
    <Notes key={lesson.id} id={lesson.id} />
  </section>;
}
