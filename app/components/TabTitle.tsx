'use client';

import { useEffect } from 'react';

/** Swaps the tab title while the page is in the background. */
export default function TabTitle() {
  useEffect(() => {
    let title = document.title;
    const onVisibility = () => {
      if (document.hidden) {
        title = document.title;
        document.title = 'Come back...';
      } else {
        document.title = title;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return null;
}
