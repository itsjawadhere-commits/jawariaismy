'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CONSTELLATION_MSGS } from '../lib/data/constellationMsgs';

const STAR_RATIOS = [
  { x: 0.15, y: 0.2  }, { x: 0.35, y: 0.1  }, { x: 0.6,  y: 0.18 }, { x: 0.8,  y: 0.08 },
  { x: 0.1,  y: 0.5  }, { x: 0.3,  y: 0.45 }, { x: 0.55, y: 0.38 }, { x: 0.75, y: 0.55 },
  { x: 0.2,  y: 0.75 }, { x: 0.45, y: 0.7  }, { x: 0.65, y: 0.8  }, { x: 0.88, y: 0.75 },
  { x: 0.5,  y: 0.55 }, { x: 0.92, y: 0.4  }, { x: 0.05, y: 0.88 },
];

interface Star  { x: number; y: number; connected: boolean; }
/** Indexes into the star list, so lines follow the stars when the window is resized. */
type Line = [number, number];

const DUST = Array.from({ length: 260 }, (_, i) => ({
  x: ((i * 7919 + 131) % 9973) / 9973,
  y: ((i * 6131 + 977) % 9967) / 9967,
  r: 0.4 + ((i * 37) % 10) / 14,
}));

export default function Constellation() {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const starsRef   = useRef<Star[]>([]);
  const linesRef   = useRef<Line[]>([]);
  const lastStarRef = useRef<number | null>(null);
  const [msg, setMsg] = useState('');
  const [msgVisible, setMsgVisible] = useState(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = 'rgba(214, 228, 244, 0.4)';
    DUST.forEach((d) => ctx.fillRect(d.x * width, d.y * height, d.r, d.r));

    const stars = starsRef.current;
    ctx.strokeStyle = 'rgba(255, 214, 150, 0.7)';
    ctx.lineWidth = 1.2;
    linesRef.current.forEach(([from, to]) => {
      ctx.beginPath();
      ctx.moveTo(stars[from].x, stars[from].y);
      ctx.lineTo(stars[to].x, stars[to].y);
      ctx.stroke();
    });

    stars.forEach((s, i) => {
      const size = s.connected ? 4.6 : 2.2 + (i % 3) * 0.7;
      const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, size * 7);
      glow.addColorStop(0, s.connected ? 'rgba(255, 206, 130, 0.6)' : 'rgba(190, 214, 245, 0.42)');
      glow.addColorStop(1, 'rgba(190, 214, 245, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(s.x, s.y, size * 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = s.connected ? '#ffe3b0' : '#f3f8ff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
      ctx.fill();
    });
  }, []);

  // Init canvas + stars
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const wrap = canvas;

    // On wide screens the words sit on the left, so the stars keep to the right.
    const layOut = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = wrap.clientWidth;
      const height = wrap.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      const left = width > 900 ? 0.36 : 0.02;
      starsRef.current = STAR_RATIOS.map((r, i) => ({
        x: (left + r.x * (0.98 - left)) * width,
        y: (0.06 + r.y * 0.88) * height,
        connected: starsRef.current[i]?.connected ?? false,
      }));
      draw();
    };
    layOut();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layOut, 150);
    };

    window.addEventListener('resize', onResize);
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [draw]);

  const handleStarClick = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;

    let closest = -1;
    let minD = 40;
    starsRef.current.forEach((s, i) => {
      const d = Math.hypot(s.x - mx, s.y - my);
      if (d < minD) {
        minD = d;
        closest = i;
      }
    });

    if (closest === -1) return;
    starsRef.current[closest].connected = true;
    if (lastStarRef.current !== null && lastStarRef.current !== closest) {
      linesRef.current.push([lastStarRef.current, closest]);
    }
    lastStarRef.current = closest;
    draw();

    const connectedCount = starsRef.current.filter((s) => s.connected).length;
    if (connectedCount >= 5) {
      const newMsg = CONSTELLATION_MSGS[Math.floor(Math.random() * CONSTELLATION_MSGS.length)];
      setMsg(newMsg);
      setMsgVisible(true);
    }
  }, [draw]);

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) =>
    handleStarClick(e.clientX, e.clientY);

  const handleReset = () => {
    linesRef.current = [];
    lastStarRef.current = null;
    starsRef.current.forEach((s) => { s.connected = false; });
    setMsgVisible(false);
    draw();
  };

  return (
    <section className="sky">
      <canvas id="constellation-canvas" ref={canvasRef} onClick={handleClick} />
      <div className="sky-text">
        <h3>draw our constellation</h3>
        <p className="lede">connect the stars, see what we become</p>
        <p id="constellation-msg" className={msgVisible ? 'show' : ''} aria-live="polite">
          {msg}
        </p>
        <button type="button" className="btn" onClick={handleReset}>
          reset the sky
        </button>
      </div>
    </section>
  );
}
