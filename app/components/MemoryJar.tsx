'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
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

type Stage = 'idle' | 'lifting' | 'unfolding' | 'open';

export default function MemoryJar() {
  const orderRef = useRef<number[]>(shuffledOrder(TOTAL));
  const [pos, setPos] = useState(0);
  const [stage, setStage] = useState<Stage>('idle');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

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

    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const currentIndex = orderRef.current[pos % TOTAL];
  const currentText = THINGS_I_NOTICED[currentIndex];

  const handlePull = () => {
    if (stage === 'lifting' || stage === 'unfolding') return;

    timers.current.forEach(clearTimeout);
    timers.current = [];

    if (stage === 'open') {
      // fold the current note away first, then reveal the next one
      setStage('idle');
      timers.current.push(
        setTimeout(() => {
          advanceAndReveal();
        }, 260)
      );
      return;
    }

    advanceAndReveal();
  };

  const advanceAndReveal = () => {
    setPos((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(STORAGE_POS, String(next));
      } catch {
        // ignore
      }
      return next;
    });

    setStage('lifting');
    timers.current.push(
      setTimeout(() => setStage('unfolding'), 420)
    );
    timers.current.push(
      setTimeout(() => setStage('open'), 1050)
    );
  };

  const isFirstPull = stage === 'idle' && pos === 0;

  return (
    <section className="memjar">
      <img className="jar" src="/night/jar.webp" alt="" width={760} height={940} />

      <div className="memjar-text">
        <p className="lede">in person</p>
        <h1>Things I Noticed About You</h1>
        <p className="lede">every glance, every little thing, kept in one place for you.</p>
        <button
          type="button"
          className="btn"
          onClick={handlePull}
          disabled={stage === 'lifting' || stage === 'unfolding'}
        >
          {isFirstPull ? 'pull out a memory' : 'pull out another memory'}
        </button>
        <div className="memjar-note-stage" aria-live="polite">
          {pos > 0 && (
            <div className={`paper memjar-note memjar-note-${stage}`}>
              <p>{currentText}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
