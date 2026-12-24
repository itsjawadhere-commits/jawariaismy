'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isChristmasSeason } from '../lib/christmas';
import { GIFT_COUPONS, GIFT_LETTER, GIFT_VOICE_NOTE } from '../lib/data/gift';
import GiftBox from './GiftBox';
import GiftCoupons from './GiftCoupons';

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

/** The box under the tree in December. Opening it fills the screen. */
export default function Gift() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [letter, setLetter] = useState<string[] | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isChristmasSeason()) return;
    if (GIFT_LETTER.length || GIFT_VOICE_NOTE) setLetter(GIFT_LETTER);
    else if (new URLSearchParams(location.search).get('preview') === 'gift') setLetter(STAND_IN);
  }, []);

  // Before the first paint, so the letter starts exactly at the mouth of the box
  // whatever its length and the size of the screen.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    const stage = dialog.querySelector<HTMLElement>('.gift-stage');
    const rise = dialog.querySelector<HTMLElement>('.gift-rise');
    if (stage && rise) {
      const mouth = stage.offsetTop + stage.offsetHeight * 0.45;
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
  }, [open]);

  if (!letter) return null;

  return (
    <>
      <button type="button" className="gift" onClick={() => setOpen(true)}>
        <span className="sr-only">open your gift</span>
        <GiftBox />
      </button>
      {open && (
        <dialog
          ref={dialogRef}
          className="gift-open"
          aria-label="your gift"
          onClose={() => setOpen(false)}
        >
          <div className="gift-stage" aria-hidden="true">
            <div className="gift-light" />
            <GiftBox />
          </div>
          <div className="gift-inside">
            <div className="gift-rise">
              <div className="paper gift-letter">
                {letter.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {GIFT_VOICE_NOTE && <VoiceNote src={GIFT_VOICE_NOTE} />}
              </div>
            </div>
            {GIFT_COUPONS.length > 0 && <GiftCoupons />}
            <button
              type="button"
              className="btn"
              onClick={() => dialogRef.current?.close()}
            >
              close
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
