'use client';

import { useEffect, useState } from 'react';
import { isAnniversaryReached } from '../lib/anniversary';
import { ANNIVERSARY_HEADING, ANNIVERSARY_LETTER } from '../lib/data/anniversaryLetter';

export default function AnniversaryLetter() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(isAnniversaryReached());
    check();
    const id = setInterval(check, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!show) return null;

  return (
    <section id="anniversary-letter" className="letter-section">
      <div className="paper letter">
        <h2>{ANNIVERSARY_HEADING}</h2>
        <div className="letter-body">
          {ANNIVERSARY_LETTER.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
