import {Box, Drum, Flat} from './iso.jsx';

/* Every object stands on a platform whose top is z = 10. Movement lives in styles/objects.css:
   the block gets class "on", "wait" or "fail" while a message is leaving or reaching it. */
const INK = ['#64708c', '#414c68', '#2a3350'], SUN = ['#a7f3d0', '#4fdba5', '#1fb57f'], RED = ['#ff9d5c', '#d9480f', '#b93a08'];
const BLUE = ['#93c0fb', '#3b82f6', '#2563eb'], PALE = ['#ffffff', '#e3edff', '#bcd3fb'];
const three = [0, 1, 2];

const Screen = () => <>
  <Box y={5} z={10} w={44} d={26} h={4} c={PALE} />
  <Box y={-9} z={12} w={44} d={3} h={32} c={INK} front={<>
    <rect x="3" y="3" width="38" height="25" fill="#fff" />
    <rect x="3" y="3" width="38" height="6" fill="#d9480f" />
    {three.map(i => <rect key={i} className="type" style={{animationDelay: `${i * 0.35}s`}} x="7" y={12 + i * 5} width={[26, 18, 22][i]} height="2.6" fill="#2563eb" />)}
  </>} />
</>;

const Rack = () => three.map(i => <g key={i} className={`unit u${i}`}>
  <Box z={10 + i * 15} w={40} d={36} h={13} c={INK} front={<>
    {three.map(j => <circle key={j} className="led" style={{animationDelay: `${(i * 3 + j) * -0.37}s`}} cx={7 + j * 6} cy="6.5" r="1.9" fill={j ? '#6ee7b7' : '#fbbf24'} />)}
    <path d="M26 4.5h10M26 8.5h10" stroke="#a9b5d1" strokeWidth="1.6" />
  </>} side={<path d="M5 4.5h26M5 8.5h26" stroke="#64708c" strokeWidth="1.6" />} />
</g>);

const Disk = () => three.map(i => <g key={i} className={`unit u${i}`}>
  <Drum z={10 + i * 13} r={29} h={11} c={i === 2 ? SUN : PALE} />
  <circle className="led" style={{animationDelay: `${i * -0.5}s`}} cx="-16" cy={-3 - i * 13 + 4} r="2" fill="#d9480f" />
</g>);

const Card = () => <>
  <g className="card"><Box x={-2} y={-9} z={18} w={30} d={2} h={26} c={SUN} front={<><rect y="5" width="30" height="5" fill="#2a3350" /><rect x="4" y="14" width="9" height="6" fill="#fff" /></>} /></g>
  <Box z={10} w={36} d={30} h={13} c={INK} front={<><rect x="4" y="3" width="16" height="7" fill="#6ee7b7" className="led" /><path d="M24 4h2m3 0h2M24 8h2m3 0h2" stroke="#fff" strokeWidth="2" /></>} />
</>;

const List = () => <>
  <Box z={10} w={58} d={24} h={9} c={INK} front={three.map(i => <circle key={i} cx={11 + i * 18} cy="4.5" r="2.6" fill="#a9b5d1" />)} />
  {three.map(i => <g key={i} className="parcel" style={{animationDelay: `${i * -1.2}s`}}><Box z={19} w={12} d={12} h={11} c={i === 1 ? RED : SUN} /></g>)}
</>;

const Mail = () => <>
  <Box z={10} w={10} d={10} h={12} c={PALE} />
  <Box z={22} w={38} d={24} h={22} c={RED} front={<><rect x="7" y="6" width="24" height="3" fill="#2a3350" /><rect x="7" y="13" width="14" height="4" fill="#fff" /></>} />
  <g className="letter" transform="translate(0 -58)"><g><rect x="-13" y="-9" width="26" height="18" rx="1.5" fill="#fff" /><path d="M-13-8 0 2 13-8" fill="none" stroke="#d9480f" strokeWidth="2.5" /></g></g>
</>;

const Chip = () => <>
  {[-14, -5, 4, 13].map(k => <g key={k}><Box x={k} z={10} w={3} d={46} h={2} c={SUN} /><Box y={k} z={10} w={46} d={3} h={2} c={SUN} /></g>)}
  <g className="hover"><Box z={14} w={38} d={38} h={8} c={INK} />
    <Flat z={22}><rect className="core" x="-11" y="-11" width="22" height="22" rx="2" fill="#6ee7b7" /></Flat>
    <path className="bolt" d="M3-46-7-30h6l-3 13 11-17H1z" fill="#fbbf24" /></g>
</>;

const Turntable = () => <>
  <Box z={10} w={44} d={44} h={12} c={INK} front={three.map(i => <rect key={i} className="led" style={{animationDelay: `${i * -0.4}s`}} x={6 + i * 12} y="4" width="8" height="4" fill="#fbbf24" />)} />
  <Drum z={22} r={27} h={5} c={PALE} />
  <Flat z={27}><g className="turn"><path d="M-13-3H3v-7L16 0 3 10V3h-16z" fill="#d9480f" /></g></Flat>
</>;

const Globe = () => <>
  <Drum z={10} r={20} h={5} c={INK} />
  <g className="hover"><g transform="translate(0 -44)" fill="none" stroke="#fff" strokeWidth="2">
    <circle r="25" fill="#3b82f6" stroke="none" /><path d="M-10-23a25 25 0 0 0-4 44A30 30 0 0 1-10-23z" fill="#fff" fillOpacity=".25" stroke="none" />
    <circle r="25" /><path d="M-25 0h50M-21-13h42M-21 13h42" strokeOpacity=".7" />
    {three.map(i => <ellipse key={i} className="spin" style={{animationDelay: `${i * -1.3}s`}} rx="25" ry="25" />)}
    <circle className="pin" cx="9" cy="9" r="4" fill="#d9480f" />
  </g></g>
</>;

const Gate = () => <>
  <Box x={-20} z={10} w={12} d={14} h={34} c={INK} front={<><circle className="stop" cx="6" cy="7" r="3" fill="#d9480f" /><circle className="pass" cx="6" cy="15" r="3" fill="#6ee7b7" /></>} />
  <g transform="translate(-14 -44)"><g className="arm"><path d="M0 0 42 21" stroke="#fff" strokeWidth="7" strokeLinecap="round" /><path d="M6 3 42 21" stroke="#d9480f" strokeWidth="7" strokeDasharray="8 8" /></g></g>
  <Box x={22} z={10} w={8} d={10} h={20} c={PALE} />
</>;

const Cards = () => <>
  <Box z={10} w={40} d={44} h={8} c={INK} />
  {[-16, -8, 0, 8, 16].map((y, i) => <g key={y} className={`index i${i}`}><Box y={y} z={18} w={34} d={2.5} h={20} c={i === 2 ? SUN : PALE} front={<><rect x={2 + i * 5} y="-4" width="9" height="5" fill="#d9480f" /><path d="M5 7h22M5 12h15" stroke="#2563eb" strokeWidth="2" /></>} /></g>)}
</>;

const Switch = () => <>
  <Box z={10} w={38} d={32} h={26} c={PALE} front={<><rect x="6" y="6" width="26" height="14" fill="#2a3350" /><rect className="pass" x="9" y="9" width="8" height="8" fill="#6ee7b7" /><rect className="stop" x="21" y="9" width="8" height="8" fill="#d9480f" /></>} />
  <Flat z={36}><rect x="-12" y="-5" width="24" height="10" rx="5" fill="#2a3350" /></Flat>
  <g transform="translate(0 -36)"><g className="lever"><path d="M0 0v-20" stroke="#2a3350" strokeWidth="5" strokeLinecap="round" /><circle cy="-22" r="7" fill="#d9480f" /></g></g>
</>;

const Crowd = () => [[-14, -12, RED], [14, -10, SUN], [-12, 14, BLUE], [12, 14, RED]].map(([x, y, c], i) => <g key={i} transform={`translate(${x - y} ${(x + y) / 2 - 10})`}>
  <ellipse rx="10" ry="5" fill="#2a3350" fillOpacity=".25" />
  <g className="hop" style={{animationDelay: `${i * -0.33}s`}}><path d="M-8 0C-8-14-5-19 0-19S8-14 8 0A8 4 0 0 1-8 0z" fill={c[1]} /><path d="M0-19C5-19 8-14 8 0A8 4 0 0 1 0 4z" fill={c[2]} /><circle cy="-24" r="7.5" fill={c[0]} /></g>
</g>);

const Crate = () => <>
  <Box z={10} w={46} d={40} h={26} c={BLUE} front={<><path d="M0 8h46M0 18h46" stroke="#1d4fd0" strokeWidth="2" /><rect x="15" y="9" width="16" height="8" rx="1" fill="#fff" /></>} side={<path d="M0 8h40M0 18h40" stroke="#173fa8" strokeWidth="2" />} />
  {three.map(i => <g key={i} className="drop" style={{animationDelay: `${i * -1.1}s`}}><Box x={-11 + i * 11} y={6 - i * 6} z={38} w={15} d={12} h={3} c={[PALE, RED, SUN][i]} /></g>)}
</>;

const Film = () => <>
  <Box y={4} z={10} w={54} d={30} h={7} c={INK} front={three.map(i => <circle key={i} className="led" style={{animationDelay: `${i * -0.5}s`}} cx={10 + i * 8} cy="3.5" r="1.8" fill="#6ee7b7" />)} />
  <Box y={-6} z={17} w={54} d={5} h={36} c={INK} front={<>
    <rect x="3" y="3" width="48" height="26" rx="1.5" fill="#dfebff" /><path className="core" d="M22 9v14l12-7z" fill="#d9480f" />
    <g className="reel">{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={i * 9 - 9} y="31" width="5" height="3" fill="#fff" />)}</g></>} />
</>;

const Car = () => <>
  <Flat z={10}><path d="M-30 0h60" stroke="#8b97b5" strokeWidth="3" strokeDasharray="7 6" className="lane" /></Flat>
  <g className="drive"><Box z={14} w={46} d={22} h={10} c={RED} front={<><circle cx="10" cy="10" r="5" fill="#2a3350" /><circle cx="36" cy="10" r="5" fill="#2a3350" /></>} side={<rect x="3" y="2" width="5" height="4" fill="#fbbf24" />} />
    <Box x={-3} z={24} w={25} d={19} h={10} c={RED} front={<rect x="2" y="2" width="21" height="7" fill="#dfebff" />} side={<rect x="2" y="2" width="15" height="7" fill="#bcd3fb" />} /></g>
</>;

const Map3d = () => <>
  <Box z={10} w={60} d={60} h={4} c={SUN} />
  <Flat z={14}><path d="M-30-8h60M-30 14h60M-10-30v60M12-30v60" stroke="#fff" strokeWidth="4" /><path d="M-30-30l60 60" stroke="#3b82f6" strokeWidth="6" strokeOpacity=".6" /></Flat>
  {[[-16, -2, 0], [18, -6, 1], [2, 14, 2]].map(([x, y, i]) => <g key={i} transform={`translate(${x} ${y - 14})`}><g className="hop" style={{animationDelay: `${i * -0.4}s`}}><path d="M0 0C-9-12-9-15-9-18a9 9 0 0 1 18 0c0 3 0 6-9 18z" fill={['#d9480f', '#2563eb', '#d9480f'][i]} /><circle cy="-18" r="3.5" fill="#fff" /></g></g>)}
</>;

const Stamp = () => <>
  <Box z={10} w={50} d={36} h={6} c={PALE} />
  <Flat z={16}><path d="M-14 2h12M4 2h12" stroke="#2563eb" strokeWidth="4" className="led" /></Flat>
  <g className="press"><Box z={20} w={30} d={20} h={8} c={INK} /><Box z={28} w={9} d={9} h={14} c={RED} /><g transform="translate(0 -46)"><circle r="9" fill="#d9480f" /><circle cx="-3" cy="-3" r="3" fill="#ff9d5c" /></g></g>
</>;

const Book = () => <>
  <Box z={10} w={50} d={44} h={8} c={BLUE} />
  <Box z={18} w={46} d={40} h={5} c={PALE} />
  <Flat z={23}><path d="M0-20v40" stroke="#bcd3fb" strokeWidth="2" />{three.map(i => <path key={i} className="type" style={{animationDelay: `${i * 0.35}s`}} d={`M-19 ${-12 + i * 11}h14M5 ${-12 + i * 11}h14`} stroke="#2563eb" strokeWidth="3" />)}</Flat>
  <g className="page"><path d="M0-23 40-3 20 7-20-13z" transform="translate(-10 -1)" fill="#fff" stroke="#bcd3fb" /></g>
</>;

const Ship = () => <>
  <Box z={10} w={58} d={34} h={6} c={INK} />
  <Box x={-14} z={16} w={25} d={26} h={15} c={BLUE} front={<path d="M5 2v11M10 2v11M15 2v11M20 2v11" stroke="#1d4fd0" strokeWidth="1.5" />} />
  <Box x={14} z={16} w={25} d={26} h={15} c={SUN} front={<path d="M5 2v11M10 2v11M15 2v11M20 2v11" stroke="#08805a" strokeWidth="1.5" />} />
  <g className="crane"><Box x={-14} z={33} w={25} d={26} h={15} c={RED} front={<path d="M5 2v11M10 2v11M15 2v11M20 2v11" stroke="#8f2d06" strokeWidth="1.5" />} /><path d="M-14-55v-26" stroke="#2a3350" strokeWidth="2" /></g>
</>;

const Lens = () => <>
  <Box z={10} w={56} d={50} h={5} c={PALE} />
  <Flat z={15}>{[0, 1, 2, 3].map(i => <path key={i} d={`M-22 ${-17 + i * 11}h${[42, 34, 40, 26][i]}`} stroke={i === 1 ? '#1fb57f' : '#bcd3fb'} strokeWidth="4" />)}</Flat>
  <g className="scan"><g transform="translate(0 -40)"><path d="M11 11 26 26" stroke="#2a3350" strokeWidth="7" strokeLinecap="round" /><circle r="15" fill="#dfebff" fillOpacity=".7" stroke="#2563eb" strokeWidth="5" /><path d="M-7-5a9 9 0 0 1 7-4" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></g></g>
</>;

const Padlock = () => <>
  <Drum z={10} r={26} h={6} c={PALE} />
  <g className="hover"><path className="shackle" d="M-11-46v-9a11 11 0 0 1 22 0v9" fill="none" stroke="#64708c" strokeWidth="6" /><rect x="-19" y="-47" width="38" height="29" rx="5" fill="#fbbf24" /><path d="M5-47h9a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H5z" fill="#f59e0b" /><circle cy="-35" r="4.5" fill="#2a3350" /><path d="M0-34v8" stroke="#2a3350" strokeWidth="4" strokeLinecap="round" /></g>
</>;

const Vault = () => <>
  <Box z={10} w={48} d={44} h={42} c={INK} front={<><rect x="5" y="5" width="38" height="32" rx="2" fill="#a9b5d1" /><g transform="translate(24 21)"><circle r="10" fill="#2a3350" /><g className="turn"><path d="M-10 0h20M0-10v20" stroke="#fbbf24" strokeWidth="3" /></g><circle r="3" fill="#fbbf24" /></g><circle className="led" cx="38" cy="10" r="2" fill="#1fb57f" /></>} />
</>;

const Bell = () => <>
  <Drum z={10} r={24} h={6} c={PALE} />
  <g className="ring"><g transform="translate(0 -22)"><circle cy="1" r="5" fill="#b93a08" /><path d="M-21-3c6-5 5-13 6-20C-13-34-7-38 0-38S13-34 15-23c1 7 0 15 6 20z" fill="#fbbf24" /><path d="M4-38c6 1 10 6 11 15 1 7 0 15 6 20H6c4-12 3-25-2-35z" fill="#f59e0b" /><circle cy="-40" r="4" fill="#b93a08" /></g></g>
  <g className="waves" fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round"><path d="M-30-58a22 22 0 0 0-3 20M30-58a22 22 0 0 1 3 20" /></g>
</>;

const Paper = () => <>
  <Box z={10} w={56} d={58} h={5} c={PALE} />
  <Flat z={15}>{[0, 1, 2, 3].map(i => <path key={i} className="type" style={{animationDelay: `${i * 0.5}s`}} d={`M-22 ${-20 + i * 13}h${[40, 32, 42, 22][i]}`} stroke="#8b97b5" strokeWidth="3.5" />)}</Flat>
  {[['#d9480f', -10, -26, 'penA'], ['#1fb57f', 12, -12, 'penB']].map(([c, x, y, k]) => <g key={k} className={k}><path transform={`translate(${x} ${y})`} d="M0 0-3-22 13-9 5-7z" fill={c} stroke="#fff" strokeWidth="1.5" /></g>)}
</>;

const Tape = () => <>
  <Box z={10} w={62} d={34} h={7} c={INK} />
  {[-22, -7, 8].map((x, i) => <Box key={x} x={x} z={17} w={12} d={24} h={11} c={i % 2 ? PALE : BLUE} />)}
  <g className="append"><Box x={23} z={17} w={12} d={24} h={11} c={SUN} /></g>
</>;

const Clock = () => <>
  <Drum z={10} r={24} h={6} c={PALE} />
  <g transform="translate(0 -40)"><circle cx="3" cy="2" r="26" fill="#1d4fd0" /><circle r="26" fill="#2563eb" /><circle r="21" fill="#fff" />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M0-18v-2" stroke="#8b97b5" strokeWidth="2" transform={`rotate(${i * 30})`} />)}
    <path className="hour" d="M0 2v-11" stroke="#2a3350" strokeWidth="4" strokeLinecap="round" /><path className="minute" d="M0 3v-19" stroke="#d9480f" strokeWidth="2.5" strokeLinecap="round" /><circle r="3" fill="#2a3350" /></g>
</>;

const Layers = () => <>
  {[0, 1, 2].map(i => <Box key={i} z={10 + i * 11} w={54} d={48} h={7} c={[BLUE, PALE, BLUE][i]} />)}
  <g className="drop"><Box z={43} w={54} d={48} h={7} c={SUN} /></g>
</>;

const Funnel = () => <>
  <Box z={10} w={44} d={40} h={9} c={INK} />
  {[-15, 0, 14].map((x, i) => <rect key={x} className="grain" style={{animationDelay: `${i * 0.4}s`}} x={x - 4} y="-84" width="8" height="8" rx="2" fill={['#1fb57f', '#fbbf24', '#d9480f'][i]} />)}
  <path d="M-28-58a28 12 0 0 0 56 0L7-32v14h-14v-14z" fill="#2563eb" /><path d="M10-47 28-58 7-32v14H1v-15z" fill="#1d4fd0" /><ellipse cy="-58" rx="28" ry="12" fill="#93c0fb" /><ellipse cy="-57" rx="21" ry="8" fill="#1d4fd0" />
</>;

const BRAIN = [[0, -66], [-20, -54], [20, -54], [-20, -32], [20, -32], [0, -22], [0, -44]];
const Brain = () => <>
  <Drum z={10} r={26} h={6} c={INK} />
  <g className="hover"><path d={[[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5]].map(([a, b]) => `M${BRAIN[a]}L${BRAIN[b]}`).join('')} stroke="#93c0fb" strokeWidth="3" />
    {BRAIN.map(([x, y], i) => <circle key={i} className="think" style={{animationDelay: `${i * 0.23}s`}} cx={x} cy={y} r={i === 6 ? 9 : 6.5} fill={i === 6 ? '#1fb57f' : '#2563eb'} />)}</g>
</>;

export const OBJECTS = {tape: Tape, clock: Clock, layers: Layers, funnel: Funnel, brain: Brain, book: Book, ship: Ship, lens: Lens, padlock: Padlock, vault: Vault, bell: Bell, paper: Paper, crate: Crate, film: Film, car: Car, map: Map3d, stamp: Stamp, screen: Screen, rack: Rack, disk: Disk, card: Card, list: List, mail: Mail, chip: Chip, turntable: Turntable, globe: Globe, gate: Gate, cards: Cards, switch: Switch, crowd: Crowd};
