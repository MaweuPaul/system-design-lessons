import {useEffect, useRef} from 'react';

export function useKeys(actions) {
  const live = useRef();
  live.current = actions;
  useEffect(() => {
    const onKey = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input,textarea')) return;
      if (e.key === ' ' && e.target.closest?.('button,a,[role=button]')) return;
      const act = live.current[e.key.toLowerCase()];
      if (act) { if (e.key === ' ') e.preventDefault(); act(); }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
}
