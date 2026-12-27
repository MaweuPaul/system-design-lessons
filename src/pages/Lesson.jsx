import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {groups, lessons} from '../lessons/index.js';
import {useKeys} from '../hooks/useKeys.js';
import Stage from '../stage/Stage.jsx';
import About from '../components/About.jsx';
import Icon from '../components/Icon.jsx';
import Lab from '../components/Lab.jsx';
import MachineCard from '../components/MachineCard.jsx';
import More from '../components/More.jsx';
import {Changed, Learn} from '../components/Side.jsx';
import StepPanel from '../components/StepPanel.jsx';
import Stepper from '../components/Stepper.jsx';
import WaitBar from '../components/WaitBar.jsx';

const SPEEDS = [1, 2, 0.5];

export default function Lesson({place, go, calm, values, setValues, seen, closeMenu}) {
  const [playing, setPlaying] = useState(!calm), [speed, setSpeed] = useState(1), [run, setRun] = useState(0), [picked, setMachine] = useState(null), [whole, setWhole] = useState(false), [ended, setEnded] = useState(false);

  const index = lessons.findIndex(l => l.id === place.id), lesson = lessons[index], after = lessons[index + 1], {cur, dir} = place;
  const base = lesson.steps[cur], step = base.lab ? {...base, ...lesson.lab.run(values[lesson.id])} : base;
  const fill = useRef(), group = groups.find(g => g[2].includes(lesson)), goTo = i => { replay(); go(lesson.id, i); };
  const minutes = Math.max(1, Math.round(lesson.steps.reduce((n, s) => n + `${s.t} ${s.b} ${s.n}`.split(' ').length, 0) / 180));
  const machine = picked && lesson.nodes[picked] ? picked : null; // another lesson may not have this machine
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
  useKeys({arrowright: () => !last && next(), arrowleft: back, ' ': toggle, escape: () => { closeMenu(); setMachine(null); }});

  useEffect(() => { setMachine(null); setEnded(false); if (!calm) setPlaying(true); }, [place.id, cur]);
  useEffect(() => setWhole(false), [place.id]);

  return <>
    <div id="hero">
      <main>
        <motion.div id="intro" key={lesson.id} initial={{opacity: 0, y: 18}} animate={{opacity: 1, y: 0}}><div className="line"><p className="crumb">{group[0]} <span aria-hidden="true">/</span> {group[1]} <span aria-hidden="true">/</span> Lesson {index + 1} of {lessons.length}</p><div className="pills"><span><Icon name="clock" />{minutes} min</span><span>{total} steps</span></div></div><h1>{lesson.title}</h1><p>{lesson.intro} <button className="link-button" onClick={() => document.getElementById('about').scrollIntoView({behavior: calm ? 'auto' : 'smooth'})}>New to this? See what each machine does</button></p></motion.div>
        <Stage lesson={lesson} flow={step.flow} fill={fill} readTime={readTime} onEnd={onEnd} ended={ended} playing={playing && !(whole && machine)} speed={speed} calm={calm} runKey={`${lesson.id}-${cur}-${run}`} party={last && lesson.id} onPick={setMachine} picked={machine}
          top={<WaitBar id={lesson.id} label={step.w || lesson.wait} time={step.time} max={lesson.max} unit={lesson.unit} calm={calm} />}>
          <button onClick={toggle} aria-label={ended ? 'Play again' : playing ? 'Pause' : 'Play'} title={ended ? 'Play again (Space)' : playing ? 'Pause (Space)' : 'Play (Space)'}><Icon name={ended ? 'replay' : playing ? 'pause' : 'play'} /></button>
          <div className="choice" role="group" aria-label="What to play"><button aria-pressed={!whole} onClick={playStep} title="Play this step once">This step</button><button aria-pressed={whole} onClick={playAll} title="Play every step, from the first to the last">Whole lesson</button></div>
          <button onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % 3])} aria-label={`Speed ${speed} times`} title="Speed">{speed}×</button>
        </Stage>
        <Stepper lesson={lesson} cur={cur} goTo={goTo} fill={fill} />
        <div className="right">{machine ? <MachineCard key={'machine-' + machine} lesson={lesson} id={machine} step={cur + 1} calm={calm} playing={playing || ended} close={() => setMachine(null)} go={id => { setMachine(null); go(id, 0); scrollTo(0, 0); }} />
        : <StepPanel id={lesson.id} step={step} cur={cur} total={total} dir={dir} back={back} next={next}
          nextLabel={!last ? lesson.steps[cur + 1].t : after ? 'Next lesson: ' + after.name : 'Back to the first lesson'}>
          <Changed lesson={lesson} step={step} cur={cur} />
          {step.lab && <Lab controls={lesson.lab.controls} values={values[lesson.id]} say={step.say} change={change} />}
        </StepPanel>}
        <Learn lesson={lesson} reached={Math.max(seen[lesson.id] || 0, cur + 1)} /></div>
      </main>
    </div>
    <About lesson={lesson} onPick={setMachine} />
    <More lesson={lesson} />
  </>;
}
