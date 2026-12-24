/* eslint-disable @next/next/no-img-element */
// [lean in degrees, stem length %, delay in ms, colour], back to front
const FLOWERS: [number, number, number, 'rose' | 'red'][] = [
  [-25, 82, 260, 'red'],
  [25, 80, 340, 'rose'],
  [-12, 94, 120, 'rose'],
  [13, 92, 200, 'red'],
  [0, 100, 0, 'rose'],
];

/** A bunch of tulips that grows and opens; styles are in globals.css. */
export default function Tulips() {
  return (
    <div className="tulips" aria-hidden="true">
      {FLOWERS.map(([lean, long, delay, colour]) => (
        <div
          key={lean}
          className="tulip"
          style={
            { '--lean': `${lean}deg`, height: `${long}%`, '--d': `${delay}ms` } as React.CSSProperties
          }
        >
          <div className="tulip-grow">
            <img src="/night/tulip-stem.webp" alt="" />
            <div className="tulip-head">
              <img src={`/night/tulip-${colour}-back.webp`} alt="" />
              <img src={`/night/tulip-${colour}-side.webp`} alt="" className="petal" />
              <img src={`/night/tulip-${colour}-side.webp`} alt="" className="petal petal-right" />
            </div>
          </div>
        </div>
      ))}
      <img src="/night/bow-rose.webp" alt="" className="tulips-bow" />
    </div>
  );
}
