import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {MotionConfig, useReducedMotion} from 'motion/react';
import {lessons} from './lessons/index.js';
import {exercises} from './build/exercises.js';
import {usePlace} from './hooks/usePlace.js';
import {useProgress} from './hooks/useProgress.js';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import Build from './pages/Build.jsx';
import Lesson from './pages/Lesson.jsx';
import Sidebar from './components/Sidebar.jsx';

const startValues = saved => Object.fromEntries(lessons.map(l => [l.id, {...Object.fromEntries(l.lab.controls.map(c => [c[0], c.length > 3 ? c[5] : c[2]])), ...saved?.[l.id]}]));

export default function App({saved}) {
  const calm = !!useReducedMotion(), [place, go] = usePlace(saved?.place), seen = useProgress(place);
  const [values, setValues] = useState(() => startValues(saved?.values)), [menu, setMenu] = useState(false);
  const [built, setBuilt] = useState(() => { try { return JSON.parse(localStorage.getItem('builds-done')) || {}; } catch { return {}; } });
  const onDone = id => setBuilt(b => { const next = {...b, [id]: 1}; try { localStorage.setItem('builds-done', JSON.stringify(next)); } catch { /* storage is off */ } return next; });
  const live = useRef();
  live.current = {place, values};
  useEffect(() => { window.claude?.hot?.snapshot?.(() => live.current); }, []);

  useEffect(() => { const l = lessons.find(x => x.id === place.id); document.title = l ? `${l.steps[place.cur].t} · ${l.name}` : place.id === 'build' ? `${exercises[place.cur]?.name || 'Exercise'} · Build it yourself` : 'System design lessons'; }, [place.id, place.cur]);
  // The landing page has its own look, and remembers where you stopped.
  useLayoutEffect(() => { document.documentElement.dataset.page = place.id === 'home' ? 'home' : 'lesson'; }, [place.id]);
  const [last, setLast] = useState(() => { try { return JSON.parse(localStorage.getItem('last-place')); } catch { return null; } });
  useEffect(() => { if (!lessons.some(l => l.id === place.id)) return; const p = {id: place.id, cur: place.cur}; setLast(p); try { localStorage.setItem('last-place', JSON.stringify(p)); } catch { /* storage is off */ } }, [place.id, place.cur]);
  const skip = () => { const m = document.querySelector('main, [role=main]'); m.tabIndex = -1; m.focus(); };

  return <MotionConfig reducedMotion="user">
    <button className="skip" onClick={skip}>Skip to the lesson</button>
    <Header lesson={lessons.find(l => l.id === place.id)} inside={place.id !== 'home'} seen={seen} open={menu} setOpen={setMenu} />
    {place.id === 'home' ? <Home seen={seen} built={built} go={go} calm={calm} last={last} /> : <div className="shell"><Sidebar place={place} seen={seen} built={built} /><div className="content">
      {place.id === 'build' ? <Build cur={place.cur} go={go} calm={calm} onDone={onDone} /> : <Lesson place={place} go={go} calm={calm} values={values} setValues={setValues} seen={seen} closeMenu={() => setMenu(false)} />}
    </div></div>}
    <footer><p>Main facts checked against public sources, listed in every lesson.</p><p>Timings, prices and visitor numbers are examples.</p></footer>
  </MotionConfig>;
}
