import { SCATTERED_NOTES } from '../lib/data/scatteredNotes';

export default function ScatteredNotes() {
  return (
    <section className="small-things">
      <header>
        <h3>the small things</h3>
        <p className="lede">details i carry without meaning to</p>
      </header>
      <ul>
        {SCATTERED_NOTES.map((note) => (
          <li key={note.text}>{note.text}</li>
        ))}
      </ul>
    </section>
  );
}
