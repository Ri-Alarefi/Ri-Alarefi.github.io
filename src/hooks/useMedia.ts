import { useEffect, useState } from 'react';

export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener('change', update);
    return () => list.removeEventListener('change', update);
  }, [query]);
  return matches;
};

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

// Cursor effects only make sense with a real mouse or trackpad.
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)');

export const useRichEffects = () => {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const wide = useMediaQuery('(min-width: 900px)');
  return fine && !reduced && wide;
};
