'use client';

import { useEffect, useState } from 'react';
import { isChristmasSeason } from '../lib/christmas';

// "Last Christmas" by Wham!, through Spotify's own player: the recording is
// theirs to stream, so no audio file is kept in this project.
const TRACK_ID = '2FRnf9qhLbvw8fu4IBXx78';

/** Only in December. The rest of the year nothing is requested from Spotify. */
export default function ChristmasSong() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(isChristmasSeason()), []);
  if (!show) return null;

  return (
    <section className="song" aria-label="Last Christmas by Wham!">
      <iframe
        title="Last Christmas by Wham! on Spotify"
        src={`https://open.spotify.com/embed/track/${TRACK_ID}?theme=0`}
        height={152}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      />
    </section>
  );
}
