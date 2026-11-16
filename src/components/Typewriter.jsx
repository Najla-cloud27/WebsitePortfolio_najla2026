import { useEffect, useRef, useState } from 'react';

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);

  return reduced;
}

/**
 * Smooth type / delete loop. When reduced motion is requested, the first role
 * is shown statically so the information stays available.
 */
function Typewriter({ words = [], className = '', typingSpeed = 85, deletingSpeed = 45, hold = 1700 }) {
  const reducedMotion = usePrefersReducedMotion();
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) {
      setText(words[0] || '');
      setDeleting(false);
      return undefined;
    }

    const current = words[wordIndex] || '';

    const schedule = (delay) => {
      timeoutRef.current = window.setTimeout(() => {
        if (deleting) {
          const next = current.slice(0, Math.max(0, text.length - 1));
          setText(next);
          if (next.length === 0) {
            setDeleting(false);
            setWordIndex((index) => (index + 1) % words.length);
          }
        } else if (text === current) {
          timeoutRef.current = window.setTimeout(() => setDeleting(true), hold);
        } else {
          setText(current.slice(0, text.length + 1));
        }
      }, delay);
    };

    schedule(deleting ? deletingSpeed : typingSpeed);

    return () => window.clearTimeout(timeoutRef.current);
  }, [text, deleting, wordIndex, words, reducedMotion, typingSpeed, deletingSpeed, hold]);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className="text-gradient font-semibold">
        {text || '\u00A0'}
      </span>
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-[1.05em] w-[3px] rounded-full bg-accent-light animate-caret"
        />
      )}
    </span>
  );
}

export default Typewriter;
