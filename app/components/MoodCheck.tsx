'use client';

import { useState } from 'react';
import { MOOD_RESPONSES, type MoodKey } from '../lib/data/moodResponses';

const MOODS: { key: MoodKey; label: string }[] = [
  { key: 'happy', label: 'happy' },
  { key: 'sad', label: 'sad' },
  { key: 'tired', label: 'tired' },
  { key: 'anxious', label: 'anxious' },
  { key: 'loved', label: 'loved' },
  { key: 'numb', label: 'numb' },
  { key: 'silly', label: 'silly' },
  { key: 'missing', label: 'missing you' },
];

export default function MoodCheck() {
  const [active, setActive] = useState<MoodKey | null>(null);
  const [response, setResponse] = useState('');
  const [visible, setVisible] = useState(false);

  const handleMood = (key: MoodKey) => {
    setActive(key);
    setVisible(false);
    setTimeout(() => {
      setResponse(MOOD_RESPONSES[key]);
      setVisible(true);
    }, 300);
  };

  return (
    <section className="mood">
      <div className="mood-ask">
        <h3>how are you feeling</h3>
        <p className="lede">right now, honestly</p>
      </div>
      <div>
        <div className={`mood-grid${active ? ' answered' : ''}`}>
          {MOODS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className="mood-btn"
              aria-pressed={active === key}
              onClick={() => handleMood(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <p id="mood-response" className={visible ? 'show' : ''} aria-live="polite">
          {response}
        </p>
      </div>
    </section>
  );
}
