import {useEffect, useState} from 'react';

// The furthest step reached in each lesson, remembered in this browser.
export function useProgress({id, cur}) {
  const [seen, setSeen] = useState(() => { try { return JSON.parse(localStorage.getItem('lessons-seen')) || {}; } catch { return {}; } });
  useEffect(() => setSeen(s => (id === 'home' || id === 'build' || (s[id] || 0) > cur ? s : {...s, [id]: cur + 1})), [id, cur]);
  useEffect(() => { try { localStorage.setItem('lessons-seen', JSON.stringify(seen)); } catch { /* storage is off */ } }, [seen]);
  return seen;
}
