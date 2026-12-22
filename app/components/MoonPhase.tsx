/** Frames in public/night/moon-phases.webp: 0 is new, the last is the moon of October 6, 2025. */
export const MOON_FRAMES = 24;

interface MoonPhaseProps {
  frame: number;
  className?: string;
}

export default function MoonPhase({ frame, className = '' }: MoonPhaseProps) {
  return (
    <span
      className={`moon-phase ${className}`}
      style={{ backgroundPositionX: `${(frame / (MOON_FRAMES - 1)) * 100}%` }}
      aria-hidden="true"
    />
  );
}
