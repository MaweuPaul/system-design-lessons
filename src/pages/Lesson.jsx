import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {lessons} from '../lessons/index.js';
import {useKeys} from '../hooks/useKeys.js';
import {lengthOf} from '../stage/layout.js';
import Stage from '../stage/Stage.jsx';
import About from '../components/About.jsx';
import Icon from '../components/Icon.jsx';
import Lab from '../components/Lab.jsx';
import MachineCard from '../components/MachineCard.jsx';
import More from '../components/More.jsx';
import StepList from '../components/StepList.jsx';
import StepPanel from '../components/StepPanel.jsx';
import WaitBar from '../components/WaitBar.jsx';

const SPEEDS = [1, 2, 0.5];

export default function Lesson({place, go, calm, values, setValues, closeMenu}) {
  const [playing, setPlaying] = useState(!calm), [speed, setSpeed] = useState(1), [run, setRun] = useState(0), [machine, setMachine] = useState(null), [watch, setWatch] = useState(false);

  const index = lessons.findIndex(l => l.id === place.id), lesson = lessons[index], after = lessons[index + 1], {cur, dir} = place;
  const base = lesson.steps[cur], step = base.lab ? {...base, ...lesson.lab.run(values[lesson.id])} : base;
  const total = lesson.steps.length, last = cur === total - 1;

  const back = () => cur && go(lesson.id, cur - 1);
  const next = () => {
    if (!last) return go(lesson.id, cur + 1);
    go((after || lessons[0]).id, 0);
    scrollTo(0, 0);
  };
  const replay = () => { setRun(r => r + 1); setPlaying(true); };
  const change = (k, v) => { setValues(o => ({...o, [lesson.id]: {...o[lesson.id], [k]: v}})); setRun(r => r + 1); };
  useKeys({arrowright: () => !last && next(), arrowleft: back, r: replay, ' ': () => setPlaying(p => !p), escape: () => { closeMenu(); setMachine(null); }});

  useEffect(() => setMachine(null), [place.id, cur]);

  // Watch mode moves on by itself, once the animation has run and there was time to read. It stops at the last step.
  useEffect(() => {
    if (!watch || !playing || machine) return;
    if (last) return setWatch(false);
    const words = `${step.t} ${step.b} ${step.n}`.split(' ').length, t = setTimeout(next, Math.max(lengthOf(step.flow) / speed, words * 330 / speed));
    return () => clearTimeout(t);
  }, [watch, playing, machine, place.id, cur, speed, run]);

  return <>
    <div id="hero">
      <main>
        <motion.div id="intro" key={lesson.id} initial={{opacity: 0, y: 18}} animate={{opacity: 1, y: 0}}><h1>{lesson.title}</h1><p>{lesson.intro} <button className="link-button" onClick={() => document.getElementById('about').scrollIntoView({behavior: calm ? 'auto' : 'smooth'})}>New to this? See what each machine does</button></p></motion.div>
        <Stage lesson={lesson} flow={step.flow} playing={playing} speed={speed} calm={calm} runKey={`${lesson.id}-${cur}-${run}`} party={last && lesson.id} onPick={setMachine} picked={machine}>
          <button className="watch" aria-pressed={watch} onClick={() => { setWatch(!watch); setPlaying(true); if (!watch && last) go(lesson.id, 0); }}>{watch ? 'Stop watching' : 'Watch it all'}</button>
          <button onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % 3])} aria-label={`Speed ${speed} times`} title="Speed">{speed}×</button>
          <button onClick={replay} aria-label="Replay this step" title="Replay (R)"><Icon name="replay" /></button>
          <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'} title="Space"><Icon name={playing ? 'pause' : 'play'} /></button>
        </Stage>
        <WaitBar id={lesson.id} label={step.w || lesson.wait} time={step.time} max={lesson.max} unit={lesson.unit} foot={lesson.foot} calm={calm} />
        {machine ? <MachineCard key={'machine-' + machine} lesson={lesson} id={machine} step={cur + 1} calm={calm} playing={playing} close={() => setMachine(null)} go={id => { setMachine(null); go(id, 0); scrollTo(0, 0); }} />
        : <StepPanel id={lesson.id} step={step} cur={cur} total={total} dir={dir} back={back} next={next}
          nextLabel={!last ? lesson.steps[cur + 1].t : after ? 'Next lesson: ' + after.name : 'Back to the first lesson'}>
          {step.lab && <Lab controls={lesson.lab.controls} values={values[lesson.id]} say={step.say} change={change} />}
        </StepPanel>}
      </main>
    </div>
    <StepList lesson={lesson} cur={cur} go={go} />
    <About lesson={lesson} onPick={setMachine} />
    <More lesson={lesson} />
  </>;
}
