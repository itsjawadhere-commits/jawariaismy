import MoonPhase from './MoonPhase';

interface TimelineEntry {
  label: string;
  text: string;
  /** Draws the moon at this frame above the entry; see MoonPhase. */
  moon?: number;
}

interface TimelineProps {
  heading: string;
  className?: string;
  entries: TimelineEntry[];
}

export default function Timeline({ heading, className = '', entries }: TimelineProps) {
  return (
    <section className={`steps ${className}`}>
      <h3>{heading}</h3>
      <ol>
        {entries.map((entry) => (
          <li key={entry.label}>
            {entry.moon !== undefined && <MoonPhase frame={entry.moon} />}
            <span className="step-label">{entry.label}</span>
            <p>{entry.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
