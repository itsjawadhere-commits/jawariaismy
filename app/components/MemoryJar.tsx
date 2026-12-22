'use client';
/* eslint-disable @next/next/no-img-element */

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { THINGS_I_NOTICED } from '../lib/data/thingsINoticed';

const TOTAL = THINGS_I_NOTICED.length;
const STORAGE_KEY = 'memory_jar_order';
const STORAGE_POS = 'memory_jar_pos';

// deterministic seeded shuffle so the pull order stays the same across visits
function shuffledOrder(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  let seed = 4211;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Resolves when the animation ends, and also if it is cancelled. */
const finished = (animation?: Animation) =>
  animation ? animation.finished.then(() => undefined, () => undefined) : Promise.resolve();

/** The words arrive one by one, like ink, then a few quick strokes burst from the last one. */
function InkedText({ text }: { text: string }) {
  const words = text.split(' ');
  const stagger = Math.min(110, 1400 / words.length); // long notes don't take longer
  const start = 1950; // ms: the note is out of the jar and nearly open
  return (
    <span>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="ink" style={{ animationDelay: `${start + i * stagger}ms` }}>
            {word}
          </span>
        </Fragment>
      ))}
      <svg
        className="flourish"
        viewBox="0 0 60 60"
        aria-hidden="true"
        style={{ '--at': `${start + words.length * stagger + 180}ms` } as React.CSSProperties}
      >
        <path pathLength={1} d="M10 25C12 17 14 11 15 3" />
        <path pathLength={1} d="M19 28C26 23 33 19 41 14" />
        <path pathLength={1} d="M24 37C33 34 43 32 54 32" />
        <path pathLength={1} d="M21 46C28 48 34 51 40 56" />
      </svg>
    </span>
  );
}

export default function MemoryJar() {
  const orderRef = useRef<number[]>(shuffledOrder(TOTAL));
  const [pos, setPos] = useState(0);
  // Bumped on every pull; 0 until the first one of this visit.
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const jarRef = useRef<HTMLImageElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);

  // restore progress so she can pick up where she left off, without repeats
  useEffect(() => {
    try {
      const storedOrder = localStorage.getItem(STORAGE_KEY);
      const storedPos = localStorage.getItem(STORAGE_POS);
      if (storedOrder) {
        const parsed = JSON.parse(storedOrder);
        if (Array.isArray(parsed) && parsed.length === TOTAL) {
          orderRef.current = parsed;
        }
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(orderRef.current));
      }
      if (storedPos) {
        const n = parseInt(storedPos, 10);
        if (!Number.isNaN(n) && n >= 0) {
          setPos(n);
        }
      }
    } catch {
      // localStorage unavailable, just run in memory for this visit
    }
  }, []);

  const currentIndex = orderRef.current[pos % TOTAL];
  const currentText = THINGS_I_NOTICED[currentIndex];

  const handlePull = async () => {
    if (busy) return;
    setBusy(true);

    // Fold the note she was reading and let it go before reaching for the next.
    if (pull > 0 && !prefersReducedMotion()) {
      await finished(
        flapRef.current?.animate(
          [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }],
          { duration: 300, easing: EASE_IN_OUT, fill: 'forwards' }
        )
      );
      await finished(
        noteRef.current?.animate(
          [
            { transform: 'none', opacity: 1 },
            { transform: 'translateY(18px)', opacity: 0 },
          ],
          { duration: 180, easing: 'ease-out', fill: 'forwards' }
        )
      );
    }

    const next = pos + 1;
    try {
      localStorage.setItem(STORAGE_POS, String(next));
    } catch {
      // ignore
    }
    setPos(next);
    setPull((n) => n + 1);
  };

  // The new note is in the page: bring it out of the jar, then unfold it.
  // Layout effect, so it never flashes open in its final place first.
  useLayoutEffect(() => {
    const jar = jarRef.current;
    const stage = stageRef.current;
    const note = noteRef.current;
    const flap = flapRef.current;
    if (pull === 0 || !jar || !stage || !note || !flap) return;

    const reduced = prefersReducedMotion();
    stage.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });

    if (reduced) {
      setBusy(false);
      return;
    }

    // Measured from the middle of the folded note, which is its top half.
    const jarBox = jar.getBoundingClientRect();
    const noteBox = note.getBoundingClientRect();
    const small = (jarBox.width * 0.19) / noteBox.width;
    const dx = jarBox.left + jarBox.width / 2 - (noteBox.left + noteBox.width / 2);
    const from = (jarFraction: number) =>
      jarBox.top + jarBox.height * jarFraction - (noteBox.top + noteBox.height / 4);
    const at = (x: number, y: number, scale: number, turn: number) =>
      `translate(${x}px, ${y}px) scale(${scale}) rotate(${turn}deg)`;

    const flight = note.animate(
      [
        { transform: at(dx, from(0.58), small, -16), opacity: 0, easing: 'ease-out' },
        { transform: at(dx, from(0.5), small, -12), opacity: 1, offset: 0.1, easing: EASE_IN_OUT },
        { transform: at(dx, from(0.01), small * 1.1, 7), offset: 0.52, easing: EASE_IN_OUT },
        { transform: at(0, 0, 1, 0), opacity: 1 },
      ],
      { duration: 1500, fill: 'backwards' }
    );
    const unfold = flap.animate(
      [{ transform: 'rotateX(180deg)' }, { transform: 'rotateX(0deg)' }],
      { duration: 750, delay: 1540, easing: EASE_OUT, fill: 'backwards' }
    );
    // The jar gives a little as the note leaves it.
    jar.animate(
      [
        { transform: 'none' },
        { transform: 'rotate(-1.4deg)', offset: 0.3 },
        { transform: 'rotate(0.9deg)', offset: 0.65 },
        { transform: 'none' },
      ],
      { duration: 620, delay: 120, easing: 'ease-in-out' }
    );

    let cancelled = false;
    finished(unfold).then(() => {
      if (!cancelled) setBusy(false);
    });
    return () => {
      cancelled = true;
      flight.cancel();
      unfold.cancel();
    };
  }, [pull]);

  return (
    <section className="memjar">
      <img ref={jarRef} className="jar" src="/night/jar.webp" alt="" width={760} height={940} />

      <div className="memjar-text">
        <p className="lede">in person</p>
        <h1>Things I Noticed About You</h1>
        <p className="lede">every glance, every little thing, kept in one place for you.</p>
        <button
          type="button"
          className="btn"
          onClick={handlePull}
          aria-disabled={busy}
        >
          {pos === 0 ? 'pull out a memory' : 'pull out another memory'}
        </button>
        <div className="memjar-note-stage" ref={stageRef} aria-live="polite">
          {pull > 0 && (
            <div className="memjar-note" key={pull} ref={noteRef}>
              <p className="note-half">
                <InkedText text={currentText} />
              </p>
              {/* the lower half: hinged on the crease, blank on its back */}
              <div className="note-flap" ref={flapRef} aria-hidden="true">
                <p className="note-half">
                <InkedText text={currentText} />
              </p>
                <div className="note-back" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
