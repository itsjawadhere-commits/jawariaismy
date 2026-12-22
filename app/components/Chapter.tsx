interface ChapterProps {
  title: string;
  epigraph: string;
  /** Hook for the chapter's own layout; see "CHAPTERS" in globals.css. */
  className?: string;
  children: React.ReactNode;
}

export default function Chapter({ title, epigraph, className = '', children }: ChapterProps) {
  return (
    <section className={`chapter ${className}`}>
      <header className="chapter-head">
        <h2>{title}</h2>
        <p>{epigraph}</p>
      </header>
      {children}
    </section>
  );
}
