// The Christmas gift under the tree. The box only appears once there is a
// letter or a voice note here; ?preview=gift shows it with stand-in text.
export const GIFT_LETTER: string[] = [];
export const GIFT_VOICE_NOTE: string | null = null; // e.g. '/gift/voice-note.mp3'

// Shown under the letter as small wrapped cards. Add, remove or reword freely;
// keep each title different, since that is how an opened card is remembered.
export const GIFT_COUPONS: { title: string; note: string }[] = [
  { title: 'one long call', note: 'whenever you want' },
  { title: 'one dinner', note: 'on me' },
  { title: 'one treat', note: 'on me, you pick' },
  { title: 'one movie night', note: 'you choose the movie' },
  { title: 'one argument', note: 'you win, no questions asked' },
  { title: 'one wish', note: 'ask me for anything' },
];
