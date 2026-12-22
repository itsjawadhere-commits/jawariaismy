'use client';

import { Fragment, useState } from 'react';

export interface EnvelopeItem {
  id: string;
  type: 'letter' | 'poem' | 'couplet';
  title: string;
  date?: string;
  content: string;
  language?: 'en' | 'ur';
}

/**
 * Sealed: a grid of envelopes. Opened: on wide screens the envelopes become a
 * side list with the letter beside them; on phones the letter unfolds in place.
 */
export default function EnvelopeList({ items }: { items: EnvelopeItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className={`envelopes${openId ? ' reading' : ''}`}>
      {items.map((item) => {
        const open = item.id === openId;
        return (
          <Fragment key={item.id}>
            <button
              type="button"
              className={`envelope${open ? ' open' : ''}`}
              onClick={() => setOpenId(open ? null : item.id)}
              aria-expanded={open}
              aria-controls={`sheet-${item.id}`}
            >
              <span className="envelope-paper" aria-hidden="true">
                <span className="envelope-seal">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path
                      d="M12 20C4.5 14.6 3 11 3 8.4A4.4 4.4 0 0 1 12 6.700a4.400 4.400 0 0 1 9 1.700C21 11 19.500 14.600 12 20Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </span>
              <span className="envelope-title">{item.title}</span>
              <span className="envelope-hint">{open ? 'tap to close' : 'tap to open'}</span>
            </button>
            {open && (
              <article className="paper sheet" id={`sheet-${item.id}`}>
                <h2>{item.title}</h2>
                {item.language === 'ur' ? (
                  <p className="urdu">{item.content}</p>
                ) : (
                  <p
                    className={item.type === 'letter' ? 'sheet-letter' : 'sheet-poem'}
                    dangerouslySetInnerHTML={{ __html: item.content }}
                  />
                )}
              </article>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
