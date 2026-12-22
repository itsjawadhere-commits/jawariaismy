interface TimelineEntry {
  label: string;
  text: string;
}

interface TimelineProps {
  heading: string;
  entries: TimelineEntry[];
}

export default function Timeline({ heading, entries }: TimelineProps) {
  return (
    <section className="steps full">
      <h3>{heading}</h3>
      <ol>
        {entries.map((entry) => (
          <li key={entry.label}>
            <span>{entry.label}</span>
            <p>{entry.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
