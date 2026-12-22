import {motion} from 'motion/react';

const SHARDS = Array.from({length: 9}, (_, i) => { const a = i / 9 * Math.PI * 2 + 0.4; return [Math.cos(a), Math.sin(a), i]; });
const PAPER = ['#2563eb', '#1fb57f', '#fbbf24', '#ff7a3d', '#93c0fb'];
const CONFETTI = Array.from({length: 44}, (_, i) => ({x: (i * 137) % 840, size: 7 + i % 4 * 2, color: PAPER[i % 5], delay: i % 11 * 0.09, turn: (i % 2 ? 1 : -1) * (220 + i * 13)}));

// What happens when a message lands: a failed one breaks apart, an answer gets a tick, anything else throws a few sparks.
export function Arrival({kind, x, y, color}) {
  const fail = kind === 'fail';
  return <g transform={`translate(${x} ${y - 6})`} pointerEvents="none">
    {SHARDS.slice(0, fail ? 9 : 6).map(([c, s, i]) => <motion.rect key={i} width={fail ? 9 : 5} height={fail ? 9 : 5} rx="1.5" fill={fail && i % 2 ? '#d9480f' : color}
      initial={{x: 0, y: 0, opacity: 1, rotate: 0}} animate={{x: c * (fail ? 74 : 56), y: fail ? [0, s * 30 - 44, s * 26 + 34] : s * 26 - 34, opacity: [1, 1, 0], rotate: fail ? 260 : 90}} transition={{duration: fail ? 0.95 : 0.6, ease: 'easeOut'}} />)}
    {kind === 'reply' && <motion.g initial={{scale: 0, y: -58, opacity: 0}} animate={{scale: [0, 1.25, 1, 1], opacity: [0, 1, 1, 0], y: -74}} transition={{duration: 1.1}}><circle r="13" fill="#1fb57f" /><path d="M-6 0l4 5 8-9" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></motion.g>}
    {fail && <motion.g initial={{scale: 0, y: -58, opacity: 0}} animate={{scale: [0, 1.25, 1, 1], opacity: [0, 1, 1, 0], y: -74}} transition={{duration: 1.1}}><circle r="13" fill="#d9480f" /><path d="M-5-5 5 5M5-5-5 5" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" /></motion.g>}
  </g>;
}

// A little party when somebody reaches the last step of a lesson.
export function Confetti({view}) {
  return <g pointerEvents="none">{CONFETTI.map((p, i) => <motion.rect key={i} width={p.size} height={p.size * 0.6} rx="1" fill={p.color}
    initial={{x: view.x + p.x / 840 * view.w, y: view.y - 20, rotate: 0, opacity: 1}} animate={{y: view.y + view.h + 20, rotate: p.turn, opacity: [1, 1, 0]}} transition={{duration: 2.1 + i % 5 * 0.25, delay: p.delay, ease: 'easeIn'}} />)}</g>;
}
