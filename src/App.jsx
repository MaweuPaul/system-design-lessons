import {useEffect, useRef, useState} from 'react';
import {MotionConfig, useReducedMotion} from 'motion/react';
import {lessons} from './lessons/index.js';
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

  return <MotionConfig reducedMotion="user">
    <Header lesson={lessons.find(l => l.id === place.id)} inside={place.id !== 'home'} seen={seen} open={menu} setOpen={setMenu} />
    {place.id === 'home' ? <Home seen={seen} built={built} go={go} calm={calm} /> : <div className="shell"><Sidebar place={place} seen={seen} built={built} /><div className="content">
      {place.id === 'build' ? <Build cur={place.cur} go={go} calm={calm} onDone={onDone} /> : <Lesson place={place} go={go} calm={calm} values={values} setValues={setValues} seen={seen} closeMenu={() => setMenu(false)} />}
    </div></div>}
    <footer><p>Main facts checked against public sources, listed in every lesson.</p><p>Timings, prices and visitor numbers are examples.</p></footer>
  </MotionConfig>;
}
