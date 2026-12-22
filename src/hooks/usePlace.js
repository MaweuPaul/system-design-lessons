import {useEffect, useState} from 'react';
import {lessons} from '../lessons/index.js';

const fromHash = () => {
  const own = location.hash.match(/^#build(?:-(\d+))?$/);
  if (own) return {id: 'build', cur: Math.max(0, (+own[1] || 1) - 1)};
  const [, id, n] = location.hash.match(/^#([a-z]+)-(\d+)$/) || [], lesson = lessons.find(l => l.id === id);
  if (!lesson) return {id: 'home', cur: 0};
  return {id: lesson.id, cur: Math.max(0, Math.min(lesson.steps.length, +n || 1) - 1)};
};

// Which lesson and step is open, kept in step with the address (#cache-3). Anything else is the home page.
export function usePlace(saved) {
  const [place, setPlace] = useState(() => (saved?.id === 'home' || saved?.id === 'build' || lessons.some(l => l.id === saved?.id) ? saved : {...fromHash(), dir: 1}));
  useEffect(() => {
    const onHash = () => setPlace(p => { const h = fromHash(); if (h.id !== p.id) scrollTo(0, 0); return h.id === p.id && h.cur === p.cur ? p : {...h, dir: 1}; });
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  const go = (id, cur) => {
    setPlace({id, cur, dir: id === place.id && cur < place.cur ? -1 : 1});
    location.hash = `${id}-${cur + 1}`;
  };
  return [place, go];
}
