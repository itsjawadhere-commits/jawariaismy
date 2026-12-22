'use client';

import { useEffect, useRef } from 'react';

/** A frosted window pane: pale ice, with feathers of frost growing in from the edges. */
function drawFrost(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const pane = ctx.createLinearGradient(0, 0, w * 0.4, h);
  pane.addColorStop(0, '#dbe6f0');
  pane.addColorStop(0.55, '#a9bfd6');
  pane.addColorStop(1, '#c6d6e6');
  ctx.fillStyle = pane;
  ctx.fillRect(0, 0, w, h);

  const rand = (min: number, max: number) => min + Math.random() * (max - min);

  const feather = (x: number, y: number, angle: number, length: number, depth: number) => {
    const steps = Math.max(4, Math.round(length / 9));
    let dir = angle;
    for (let i = 0; i < steps; i++) {
      const nx = x + Math.cos(dir) * (length / steps);
      const ny = y + Math.sin(dir) * (length / steps);
      ctx.lineWidth = (depth === 0 ? 1.7 : 0.9) * (1 - i / steps) + 0.35;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      if (depth < 2) {
        const side = length * (depth === 0 ? 0.34 : 0.3) * (1 - i / steps);
        feather(nx, ny, dir + 0.85, side, depth + 1);
        feather(nx, ny, dir - 0.85, side, depth + 1);
      }
      x = nx;
      y = ny;
      dir += rand(-0.09, 0.09);
    }
  };

  ctx.lineCap = 'round';
  const count = Math.round((w + h) / 42);
  for (let i = 0; i < count; i++) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${rand(0.25, 0.6)})`;
    const fromSide = Math.random() < 0.4;
    const left = Math.random() < 0.5;
    const top = Math.random() < 0.4;
    const x = fromSide ? (left ? 0 : w) : rand(0, w);
    const y = fromSide ? rand(0, h) : top ? 0 : h;
    const inward = Math.atan2(h / 2 - y, w / 2 - x) + rand(-0.7, 0.7);
    feather(x, y, inward, rand(h * 0.25, h * 0.62), 0);
  }
}

export default function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const wrap = canvas.parentElement!;
    canvas.width = wrap.offsetWidth;
    canvas.height = wrap.offsetHeight;

    const ctx = canvas.getContext('2d')!;

    drawFrost(ctx, canvas.width, canvas.height);

    ctx.fillStyle = '#14233a';
    ctx.font = `500 ${canvas.width < 500 ? 22 : 28}px ${getComputedStyle(canvas).fontFamily}`;
    ctx.textAlign = 'center';
    ctx.fillText('scratch here', canvas.width / 2, canvas.height / 2 - 8);
    ctx.fillText('something is waiting', canvas.width / 2, canvas.height / 2 + 30);

    ctx.globalCompositeOperation = 'destination-out';

    let scratching = false;

    const scratch = (x: number, y: number) => {
      ctx.beginPath();
      ctx.arc(x, y, 38, 0, Math.PI * 2);
      ctx.fill();
    };

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const src = (e as TouchEvent).touches
        ? (e as TouchEvent).touches[0]
        : (e as MouseEvent);
      return {
        x: (src.clientX - rect.left) * (canvas.width / rect.width),
        y: (src.clientY - rect.top) * (canvas.height / rect.height),
      };
    };

    const onMouseDown = (e: MouseEvent) => {
      scratching = true;
      const p = getPos(e);
      scratch(p.x, p.y);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (!scratching) return;
      const p = getPos(e);
      scratch(p.x, p.y);
    };
    const onMouseUp = () => { scratching = false; };
    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      scratching = true;
      const p = getPos(e);
      scratch(p.x, p.y);
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (!scratching) return;
      const p = getPos(e);
      scratch(p.x, p.y);
    };
    const onTouchEnd = () => { scratching = false; };

    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);

    return () => {
      canvas.removeEventListener('mousedown', onMouseDown);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseup', onMouseUp);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  return (
    <div className="scratch-wrap">
      <div className="scratch-reveal">
        <p>every good thing I imagine for my future has your face in it.</p>
      </div>
      <canvas id="scratch-canvas" ref={canvasRef} />
    </div>
  );
}
