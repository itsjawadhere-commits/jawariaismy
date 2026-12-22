interface ChapterProps {
  numeral: string;
  title: string;
  epigraph: string;
  /** Colour field for the whole chapter; see "BANDS" in globals.css. */
  tone: 'ground' | 'panel' | 'berry' | 'gold';
  children: React.ReactNode;
}

/** A full-width colour band: the title stays in view on the left while the tiles scroll past. */
export default function Chapter({ numeral, title, epigraph, tone, children }: ChapterProps) {
  return (
    <section className={`band ${tone}`}>
      <div className="chapter">
        <header className="chapter-head">
          <span className="chapter-numeral">{numeral}</span>
          <h2>{title}</h2>
          <p>{epigraph}</p>
          <span className="bauble" aria-hidden="true" />
        </header>
        <div className="tiles">{children}</div>
      </div>
    </section>
  );
}
