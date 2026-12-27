import {AnimatePresence, motion} from 'motion/react';
import {groups} from '../lessons/index.js';
import Icon from './Icon.jsx';
import Search from './Search.jsx';

const Logo = () => <svg className="logo" viewBox="-16 -17 32 34" aria-hidden="true"><path className="l1" d="M0-16 15-8 0 0-15-8z" /><path className="l2" d="M-15-8 0 0v16l-15-8z" /><path className="l3" d="M15-8 0 0v16l15-8z" /></svg>;

export default function Header({lesson, inside, seen, open, setOpen}) {
  return <header>
    <div className="bar">
      <a className="brand" href="#home"><Logo /> System design lessons</a>
      <Search />
      <a className="make" href="#build-1"><Icon name="tools" /> Build</a>
      <button className={inside ? 'inside-menu' : ''} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} /> All lessons</button>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="menu" aria-label="Lessons" initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} transition={{duration: 0.28, ease: 'easeOut'}}>
        <Search onVisit={() => setOpen(false)} />
        <div className="groups">
          {groups.map(([level, name, list]) => <section key={name}><small>{level}</small><h2>{name}</h2>
            {list.map(l => { const n = Math.min(seen[l.id] || 0, l.steps.length), total = l.steps.length;
              return <a key={l.id} href={`#${l.id}-1`} aria-current={l === lesson ? 'page' : undefined} onClick={() => setOpen(false)}>
                <b>{l.name}{n === total && <Icon name="done" />}</b><small>{n ? `${n} of ${total} steps seen` : `${total} steps`}</small>
                <span className="meter"><i style={{width: `${n / total * 100}%`}} /></span></a>; })}
          </section>)}
        </div>
      </motion.nav>}
    </AnimatePresence>
  </header>;
}
