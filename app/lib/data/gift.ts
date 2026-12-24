// The presents under the tree. The big box holds the letter and voice note.
// None of them appear until one of those is here; ?preview=gift shows them all
// early and unlocked, ?preview=gift-locked shows them still locked.
// Until this moment the boxes only wiggle and say how long is left.
// Midnight as December 25 begins in Pakistan (+05:00).
export const GIFT_OPENS_AT = Date.parse('2026-12-25T00:00:00+05:00');

export const GIFT_LETTER: string[] = [];
export const GIFT_VOICE_NOTE: string | null = null; // e.g. '/gift/voice-note.mp3'

// One smaller box each, up to six. Reword freely; keep each title different,
// since that is how the site remembers which boxes have been opened.
export const GIFT_COUPONS: { title: string; note: string }[] = [
  { title: 'one long call', note: 'whenever you want' },
  { title: 'one dinner', note: 'on me' },
  { title: 'one treat', note: 'on me, you pick' },
  { title: 'one movie night', note: 'you choose the movie' },
  { title: 'one argument', note: 'you win, no questions asked' },
  { title: 'one wish', note: 'ask me for anything' },
];
