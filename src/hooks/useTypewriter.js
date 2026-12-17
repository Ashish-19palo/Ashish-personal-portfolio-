import { useEffect, useState } from 'react';

/** Types and deletes each phrase in turn. With `still`, shows the first phrase only. */
export function useTypewriter(phrases, still = false) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(phrases[0].length);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[index];

  useEffect(() => {
    if (still) return undefined;
    const full = !deleting && length === phrase.length;
    const empty = deleting && length === 0;
    const delay = full ? 2000 : empty ? 250 : deleting ? 35 : 70;
    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setLength((n) => n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [phrase, phrases, length, deleting, still]);

  return still ? phrases[0] : phrase.slice(0, length);
}
