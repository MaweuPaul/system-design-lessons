import {AnimatePresence, motion} from 'motion/react';
import Icon from './Icon.jsx';

const rise = delay => ({initial: {opacity: 0, y: 14}, animate: {opacity: 1, y: 0}, transition: {delay}});

export default function StepPanel({id, step, cur, total, dir, nextLabel, back, next, children}) {
  return <section id="panel">
    <div className="ticks" aria-hidden="true">{Array.from({length: total}, (_, i) => <i key={i} className={i <= cur ? 'full' : ''} />)}</div>
    <div id="text" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={`${id}-${cur}`} initial={{opacity: 0, x: 28 * dir}} animate={{opacity: 1, x: 0}} exit={{opacity: 0, x: -28 * dir}} transition={{duration: 0.18}}>
          <small id="count">Step {cur + 1} of {total}</small>
          <motion.h2 {...rise(0.04)}>{step.t}</motion.h2><motion.p {...rise(0.1)}>{step.b}</motion.p>
          <motion.p className="note" {...rise(0.2)}><Icon name="tip" /><span>{step.n}</span></motion.p>
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
    <nav aria-label="Steps"><button disabled={!cur} onClick={back}>Back</button><button id="next" onClick={next}><span>{nextLabel}</span><Icon name="next" /></button></nav>
    <small className="hint">Arrow keys change step, R replays, Space pauses.</small>
  </section>;
}
