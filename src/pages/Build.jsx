import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {lessons} from '../lessons/index.js';
import {exercises} from '../build/exercises.js';
import {GOALS, KINDS, pair, simulate} from '../build/simulate.js';
import Board from '../build/Board.jsx';
import Icon from '../components/Icon.jsx';
import Thing from '../components/Thing.jsx';

const EMPTY = {machines: {}, links: []}, KEY = 'my-builds';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const KNOBS = [['rps', 'Requests each second', 50, 10000, 50, 1, ''], ['pics', 'Of these, pictures', 0, 90, 10, 100, '%'], ['jobs', 'Slow jobs each second', 0, 200, 10, 1, '']];

export default function Build({cur, go, calm, onDone}) {
  const i = Math.min(cur, exercises.length - 1), ex = exercises[i], [all, setAll] = useState(load);
  const build = all[ex.id] || ex.start || EMPTY, [picked, setPicked] = useState(null), [run, setRun] = useState(false), [note, setNote] = useState(''), [hints, setHints] = useState(0), [knobs, setKnobs] = useState(exercises.at(-1).load);
  const traffic = ex.goals ? ex.load : knobs, result = run ? simulate(build, traffic) : null;
  const goals = (ex.goals || []).map(([kind, limit]) => { const [text, test, why] = GOALS[kind](limit), ok = !!result && test(result); return {text, ok, why: result && !ok ? (typeof why === 'function' ? why(result) : why) : ''}; });
  const won = goals.length > 0 && goals.every(g => g.ok), after = exercises[i + 1];

  const save = next => setAll(a => { const b = {...a, [ex.id]: next}; try { localStorage.setItem(KEY, JSON.stringify(b)); } catch { /* storage is off */ } return b; });
  useEffect(() => { setPicked(null); setRun(false); setNote(''); setHints(0); }, [ex.id]);
  useEffect(() => { if (won) onDone(ex.id); }, [won, ex.id]);

  const add = k => { save({...build, machines: {...build.machines, [k]: 1}}); setPicked(k); setNote(`${KINDS[k].name} added. Now tap the machine it should be connected to.`); };
  const remove = k => { const {[k]: gone, ...machines} = build.machines; save({machines, links: build.links.filter(l => !l.split('-').includes(k))}); setPicked(null); setNote(`${KINDS[k].name} removed.`); };
  const more = (k, d) => save({...build, machines: {...build.machines, [k]: Math.max(1, Math.min(KINDS[k].many, build.machines[k] + d))}});
  const pick = k => {
    if (!picked || picked === k) { setNote(''); return setPicked(picked === k ? null : k); }
    const p = pair(picked, k), A = KINDS[picked].name, C = KINDS[k].name;
    if (!p) { setPicked(k); return setNote(`${A} and ${C.toLowerCase()} have nothing to say to each other. Try another pair.`); }
    const linked = build.links.includes(p);
    save({...build, links: linked ? build.links.filter(l => l !== p) : [...build.links, p]});
    setNote(linked ? `${A} and ${C.toLowerCase()} are no longer connected.` : `${A} and ${C.toLowerCase()} are connected.`); setPicked(null);
  };
  const start = () => { save(ex.start || EMPTY); setRun(false); setPicked(null); setNote(''); };
  const m = picked && picked !== 'users' ? KINDS[picked] : null;

  return <div className="build"><main>
    <div id="intro"><div className="line"><p className="crumb">Build it yourself <span aria-hidden="true">/</span> {ex.goals ? `Exercise ${i + 1} of ${exercises.length - 1}` : 'Free play'}</p><div className="pills"><span>{ex.level}</span><span>{traffic.rps.toLocaleString('en')} requests a second</span>{ex.goals && <span>{ex.goals.length} goals</span>}</div></div><h1>{ex.title}</h1><p>{ex.story}</p></div>
    <section id="parts" aria-label="Machines to add"><ul>{Object.entries(KINDS).filter(([k]) => k !== 'users').map(([k, v]) => <li key={k}><button disabled={!!build.machines[k]} title={v.about} onClick={() => add(k)}><Thing kind={v.thing} /><b>{v.name}</b><small>{build.machines[k] ? 'Added' : `${v.cost} ${v.cost === 1 ? 'coin' : 'coins'}`}</small></button></li>)}</ul></section>
    <div id="stage" className="site">
      <div className="head"><p id="cap" aria-live="polite">{note || (Object.keys(build.machines).length ? 'Tap a machine, then another one, to connect them.' : 'Choose your first machine above.')}</p>
        <button className={run ? 'halt' : 'send'} onClick={() => { setRun(!run); setPicked(null); }}><Icon name={run ? 'pause' : 'play'} />{run ? 'Stop the visitors' : 'Send the visitors'}</button><button className="plain" onClick={start}><Icon name="replay" />Start again</button></div>
      <Board key={ex.id} build={build} result={result} picked={picked} onPick={pick} calm={calm} />
      <div className="tool">{picked ? <><b>{KINDS[picked].name}</b><span>{KINDS[picked].about}</span>
        {m?.many && <span className="count"><button aria-label="One fewer" disabled={build.machines[picked] < 2} onClick={() => more(picked, -1)}>−</button><b>{build.machines[picked]}</b><button aria-label="One more" disabled={build.machines[picked] >= m.many} onClick={() => more(picked, 1)}>+</button></span>}
        {m && <button className="plain" onClick={() => remove(picked)}>Remove</button>}</> : <span>Cost so far: <b>{Object.entries(build.machines).reduce((a, [k, c]) => a + KINDS[k].cost * c, 0)} coins an hour</b></span>}</div>
    </div>
    <section id="panel">
      {!ex.goals && <div id="lab">{KNOBS.map(([id, label, min, max, step, times, unit]) => <div key={id}><label htmlFor={id}>{label}<b>{Math.round(knobs[id] * times).toLocaleString('en')}{unit}</b></label><input id={id} type="range" min={min} max={max} step={step} value={Math.round(knobs[id] * times)} onChange={e => setKnobs(o => ({...o, [id]: +e.target.value / times}))} /></div>)}
        <label className="switch"><input type="checkbox" role="switch" checked={!!knobs.far} onChange={e => setKnobs(o => ({...o, far: e.target.checked}))} />Visitors are far away</label></div>}
      {goals.length > 0 && <><h2>Goals</h2><ul className="goals">{goals.map(g => <li key={g.text} className={!result ? '' : g.ok ? 'ok' : 'no'}><i>{result && <Icon name={g.ok ? 'done' : 'close'} />}</i><span>{g.text}{g.why && <small>{g.why}</small>}</span></li>)}</ul></>}
      {won ? <motion.div className="won" role="status" initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{type: 'spring', stiffness: 240, damping: 14}}><b>It works!</b><p>All goals are met. {after && 'Ready for the next one?'}</p>{after && <button className="go" onClick={() => { go('build', i + 1); scrollTo(0, 0); }}>{after.name}</button>}</motion.div>
        : result ? <div className="wrong" aria-live="polite"><h3>What the visitors notice</h3>{result.wrong.length ? <ul>{result.wrong.map(w => <li key={w.text}>{w.text}</li>)}</ul> : <p>{ex.goals ? 'It runs, but one of the goals is not met yet.' : `All is well. A page takes ${result.page} ms${result.picture ? ` and a picture ${result.picture} ms` : ''}. ${result.serverDown ? 'One server may fail.' : 'But if a server fails, the site is down or too busy.'} ${result.dbDown ? 'The database may fail too.' : 'If the database fails, you lose everything.'}`}</p>}</div>
        : <p className="soft">Build something, then send the visitors and see what happens.</p>}
      <div className="hints"><h3>Hints</h3>{ex.hints.slice(0, hints).map(h => <p className="note" key={h}><Icon name="tip" /><span>{h}</span></p>)}
        <div className="next">{hints < ex.hints.length ? <button onClick={() => setHints(hints + 1)}>{hints ? 'Another hint' : 'Give me a hint'}</button> : ex.solution && <button onClick={() => { save(ex.solution); setPicked(null); setRun(true); setNote('This is one solution. Can you find another?'); }}>Show one solution</button>}</div></div>
      <h3>Lessons that help</h3><div className="next">{ex.lessons.map(id => <button key={id} onClick={() => { go(id, 0); scrollTo(0, 0); }}>{lessons.find(l => l.id === id).name}</button>)}</div>
      <small className="hint">Capacities, prices and times are simple examples, made for practice.</small>
    </section>
  </main></div>;
}
