'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isChristmasSeason } from '../lib/christmas';
import {
  GIFT_COUPONS,
  GIFT_FINALE,
  GIFT_LETTER,
  GIFT_OPENS_AT,
  GIFT_TULIPS,
  GIFT_VOICE_NOTE,
} from '../lib/data/gift';
import GiftBox, { type GiftLook } from './GiftBox';
import Tulips from './Tulips';

const STAND_IN = ['This is where your letter goes.', 'The voice note plays underneath it.'];

const clock = (secs: number) =>
  Number.isFinite(secs)
    ? `${Math.floor(secs / 60)}:${String(Math.floor(secs % 60)).padStart(2, '0')}`
    : '0:00';

function VoiceNote({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [failed, setFailed] = useState(false);

  // The file can finish loading its details before React is listening.
  useEffect(() => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) setLength(audio.duration);
    if (audio?.error) setFailed(true);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setFailed(!!audio.error));
    else audio.pause();
  };

  return (
    <div className="gift-voice">
      <button type="button" className="gift-play" onClick={toggle}>
        <span className="sr-only">{playing ? 'pause' : 'play'} the voice note</span>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 4.5v15l12-7.5z'} />
        </svg>
      </button>
      <input
        type="range"
        aria-label="position in the voice note"
        aria-valuetext={`${clock(time)} of ${clock(length)}`}
        min={0}
        max={length || 1}
        step={0.1}
        value={time}
        style={{ '--done': `${length ? (time / length) * 100 : 0}%` } as React.CSSProperties}
        onChange={(e) => {
          const to = Number(e.target.value);
          if (audioRef.current) audioRef.current.currentTime = to;
          setTime(to);
        }}
      />
      <p>{failed ? 'the recording could not be loaded' : `${clock(time)} / ${clock(length)}`}</p>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        data-voice-note
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onDurationChange={(e) => setLength(e.currentTarget.duration)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

const getPreview = () => new URLSearchParams(location.search).get('preview') ?? '';

const isLocked = () => {
  const preview = getPreview();
  if (preview === 'gift') return false;
  return preview === 'gift-locked' || Date.now() < GIFT_OPENS_AT;
};

function timeLeft() {
  const secs = Math.max(0, Math.ceil((GIFT_OPENS_AT - Date.now()) / 1000));
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  return `${h > 0 ? `${h}h ` : ''}${m}m ${secs % 60}s`;
}

/** Shown for a few seconds after a locked box is tapped. */
function NotYet({ onDone }: { onDone: () => void }) {
  const [left, setLeft] = useState(timeLeft);

  useEffect(() => {
    const tick = setInterval(() => setLeft(timeLeft()), 1000);
    const done = setTimeout(onDone, 6000);
    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div className="paper gift-wait">
      <p role="status">not before midnight.</p>
      <p>{left} to go</p>
    </div>
  );
}

const STORAGE_KEY = 'gifts_opened';
const MAIN = 'letter';
const MAIN_LOOK: GiftLook = { paper: 'berry', pattern: 'stripes', tall: 64 };

// One look for each of the smaller boxes; their places are in globals.css.
const LOOKS: GiftLook[] = [
  { paper: 'pine', pattern: 'dots', tall: 98 },
  { paper: 'cream', pattern: 'stripes', tall: 42 },
  { paper: 'blue', pattern: 'plain', tall: 78 },
  { paper: 'pine', pattern: 'stripes', tall: 56 },
  { paper: 'berry', pattern: 'dots', tall: 92 },
  { paper: 'blue', pattern: 'dots', tall: 108 },
];
const TULIPS_LOOK: GiftLook = { paper: 'cream', pattern: 'dots', tall: 100 };

const GIFTS = [
  { id: MAIN, look: MAIN_LOOK, name: 'the big gift' },
  ...[
    ...GIFT_COUPONS.slice(0, LOOKS.length).map((c, i) => ({ id: c.title, look: LOOKS[i] })),
    { id: GIFT_TULIPS.title, look: TULIPS_LOOK },
  ].map((gift, i) => ({ ...gift, name: `small gift ${i + 1}` })),
];

/** What the presents and the line beside them both need to know. */
export function useGifts() {
  const [letter, setLetter] = useState<string[] | null>(null); // null: no presents
  const [opened, setOpened] = useState<string[]>([]);

  useEffect(() => {
    if (!isChristmasSeason()) return;
    if (GIFT_LETTER.length || GIFT_VOICE_NOTE) setLetter(GIFT_LETTER);
    else if (getPreview().startsWith('gift')) setLetter(STAND_IN);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) setOpened(saved);
    } catch {
      // nothing saved, or storage unavailable: every ribbon starts gold
    }
  }, []);

  const left = GIFTS.filter((g) => !opened.includes(g.id)).length;
  return { letter, opened, setOpened, left };
}
type Gifts = ReturnType<typeof useGifts>;

/** The line in the hero: how long until midnight, then how many are left. */
export function GiftLine({ left }: Pick<Gifts, 'left'>) {
  const [wait, setWait] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setWait(isLocked() ? timeLeft() : null);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (wait) {
    return (
      <p className="hero-gift">
        something under the tree opens in <span>{wait}.</span>
      </p>
    );
  }
  if (left === 0) {
    return (
      <p className="hero-gift hero-finale" role="status">
        {GIFT_FINALE}
      </p>
    );
  }
  return (
    <p className="hero-gift">
      {left === GIFTS.length
        ? 'everything under the tree is yours now.'
        : `${left} more under the tree.`}
    </p>
  );
}

/** The presents under the tree in December. Opening one fills the screen. */
export default function Gift({ letter, opened, setOpened }: Gifts) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  // The locked box she tapped; `n` restarts its wiggle and the message.
  const [refused, setRefused] = useState<{ id: string; n: number } | null>(null);
  const clearRefused = useCallback(() => setRefused(null), []);

  // Before the first paint, so the paper starts exactly at the mouth of the box
  // whatever its length and the size of the screen.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!openId || !dialog) return;
    dialog.showModal();
    // The browser focuses the close button, which scrolls a long letter to its end.
    dialog.focus({ preventScroll: true });
    dialog.scrollTop = 0;
    const stage = dialog.querySelector<HTMLElement>('.gift-stage');
    const body = dialog.querySelector<HTMLElement>('.gift-body');
    const rise = dialog.querySelector<HTMLElement>('.gift-rise');
    if (stage && body && rise) {
      const mouth = stage.offsetTop + stage.offsetHeight - body.offsetHeight;
      const middle = rise.offsetTop + rise.offsetHeight / 2;
      rise.style.setProperty('--from', `${mouth - middle}px`);
    }
    const root = document.documentElement;
    root.style.overflow = 'hidden'; // the page behind stays where it is
    // The snow stops at once; the rest is hidden as soon as it is covered.
    window.dispatchEvent(new CustomEvent('site:quiet', { detail: true }));
    const covered = setTimeout(() => (root.dataset.quiet = ''), 320);
    return () => {
      clearTimeout(covered);
      delete root.dataset.quiet;
      root.style.overflow = '';
      window.dispatchEvent(new CustomEvent('site:quiet', { detail: false }));
    };
  }, [openId]);

  if (!letter) return null;

  const current = GIFTS.find((g) => g.id === openId);
  const coupon = GIFT_COUPONS.find((c) => c.title === openId);

  const open = (id: string) => {
    if (isLocked()) {
      setRefused((was) => ({ id, n: (was?.n ?? 0) + 1 }));
      return;
    }
    setRefused(null);
    setOpenId(id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...new Set([...opened, id])]));
    } catch {
      // still opens for this visit
    }
  };

  // The ribbon changes now rather than on opening, when she can see it happen.
  const handleClose = () => {
    if (openId) setOpened((ids) => [...new Set([...ids, openId])]);
    setOpenId(null);
  };

  return (
    <>
      <div className="gifts">
        {GIFTS.map(({ id, look, name }, i) => {
          const isOpened = opened.includes(id);
          return (
            <button
              key={id}
              type="button"
              className={`gift gift-${i}`}
              onClick={() => open(id)}
              aria-label={isOpened ? `${name}, already opened. open it again` : `open ${name}`}
            >
              <div
                key={refused?.id === id ? refused.n : 0}
                className={refused?.id === id ? 'gift-refuse' : undefined}
              >
                <GiftBox look={look} opened={isOpened} />
              </div>
            </button>
          );
        })}
      </div>
      {refused && <NotYet key={refused.n} onDone={clearRefused} />}
      {current && (
        <dialog
          ref={dialogRef}
          className="gift-open"
          tabIndex={-1}
          aria-label={current.name}
          onClose={handleClose}
        >
          <div
            className="gift-stage"
            style={{ '--tall': current.look.tall } as React.CSSProperties}
            aria-hidden="true"
          >
            <div className="gift-light" />
            <GiftBox look={current.look} opened={opened.includes(current.id)} />
          </div>
          <div className="gift-inside">
            <div className="gift-rise">
              {openId === GIFT_TULIPS.title ? (
                <div className="paper gift-letter gift-coupon gift-tulips">
                  <Tulips />
                  <h2>{GIFT_TULIPS.title}</h2>
                  <p>{GIFT_TULIPS.note}</p>
                </div>
              ) : coupon ? (
                <div className="paper gift-letter gift-coupon">
                  <h2>{coupon.title}</h2>
                  <p>{coupon.note}</p>
                </div>
              ) : (
                <div className="paper gift-letter">
                  {letter.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                  {GIFT_VOICE_NOTE && <VoiceNote src={GIFT_VOICE_NOTE} />}
                </div>
              )}
            </div>
            <button type="button" className="btn" onClick={() => dialogRef.current?.close()}>
              close
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
