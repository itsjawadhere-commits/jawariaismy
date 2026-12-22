'use client';

import { useState } from 'react';
import { MOOD_RESPONSES, type MoodKey } from '../lib/data/moodResponses';

const MOODS: { key: MoodKey; emoji: string; label: string }[] = [
  { key: 'happy',   emoji: '🍀',  label: 'happy'      },
  { key: 'sad',     emoji: '🌧',  label: 'sad'        },
  { key: 'tired',   emoji: '🕊',  label: 'tired'      },
  { key: 'anxious', emoji: '🍃',  label: 'anxious'    },
  { key: 'loved',   emoji: '🧸',  label: 'loved'      },
  { key: 'numb',    emoji: '🌫',  label: 'numb'       },
  { key: 'silly',   emoji: '🍭',  label: 'silly'      },
  { key: 'missing', emoji: '💌',  label: 'missing you' },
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
    <section className="tile full mood-tile">
      <div>
        <h3>how are you feeling</h3>
        <p className="lede">right now, honestly</p>
        <div className="mood-grid">
          {MOODS.map(({ key, emoji, label }) => (
            <button
              key={key}
              type="button"
              className="mood-btn"
              aria-pressed={active === key}
              onClick={() => handleMood(key)}
            >
              <span aria-hidden="true">{emoji}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
      <p id="mood-response" className={visible ? 'show' : ''} aria-live="polite">
        {response}
      </p>
    </section>
  );
}
