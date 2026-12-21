// Backdrops for the sticker book. Drawn on a 100 × 125 grid and stretched to fill
// the page, so they stay soft and simple and let the stickers be the stars.
const star4 = (x, y, r, key) => (
  <path
    key={key}
    d={`M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`}
    fill="#FFF1A8"
  />
)

const meadow = (
  <g>
    <rect width="100" height="125" fill="#CDEBF7" />
    <circle cx="80" cy="20" r="20" fill="#FFF1A8" opacity="0.6" />
    <circle cx="80" cy="20" r="11" fill="#F5D840" />
    <ellipse cx="24" cy="24" rx="14" ry="6" fill="#fff" />
    <ellipse cx="33" cy="20" rx="9" ry="6" fill="#fff" />
    <ellipse cx="56" cy="40" rx="11" ry="4.5" fill="#fff" opacity="0.9" />
    <path d="M0 70 Q25 52 55 66 T100 60 V125 H0 Z" fill="#8FD6A0" />
    <path d="M0 88 Q30 72 60 86 T100 80 V125 H0 Z" fill="#4CAF6A" />
    <path d="M0 108 Q40 94 100 104 V125 H0 Z" fill="#34A36A" />
    {[[12, 96, '#F6849B'], [30, 104, '#F5D840'], [52, 98, '#fff'], [74, 106, '#F6849B'], [90, 96, '#F5D840'], [20, 116, '#fff'], [64, 117, '#F5D840']].map(([x, y, c]) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r="2.6" fill={c} />
        <circle cx={x} cy={y} r="1" fill="#F5A623" />
      </g>
    ))}
  </g>
)

const beach = (
  <g>
    <rect width="100" height="125" fill="#BFE6F5" />
    <circle cx="22" cy="20" r="11" fill="#F5D840" />
    <ellipse cx="68" cy="22" rx="13" ry="5" fill="#fff" />
    <ellipse cx="78" cy="18" rx="8" ry="5" fill="#fff" />
    <rect y="48" width="100" height="30" fill="#4DA3E8" />
    <path d="M0 52 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#fff" strokeWidth="1.6" opacity="0.8" />
    <path d="M0 62 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#fff" strokeWidth="1.6" opacity="0.6" />
    <path d="M0 78 Q30 70 55 76 T100 74 V125 H0 Z" fill="#F4DDA9" />
    <path d="M0 98 Q40 88 100 96 V125 H0 Z" fill="#EBCB8B" />
    <path d="M18 104 l3 -6 l3 6 l-6 -4 h6 Z" fill="#F4A261" />
    <path d="M70 112 q6 -8 12 0 q-6 4 -12 0 Z" fill="#F6B8C4" />
    <circle cx="48" cy="108" r="2" fill="#fff" opacity="0.7" />
    <circle cx="86" cy="92" r="1.6" fill="#fff" opacity="0.7" />
  </g>
)

const night = (
  <g>
    <defs>
      <linearGradient id="sky-night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#262B66" />
        <stop offset="1" stopColor="#5B4A9E" />
      </linearGradient>
    </defs>
    <mask id="moon-cut">
      <rect x="40" y="0" width="60" height="60" fill="#fff" />
      <circle cx="81" cy="23" r="10" fill="#000" />
    </mask>
    <rect width="100" height="125" fill="url(#sky-night)" />
    {[[10, 12], [26, 30], [44, 10], [62, 26], [88, 40], [14, 52], [52, 46], [78, 8]].map(([x, y], i) => star4(x, y, i % 2 ? 2.6 : 1.8, `${x}-${y}`))}
    <circle cx="76" cy="26" r="11" fill="#FFF1A8" mask="url(#moon-cut)" />
    <circle cx="26" cy="70" r="7" fill="#F29BC0" />
    <ellipse cx="26" cy="70" rx="12" ry="2.6" fill="none" stroke="#FFD0E4" strokeWidth="1.4" transform="rotate(-18 26 70)" />
    <path d="M0 100 Q22 86 46 98 T100 92 V125 H0 Z" fill="#2B2D78" />
    <path d="M0 112 Q34 102 100 110 V125 H0 Z" fill="#1F2060" />
  </g>
)

const sea = (
  <g>
    <defs>
      <linearGradient id="sky-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8ED8F2" />
        <stop offset="1" stopColor="#2A86C0" />
      </linearGradient>
    </defs>
    <rect width="100" height="125" fill="url(#sky-sea)" />
    <path d="M30 0 L44 0 L62 125 L10 125 Z" fill="#fff" opacity="0.07" />
    <path d="M62 0 L72 0 L92 125 L72 125 Z" fill="#fff" opacity="0.06" />
    {[[14, 30, 3], [22, 52, 2], [78, 36, 2.6], [86, 62, 1.8], [60, 20, 1.6], [40, 70, 2.2]].map(([x, y, r]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth="1" opacity="0.7" />
    ))}
    <path d="M0 106 Q30 98 60 106 T100 102 V125 H0 Z" fill="#EBD7A2" />
    {[[10, 106], [24, 108]].map(([x, y]) => (
      <path key={x} d={`M${x} ${y} q-5 -14 1 -26 q3 12 3 18 q4 -10 8 -12 q-2 12 -6 20 Z`} fill="#3FA34D" />
    ))}
    <path d="M82 108 q-6 -10 0 -20 q6 6 4 12 q4 -6 8 -8 q0 10 -6 16 Z" fill="#F26BA7" />
    <path d="M52 112 q4 -6 8 0 q-4 3 -8 0 Z" fill="#F6B8C4" />
  </g>
)

export const SCENE_ART = { meadow, beach, night, sea }

/** A scene filling its box (cropped, never squashed). */
export default function SceneArt({ id, className, style }) {
  return (
    <svg
      viewBox="0 0 100 125"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
      style={{ display: 'block', width: '100%', height: '100%', ...style }}
    >
      {SCENE_ART[id] ?? SCENE_ART.meadow}
    </svg>
  )
}
