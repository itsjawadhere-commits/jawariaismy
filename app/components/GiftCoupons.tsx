/* eslint-disable @next/next/no-img-element */
'use client';

import { useEffect, useState } from 'react';
import { GIFT_COUPONS } from '../lib/data/gift';

const STORAGE_KEY = 'gift_coupons_opened';

/** Small wrapped cards. Each turns over once and stays open on later visits. */
export default function GiftCoupons() {
  const [opened, setOpened] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) setOpened(saved);
    } catch {
      // nothing saved, or storage unavailable: they all start wrapped
    }
  }, []);

  const open = (title: string) => {
    if (opened.includes(title)) return;
    const next = [...opened, title];
    setOpened(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // still opens for this visit
    }
  };

  return (
    <div className="gift-coupons">
      <p>there is more. tap one to open it.</p>
      <ul>
        {GIFT_COUPONS.map(({ title, note }, i) => {
          const isOpen = opened.includes(title);
          return (
            <li key={title}>
              <button
                type="button"
                className={`coupon${isOpen ? ' is-open' : ''}`}
                onClick={() => open(title)}
                aria-label={isOpen ? `${title}, ${note}` : `open gift ${i + 1}`}
              >
                <span className="coupon-turn">
                  <span className="coupon-wrap">
                    <img src="/night/gift-bow.webp" alt="" />
                  </span>
                  <span className="coupon-card">
                    <b>{title}</b>
                    <span>{note}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
