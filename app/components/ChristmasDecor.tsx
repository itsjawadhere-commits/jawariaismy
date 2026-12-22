// Purely decorative, and hidden by CSS unless <html data-season="christmas">.
// Everything is computed deterministically so server and client markup match.

const SWAG = 170;
const SWAGS = 20; // wide enough for very large monitors; the overflow is clipped
const BULBS = [0.14, 0.38, 0.62, 0.86];
const BULB_COLORS = ['#ffd58a', '#d8434a', '#ffd58a', '#5fa57c'];

const round = (n: number) => Math.round(n * 10) / 10;

function StringLights() {
  const swags = Array.from({ length: SWAGS }, (_, i) => i);
  return (
    <svg className="xmas-lights" width={SWAG * SWAGS} height="60">
      {swags.map((i) => (
        <path
          key={i}
          d={`M${i * SWAG} -2Q${i * SWAG + SWAG / 2} 48 ${(i + 1) * SWAG} -2`}
          className="xmas-wire"
        />
      ))}
      {swags.flatMap((i) =>
        BULBS.map((t, j) => {
          const n = i * BULBS.length + j;
          const x = round(i * SWAG + t * SWAG);
          const y = round(-2 + 100 * t * (1 - t));
          return (
            <g key={n} transform={`translate(${x} ${y})`} fill={BULB_COLORS[j]}>
              <rect x="-1.6" y="-1" width="3.2" height="4" className="xmas-socket" />
              <g className="xmas-bulb" style={{ animationDelay: `${-((n * 7) % 11) * 0.5}s` }}>
                <circle cy="7" r="11" opacity="0.13" />
                <circle cy="7" r="6.5" opacity="0.18" />
                <path d="M0 13C-4 9.5-3.4 3-0 3S4 9.5 0 13Z" />
              </g>
            </g>
          );
        })
      )}
    </svg>
  );
}

/** A fir silhouette: tiers of drooping branches, widening toward the ground. */
function fir(cx: number, base: number, h: number, tiers = 5): string {
  const half = h * 0.27;
  const right: string[] = [];
  const left: string[] = [];
  for (let k = 1; k <= tiers; k++) {
    const y = base - h + (h * 0.92 * k) / tiers;
    const w = half * (k / tiers);
    const inner = w * 0.52;
    right.push(`L${round(cx + w)} ${round(y)}L${round(cx + inner)} ${round(y - h * 0.025)}`);
    left.unshift(`L${round(cx - inner)} ${round(y - h * 0.025)}L${round(cx - w)} ${round(y)}`);
  }
  return `M${round(cx)} ${round(base - h)}${right.join('')}V${base}H${round(cx - half * 0.52)}${left.join('')}Z`;
}

function forest(count: number, base: number, min: number, range: number, seed: number): string {
  return Array.from({ length: count }, (_, i) => {
    const a = ((i * 37 + seed) % 23) / 23;
    const b = ((i * 53 + seed) % 17) / 17;
    return fir(((i + 0.2 + b * 0.6) * 1600) / count, base, min + a * range);
  }).join('');
}

const FAR = forest(46, 245, 70, 85, 5);
const NEAR = forest(27, 262, 55, 90, 11);

// [x, y, colour index] on the lit tree
const TREE_LIGHTS: [number, number, number][] = [
  [101, 52, 0], [90, 73, 1], [112, 79, 0], [97, 98, 3], [78, 108, 0], [121, 111, 1],
  [104, 126, 0], [68, 141, 1], [88, 146, 0], [131, 143, 3], [113, 157, 0], [58, 176, 0],
  [79, 180, 3], [100, 183, 1], [124, 184, 0], [144, 176, 0], [49, 209, 1], [70, 213, 0],
  [93, 215, 0], [115, 213, 3], [137, 215, 0], [153, 208, 1],
];

function LitTree() {
  return (
    <svg className="xmas-tree" viewBox="0 0 200 250">
      <defs>
        <radialGradient id="xmas-tree-glow">
          <stop offset="0" stopColor="#ffd58a" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffd58a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="145" rx="100" ry="105" fill="url(#xmas-tree-glow)" />
      <path d={fir(100, 246, 222, 6)} className="xmas-tree-body" />
      <path
        d="M100 9L103.4 19.4H114.3L105.5 25.8L108.8 36.2L100 29.8L91.2 36.2L94.5 25.8L85.7 19.4H96.6Z"
        fill="#ffd58a"
      />
      {TREE_LIGHTS.map(([x, y, c], i) => (
        <g
          key={i}
          className="xmas-bulb"
          fill={BULB_COLORS[c]}
          style={{ animationDelay: `${-((i * 5) % 9) * 0.6}s` }}
        >
          <circle cx={x} cy={y} r="6" opacity="0.2" />
          <circle cx={x} cy={y} r="2.1" />
        </g>
      ))}
    </svg>
  );
}

export default function ChristmasDecor() {
  return (
    <div className="xmas-decor" aria-hidden="true">
      <StringLights />
      <div className="xmas-scene">
        <svg className="xmas-forest" viewBox="0 0 1600 280" preserveAspectRatio="xMidYMax slice">
          <path d={FAR} className="xmas-far" />
          <path d={NEAR} className="xmas-near" />
          <path d="M0 256Q220 236 470 254T980 250T1600 246V280H0Z" className="xmas-snow" />
        </svg>
        <LitTree />
      </div>
    </div>
  );
}
