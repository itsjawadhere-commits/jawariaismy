/* eslint-disable @next/next/no-img-element */
// The landscape at the foot of a page: a treeline, plus the lit tree and snow in
// December (CSS shows those only under <html data-season="christmas">).
// The pictures are pre-rendered in public/night. The moon's surface map comes
// from the three.js examples (MIT).

function LitTree() {
  return (
    <div className="tree">
      <img src="/night/tree.webp" alt="" width={1100} height={1500} loading="lazy" />
      <img src="/night/lights-a.webp" alt="" className="tree-lights" loading="lazy" />
      <img src="/night/lights-b.webp" alt="" className="tree-lights late" loading="lazy" />
    </div>
  );
}

export default function NightScene({ dawn = false }: { dawn?: boolean }) {
  return (
    <div className={`scene${dawn ? ' scene-dawn' : ''}`} aria-hidden="true">
      <div className="treeline" />
      <LitTree />
      <svg className="snowfield" viewBox="0 0 1600 150" preserveAspectRatio="none">
        <defs>
          <linearGradient id={dawn ? 'snow-dawn' : 'snow-night'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={dawn ? '#f3c3ab' : '#8fa6c2'} />
            <stop offset="1" stopColor={dawn ? '#a8677c' : '#3b516e'} />
          </linearGradient>
        </defs>
        <path
          d="M0 62C210 18 430 30 690 58S1240 84 1600 30V150H0Z"
          fill={`url(#${dawn ? 'snow-dawn' : 'snow-night'})`}
        />
      </svg>
      <div className="tree-glow" />
    </div>
  );
}
