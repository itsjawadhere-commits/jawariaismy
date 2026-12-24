'use client';

import { useEffect, useRef, useState } from 'react';
import { isAnniversaryDay } from '../lib/anniversary';
import Gift, { GiftLine, useGifts } from './Gift';
import NightScene from './NightScene';

const SCRAMBLE_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';
const NAME = 'Jawaria';

function getPKTGreeting(): string {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Karachi',
    hour: 'numeric',
    hour12: false,
  };
  const pktHour = parseInt(
    new Intl.DateTimeFormat('en-US', options).format(new Date())
  );
  if (pktHour >= 5 && pktHour < 12) return 'Morning light suits you,';
  if (pktHour >= 12 && pktHour < 18) return 'The day is better with you,';
  if (pktHour >= 18 && pktHour < 22) return 'The evening is listening to you,';
  return 'The world is asleep, just for you,';
}

function getPKTDateParts(date: Date) {
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour12: false,
  };
  const parts = new Intl.DateTimeFormat('en-US', options).formatToParts(date);
  const get = (type: string) => parseInt(parts.find((p) => p.type === type)!.value, 10);
  return { year: get('year'), month: get('month'), day: get('day') };
}

// Pakistan Standard Time is a fixed UTC+5 offset year-round (no DST), so
// "March 31, 00:00 PKT" can be computed directly as a UTC timestamp: take
// midnight UTC on that date and subtract 5 hours.
function pktMidnightAsUTCms(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day, 0, 0, 0) - 5 * 60 * 60 * 1000;
}

function formatCountdown(diff: number) {
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return `${String(d).padStart(2, '0')}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

function getReturnWhisper(visitCount: number): string | null {
  if (visitCount <= 1) return null;
  const whispers = [
    'you came back. i noticed.',
    'still here. so am i.',
    'every visit, a little more yours.',
    'the sky remembers you were just here.',
    'this place waits for you better than anywhere else does.',
  ];
  return whispers[(visitCount - 2) % whispers.length];
}

/* eslint-disable @next/next/no-img-element */
export default function Hero() {
  const [greeting, setGreeting] = useState('...');
  const [displayName, setDisplayName] = useState(NAME);
  const [countdown, setCountdown] = useState('00d 00h 00m 00s');
  const [subtext, setSubtext] = useState('Until the 31st returns.');
  const [whisper, setWhisper] = useState<string | null>(null);
  const [anniv, setAnniv] = useState(false);
  const gifts = useGifts();
  const scrambleRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setGreeting(getPKTGreeting());
  }, []);

  useEffect(() => {
    try {
      const count = parseInt(localStorage.getItem('visit_count') ?? '0', 10) + 1;
      localStorage.setItem('visit_count', String(count));
      setWhisper(getReturnWhisper(count));
    } catch {
      // localStorage unavailable — skip silently
    }
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      const pkt = getPKTDateParts(new Date(now));
      if (isAnniversaryDay(new Date(now))) {
        setAnniv(true);
        setCountdown('Happy Anniversary, my love.');
        setSubtext('365 days of loving you.');
        return;
      }
      setAnniv(false);
      const isBirthday = pkt.month === 3 && pkt.day === 31;

      if (isBirthday) {
        setCountdown('Happy Birthday my love!');
        setSubtext('The 31st is here.');
        return;
      }

      let target = pktMidnightAsUTCms(pkt.year, 3, 31);
      if (now > target) target = pktMidnightAsUTCms(pkt.year + 1, 3, 31);
      setCountdown(formatCountdown(target - now));
      setSubtext('Until the 31st returns.');
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleMouseOver = () => {
    if (scrambleRef.current) clearInterval(scrambleRef.current);
    let iteration = 0;
    scrambleRef.current = setInterval(() => {
      setDisplayName(
        NAME.split('')
          .map((_, idx) => {
            if (idx < iteration) return NAME[idx];
            return SCRAMBLE_LETTERS[Math.floor(Math.random() * SCRAMBLE_LETTERS.length)];
          })
          .join('')
      );
      if (iteration >= NAME.length) {
        clearInterval(scrambleRef.current!);
        setDisplayName(NAME);
      }
      iteration += 1 / 4;
    }, 30);
  };

  return (
    <section className={`hero${gifts.letter && gifts.left === 0 ? ' all-opened' : ''}`}>
      <img
        className="hero-moon"
        src="/night/moon.webp"
        alt=""
        width={1100}
        height={1100}
        fetchPriority="high"
      />
      <NightScene />
      <Gift {...gifts} />
      <div className="hero-text">
        <p className="hero-greeting">
          {anniv ? 'today the whole sky is celebrating,' : greeting}
        </p>
        <h1 aria-label={NAME} onMouseOver={handleMouseOver}>
          {displayName}
        </h1>
        <p className="hero-count">
          <span id="countdown">{countdown}</span> <span>{subtext}</span>
        </p>
        {gifts.letter ? (
          <GiftLine left={gifts.left} />
        ) : anniv ? (
          <p className="hero-whisper">and somehow, i still want every tomorrow with you.</p>
        ) : (
          whisper && <p className="hero-whisper">{whisper}</p>
        )}
      </div>
    </section>
  );
}
