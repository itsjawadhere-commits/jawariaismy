'use client';

import { useEffect, useRef, useState } from 'react';

function formatTime(secs: number): string {
  if (isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function AudioPlayer() {
  const audioRef   = useRef<HTMLAudioElement>(null);
  const [btnLabel, setBtnLabel]   = useState('play');
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [fillPct, setFillPct]     = useState(0);
  const [timeStr, setTimeStr]     = useState('0:00 / 0:00');

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      setFillPct(pct);
      setTimeStr(`${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`);
    };

    const onLoadedMetadata = () => {
      setTimeStr(`0:00 / ${formatTime(audio.duration)}`);
    };

    const onEnded = () => {
      setBtnLabel('play');
      setFillPct(0);
      audio.currentTime = 0;
      setTimeStr(`0:00 / ${formatTime(audio.duration)}`);
    };

    // Without this a missing recording leaves the button stuck on "buffering...".
    const onError = () => {
      setBtnLabel('play');
      setBtnDisabled(false);
      setTimeStr('the recording could not be loaded');
    };

    audio.addEventListener('error', onError);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('error', onError);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const handlePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      if (audio.error) {
        setTimeStr('the recording could not be loaded');
        return;
      }
      setBtnLabel('buffering...');
      setBtnDisabled(true);

      const play = () => {
        audio.play();
        setBtnLabel('pause');
        setBtnDisabled(false);
        audio.removeEventListener('canplaythrough', play);
      };

      if (audio.readyState >= 3) {
        audio.play();
        setBtnLabel('pause');
        setBtnDisabled(false);
      } else {
        audio.addEventListener('canplaythrough', play);
      }
    } else {
      audio.pause();
      setBtnLabel('play');
    }
  };

  return (
    <section className="voice">
      <div>
        <h3>use headphones (its a rant)</h3>
        <p className="lede">Some things are better heard than read.</p>
      </div>
      <div className="voice-player">
        <button type="button" className="btn" onClick={handlePlayPause} disabled={btnDisabled}>
          {btnLabel}
        </button>
        <div className="audio-track">
          <div className="audio-fill" style={{ width: `${fillPct}%` }} />
        </div>
        <p id="audio-time">{timeStr}</p>
        {/* Place your audio file at public/Audio Note.mp4 */}
        <audio id="voice-note" ref={audioRef} src="/Audio%20Note.mp4" />
      </div>
    </section>
  );
}
