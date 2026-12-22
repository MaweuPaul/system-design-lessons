import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {lessons} from '../lessons/index.js';
import {useKeys} from '../hooks/useKeys.js';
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
  const [playing, setPlaying] = useState(!calm), [speed, setSpeed] = useState(1), [run, setRun] = useState(0), [machine, setMachine] = useState(null), [whole, setWhole] = useState(false), [ended, setEnded] = useState(false);

  const index = lessons.findIndex(l => l.id === place.id), lesson = lessons[index], after = lessons[index + 1], {cur, dir} = place;
  const base = lesson.steps[cur], step = base.lab ? {...base, ...lesson.lab.run(values[lesson.id])} : base;
  const total = lesson.steps.length, last = cur === total - 1;

  const back = () => cur && go(lesson.id, cur - 1);
  const next = () => {
    if (!last) return go(lesson.id, cur + 1);
    go((after || lessons[0]).id, 0);
    scrollTo(0, 0);
  };
  const replay = () => { setRun(r => r + 1); setEnded(false); setPlaying(true); };
  const playStep = () => { setWhole(false); replay(); };
  const playAll = () => { setMachine(null); setWhole(true); replay(); go(lesson.id, 0); };
  const toggle = () => ended ? (whole && last ? playAll() : replay()) : setPlaying(!playing);
  const change = (k, v) => { setValues(o => ({...o, [lesson.id]: {...o[lesson.id], [k]: v}})); setRun(r => r + 1); setEnded(false); setPlaying(!calm); };
  // A step has played to its end: move on when the whole lesson is playing, otherwise stop there.
  const onEnd = () => { if (whole && !last) return next(); setEnded(true); setPlaying(false); };
  const readTime = whole ? `${step.t} ${step.b} ${step.n}`.split(' ').length * 330 : 0;
  useKeys({arrowright: () => !last && next(), arrowleft: back, r: playStep, ' ': toggle, escape: () => { closeMenu(); setMachine(null); }});

  useEffect(() => { setMachine(null); setEnded(false); if (!calm) setPlaying(true); }, [place.id, cur]);
  useEffect(() => setWhole(false), [place.id]);

  return <>
    <div id="hero">
      <main>
        <motion.div id="intro" key={lesson.id} initial={{opacity: 0, y: 18}} animate={{opacity: 1, y: 0}}><h1>{lesson.title}</h1><p>{lesson.intro} <button className="link-button" onClick={() => document.getElementById('about').scrollIntoView({behavior: calm ? 'auto' : 'smooth'})}>New to this? See what each machine does</button></p></motion.div>
        <Stage lesson={lesson} flow={step.flow} cur={cur} goTo={i => { replay(); go(lesson.id, i); }} readTime={readTime} onEnd={onEnd} ended={ended} playing={playing && !(whole && machine)} speed={speed} calm={calm} runKey={`${lesson.id}-${cur}-${run}`} party={last && lesson.id} onPick={setMachine} picked={machine}>
          <button onClick={toggle} aria-label={ended ? 'Play again' : playing ? 'Pause' : 'Play'} title={ended ? 'Play again (Space)' : playing ? 'Pause (Space)' : 'Play (Space)'}><Icon name={ended ? 'replay' : playing ? 'pause' : 'play'} /></button>
          <div className="choice" role="group" aria-label="What to play"><button aria-pressed={!whole} onClick={playStep} title="Play this step once (R)">This step</button><button aria-pressed={whole} onClick={playAll} title="Play every step, from the first to the last">Whole lesson</button></div>
          <button onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % 3])} aria-label={`Speed ${speed} times`} title="Speed">{speed}×</button>
        </Stage>
        <WaitBar id={lesson.id} label={step.w || lesson.wait} time={step.time} max={lesson.max} unit={lesson.unit} foot={lesson.foot} calm={calm} />
        {machine ? <MachineCard key={'machine-' + machine} lesson={lesson} id={machine} step={cur + 1} calm={calm} playing={playing || ended} close={() => setMachine(null)} go={id => { setMachine(null); go(id, 0); scrollTo(0, 0); }} />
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
