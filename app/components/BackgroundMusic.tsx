'use client';

import { useEffect, useRef, useState } from 'react';
import { isChristmasSeason } from '../lib/christmas';

// December: "Silent Night" (F. X. Gruber, 1818, public domain) as a music box,
// made for this site. The rest of the year: place your own track at
// public/music/background-music.mp3.
const CHRISTMAS_TRACK = '/music/silent-night.mp3';
const EVERYDAY_TRACK = '/music/background-music.mp3';

const MUSIC_VOLUME = 0.5; // normal background level
const DUCK_VOLUME = 0.15; // lowered while the home page voice note plays
const FADE_MS = 500;

// The voice-note <audio> on the home page (see AudioPlayer.tsx) has this id.
const VOICE_NOTE_ID = 'voice-note';

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);
  const duckedRef = useRef(false);
  const fadeFrameRef = useRef<number | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Reflect the muted preference onto the element whenever it changes.
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.muted = isMuted;
  }, [isMuted]);

  const fadeTo = (target: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeFrameRef.current !== null) cancelAnimationFrame(fadeFrameRef.current);

    const start = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min((now - startTime) / FADE_MS, 1);
      audio.volume = start + (target - start) * t;
      if (t < 1) {
        fadeFrameRef.current = requestAnimationFrame(step);
      } else {
        fadeFrameRef.current = null;
      }
    };
    fadeFrameRef.current = requestAnimationFrame(step);
  };

  // Start playback on the first tap, click or key press. Browsers don't count
  // scrolling or the start of a touch, so keep listening until it really plays.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.src = isChristmasSeason() ? CHRISTMAS_TRACK : EVERYDAY_TRACK;
    audio.volume = MUSIC_VOLUME;
    audio.loop = true;

    const events: (keyof WindowEventMap)[] = ['click', 'touchend', 'keydown'];
    const stopListening = () =>
      events.forEach((evt) => window.removeEventListener(evt, tryStart));

    const tryStart = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      if (duckedRef.current) audio.volume = DUCK_VOLUME;
      audio.play().then(
        () => {
          setHasStarted(true);
          stopListening();
        },
        () => {
          startedRef.current = false; // not allowed yet, or no track to play
        }
      );
    };

    events.forEach((evt) => window.addEventListener(evt, tryStart, { passive: true }));
    return stopListening;
  }, []);

  // Duck the music whenever the home page voice note is playing, and restore
  // it when that note pauses/ends. Uses capture-phase listeners on the
  // document so it works no matter when the voice-note element mounts
  // (it only exists on the home page, not on every route).
  useEffect(() => {
    const isVoiceNote = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.id === VOICE_NOTE_ID;

    const duck = (e: Event) => {
      if (!isVoiceNote(e.target)) return;
      duckedRef.current = true;
      fadeTo(DUCK_VOLUME);
    };

    const restore = (e: Event) => {
      if (!isVoiceNote(e.target)) return;
      duckedRef.current = false;
      fadeTo(MUSIC_VOLUME);
    };

    document.addEventListener('play', duck, true);
    document.addEventListener('pause', restore, true);
    document.addEventListener('ended', restore, true);

    return () => {
      document.removeEventListener('play', duck, true);
      document.removeEventListener('pause', restore, true);
      document.removeEventListener('ended', restore, true);
    };
  }, []);

  const wasPlayingBeforeHiddenRef = useRef(false);

  // Pause whenever the page isn't the one being looked at — covers both
  // switching tabs on desktop and the app being minimized/backgrounded or
  // the screen being locked on mobile, since all of those fire the same
  // visibilitychange event with document.hidden === true. Resume only if
  // it was actually playing (not muted-and-stopped, not still waiting on
  // the first-interaction gate) when it got hidden.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        wasPlayingBeforeHiddenRef.current = !audio.paused;
        audio.pause();
      } else if (wasPlayingBeforeHiddenRef.current) {
        audio.play().catch(() => {
          // If the browser still blocks it, just leave it paused — the
          // mute/unmute button or the next interaction will pick it back up.
        });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const toggleMute = () => setIsMuted((m) => !m);

  return (
    <>
      <audio ref={audioRef} preload="metadata" />
      <button
        type="button"
        className={`music-toggle${hasStarted ? ' visible' : ''}${isMuted ? ' is-muted' : ''}`}
        onClick={toggleMute}
        aria-label={isMuted ? 'unmute background music' : 'mute background music'}
        aria-pressed={isMuted}
      >
        {isMuted ? (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
            <path
              d="M16 9l5 6M21 9l-5 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
            <path
              d="M15.5 8.5a4.5 4.5 0 0 1 0 7M18 6a8 8 0 0 1 0 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
    </>
  );
}
