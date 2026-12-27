import {motion} from 'motion/react';
import {Box} from './iso.jsx';
import {OBJECTS} from './objects.jsx';

export default function Block({node: [label, , kind], at, order, narrow, state, picked, onPick, bare}) {
  const Thing = OBJECTS[kind], scale = bare ? 1 : narrow ? 0.76 : 1.14;
  return (
    <g transform={`translate(${at[0]} ${at[1]})`} className={`block ${state} ${picked ? 'picked' : ''}`} role="button" tabIndex="0" aria-label={`Learn about: ${label}`}
      onClick={onPick} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(); } }}>
      <g transform={`scale(${scale})`}>
        <path className="shadow" d="M0-26L74 11 0 48-74 11Z" />
        <motion.g initial={{y: -160, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{type: 'spring', stiffness: 150, damping: 13, delay: order * 0.09}}>
          <g className="lift">
            {!bare && <Box w={66} d={66} h={10} />}
            <motion.g initial={{scale: 0}} animate={{scale: 1}} style={{originX: 0.5, originY: 1}} transition={{type: 'spring', stiffness: 260, damping: 14, delay: 0.25 + order * 0.09}}><Thing /></motion.g>
          </g>
        </motion.g>
      </g>
      <text className="label" y={narrow ? 47 : bare ? 58 : 65} textAnchor="middle" fontSize={narrow ? 15 : 17}>{label}</text>
    </g>
  );
}
