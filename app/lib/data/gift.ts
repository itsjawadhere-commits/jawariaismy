// The presents under the tree. The big box holds the letter and voice note.
// None of them appear until one of those is here; ?preview=gift shows them all
// early and unlocked, ?preview=gift-locked shows them still locked.
// Until this moment the boxes only wiggle and say how long is left.
// Midnight as December 25 begins in Pakistan (+05:00).
export const GIFT_OPENS_AT = Date.parse('2026-12-25T00:00:00+05:00');

export const GIFT_LETTER: string[] = [
  `jawaria,`,
  `it’s midnight, so this is officially yours now. you’ve never had a problem waiting for things that are worth it, so i really hope this one is.`,
  `i wanted to give you something you could hold. but you’re there and i’m here, so i made you a night instead. the moon up there is the one from october 6, the night you became mine.`,
  `if i was with you right now, i know exactly how it would go. your chai, because mine would never be as good. your head on my shoulder. and you looking down the second i catch you looking at me.`,
  `i miss that. i miss your dimple, the two rings on the same finger, and how you laugh before i’ve even finished the joke.`,
  `the other boxes are real, so use them. even the one where you win the argument (you were going to win anyway).`,
  `one day i don’t want to send you a box on a screen. i want to be sitting right next to you, watching you open it.`,
  `happy holidays, my love. i love you.`,
];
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

// The box of tulips.
export const GIFT_TULIPS = { title: 'your tulips', note: 'rare, like you. and these ones never fade.' };

// Appears beside the tree once every box has been opened.
export const GIFT_FINALE =
  'that’s everything under the tree. the only thing missing is you next to me.';
