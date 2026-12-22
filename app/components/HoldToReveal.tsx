'use client';

import { useEffect, useRef, useState } from 'react';
import MoonPhase, { MOON_FRAMES } from './MoonPhase';

export default function HoldToReveal() {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [containerHidden, setContainerHidden] = useState(false);

  const holdingRef = useRef(false);
  const rafRef = useRef<number>(0);
  const progressRef = useRef(0);

  const loop = () => {
    if (!holdingRef.current) return;
    progressRef.current += 0.8;
    setProgress(progressRef.current);

    if (progressRef.current >= 100) {
      setRevealed(true);
      setContainerHidden(true);
    } else {
      rafRef.current = requestAnimationFrame(loop);
    }
  };

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    if ('touches' in e) e.preventDefault();
    holdingRef.current = true;
    rafRef.current = requestAnimationFrame(loop);
  };

  const end = () => {
    holdingRef.current = false;
    cancelAnimationFrame(rafRef.current);
    if (!revealed) {
      progressRef.current = 0;
      setProgress(0);
    }
  };

  // Keyboard equivalent of press-and-hold: holding Enter or Space fires the
  // same progress loop as mousedown/touchstart. Browsers auto-repeat keydown
  // while a key is held, so we ignore repeats once already holding — the
  // corresponding keyup (which only fires once, on release) calls end().
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    e.preventDefault();
    if (holdingRef.current) return;
    holdingRef.current = true;
    rafRef.current = requestAnimationFrame(loop);
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    end();
  };

  // Global mouseup / touchend so releasing outside button still stops
  useEffect(() => {
    window.addEventListener('mouseup', end);
    window.addEventListener('touchend', end);
    return () => {
      window.removeEventListener('mouseup', end);
      window.removeEventListener('touchend', end);
    };
  }, [revealed]); // eslint-disable-line react-hooks/exhaustive-deps

  // Holding waxes the moon from new to the one on October 6.
  const frame = revealed
    ? MOON_FRAMES - 1
    : Math.min(MOON_FRAMES - 1, Math.floor((progress / 100) * MOON_FRAMES));

  return (
    <section className="hold">
      <h3>don&apos;t rush</h3>
      {containerHidden ? (
        <MoonPhase frame={frame} className="hold-moon" />
      ) : (
        <button
          id="hold-btn"
          type="button"
          onMouseDown={start}
          onTouchStart={start}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onBlur={end}
          onContextMenu={(e) => e.preventDefault()}
        >
          <MoonPhase frame={frame} className="hold-moon" />
          <span className="hold-label">press and hold</span>
        </button>
      )}
      <p id="secret-message" className={revealed ? 'show' : ''} aria-live="polite">
        {revealed && 'Every clock I own runs slower on the days I get to talk to you.'}
      </p>
    </section>
  );
}
