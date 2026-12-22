import { SCATTERED_NOTES } from '../lib/data/scatteredNotes';

export default function ScatteredNotes() {
  return (
    <section className="full">
      <h3>the small things</h3>
      <p className="lede">details i carry without meaning to</p>
      <ul className="notes">
        {SCATTERED_NOTES.map((note) => (
          <li key={note.text}>{note.text}</li>
        ))}
      </ul>
    </section>
  );
}
