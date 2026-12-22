// Where each slot sits: wide x, y then phone x, y.
const slots = {sw: [140, 400, 75, 345], nw: [140, 170, 75, 90], c: [370, 285, 200, 215], ne: [600, 170, 325, 90], se: [600, 400, 325, 345], e: [780, 310, 200, 425]};
export const place = (slot, narrow) => (narrow ? slots[slot].slice(2) : slots[slot].slice(0, 2));
export const view = narrow => (narrow ? {x: 0, y: 0, w: 400, h: 490} : {x: 40, y: 66, w: 840, h: 420});

export const REST = 350, END = 900;
export const travel = kind => ({slow: 2800, rush: 2000}[kind] || 1250);

export const KINDS = {
  ask: {fill: '#2563eb', side: ['#1d4fd0', '#173fa8']},
  reply: {fill: '#08805a', side: ['#066b4a', '#054f38']},
  slow: {fill: '#d9480f', side: ['#b93a08', '#8f2d06']},
  rush: {fill: '#d9480f', side: ['#b93a08', '#8f2d06']},
  fail: {fill: '#2a3350', side: ['#141b2b', '#000']},
};
export const lengthOf = flow => flow.reduce((s, f) => s + travel(f[3]) + REST, END);
