/** The wrapped box, in parts so the bow, lid and light can move on their own. */
export default function GiftBox({ id }: { id: string }) {
  const fill = (name: string) => `url(#${id}-${name})`;
  return (
    <svg className="gift-box" viewBox="0 0 240 230" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-paper`}>
          <stop offset="0" stopColor="#6d121d" />
          <stop offset="0.4" stopColor="#a52534" />
          <stop offset="1" stopColor="#5a0e18" />
        </linearGradient>
        <linearGradient id={`${id}-lid`} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#c23a48" />
          <stop offset="1" stopColor="#841a27" />
        </linearGradient>
        <linearGradient id={`${id}-satin`}>
          <stop offset="0" stopColor="#cdb48c" />
          <stop offset="0.35" stopColor="#fff3da" />
          <stop offset="0.65" stopColor="#ead3ab" />
          <stop offset="1" stopColor="#b3976b" />
        </linearGradient>
        <linearGradient id={`${id}-loop`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3da" />
          <stop offset="1" stopColor="#c3a677" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c0408" stopOpacity="0.6" />
          <stop offset="0.16" stopColor="#1c0408" stopOpacity="0" />
          <stop offset="0.75" stopColor="#1c0408" stopOpacity="0" />
          <stop offset="1" stopColor="#1c0408" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0" stopColor="#050b16" stopOpacity="0.6" />
          <stop offset="1" stopColor="#050b16" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-stripe`} width="11" height="11" patternUnits="userSpaceOnUse">
          <path d="M5.5 0V11" stroke="#ffd9c9" strokeOpacity="0.13" strokeWidth="1.2" />
        </pattern>
      </defs>
      <ellipse cx="120" cy="219" rx="118" ry="11" fill={fill('shadow')} />
      <g>
        <path d="M32 102H208V218Q120 221 32 218Z" fill={fill('paper')} />
        <path d="M32 102H208V218Q120 221 32 218Z" fill={fill('stripe')} />
        <path d="M107 102H133V219.5H107Z" fill={fill('satin')} />
        <path d="M32 102H208V218Q120 221 32 218Z" fill={fill('shade')} />
      </g>
      <g className="gift-lid">
        <path d="M24 78Q24 75 27 75H213Q216 75 216 78V106Q120 109 24 106Z" fill={fill('lid')} />
        <path d="M24 78Q24 75 27 75H213Q216 75 216 78V106Q120 109 24 106Z" fill={fill('stripe')} />
        <path d="M107 75H133V108H107Z" fill={fill('satin')} />
        <path d="M27 76H213" stroke="#ffc2b6" strokeOpacity="0.5" />
        <g className="gift-bow">
          <path d="M116 70C98 80 86 90 70 95L84 101C100 95 113 84 121 74Z" fill="#cfb488" />
          <path d="M124 70C142 80 152 92 166 99L151 103C137 95 126 84 119 74Z" fill="#bfa273" />
          <path d="M118 68C96 74 58 78 52 56C47 34 92 30 118 64Z" fill={fill('loop')} />
          <path d="M112 64C96 48 70 42 65 54C63 66 92 68 112 64Z" fill="#8d7149" />
          <path d="M122 68C144 74 182 78 188 56C193 34 148 30 122 64Z" fill={fill('loop')} />
          <path d="M128 64C144 48 170 42 175 54C177 66 148 68 128 64Z" fill="#8d7149" />
          <rect x="108" y="54" width="24" height="23" rx="8" fill={fill('satin')} />
        </g>
      </g>
    </svg>
  );
}
