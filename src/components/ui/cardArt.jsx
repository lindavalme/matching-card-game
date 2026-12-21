// Flat, high-contrast card illustrations. Every piece is drawn on a 100×100 grid
// with the same dark outline so the set reads as one family, and each one has a
// different silhouette AND a different dominant colour.
const INK = '#4A3A2E'
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' }
const eye = (cx, cy, r = 3.6) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill={INK} stroke="none" />

// ── Animals ────────────────────────────────────────────────────────────────
const dog = (
  <g {...S}>
    <ellipse cx="21" cy="46" rx="11" ry="23" fill="#8A5A3C" transform="rotate(12 21 46)" />
    <ellipse cx="79" cy="46" rx="11" ry="23" fill="#8A5A3C" transform="rotate(-12 79 46)" />
    <circle cx="50" cy="52" r="30" fill="#E8B77A" />
    <ellipse cx="50" cy="65" rx="16" ry="12" fill="#FFF1DC" />
    <ellipse cx="50" cy="58" rx="6.5" ry="4.8" fill={INK} />
    {eye(38, 45)}{eye(62, 45)}
    <path d="M50 63 v5 M50 68 q-5 5 -10 1 M50 68 q5 5 10 1" fill="none" />
    <path d="M44 72 q6 10 12 0 Z" fill="#F07A8A" strokeWidth="2" />
  </g>
)

const cat = (
  <g {...S}>
    <path d="M20 46 L22 12 L46 30 Z" fill="#9AA5B1" />
    <path d="M80 46 L78 12 L54 30 Z" fill="#9AA5B1" />
    <path d="M26 36 L27 22 L38 31 Z" fill="#F6B8C4" stroke="none" />
    <path d="M74 36 L73 22 L62 31 Z" fill="#F6B8C4" stroke="none" />
    <circle cx="50" cy="56" r="32" fill="#9AA5B1" />
    <path d="M44 25 v8 M50 24 v9 M56 25 v8" fill="none" stroke="#7B8794" />
    {eye(37, 52, 4)}{eye(63, 52, 4)}
    <path d="M45 62 h10 l-5 6 Z" fill="#F6849B" strokeWidth="2" />
    <path d="M50 68 q-4 6 -9 2 M50 68 q4 6 9 2" fill="none" />
    <path d="M18 62 L34 64 M18 70 L34 68 M82 62 L66 64 M82 70 L66 68" fill="none" strokeWidth="2" />
  </g>
)

const rabbit = (
  <g {...S}>
    <ellipse cx="36" cy="26" rx="10" ry="23" fill="#F4F0EC" />
    <ellipse cx="64" cy="26" rx="10" ry="23" fill="#F4F0EC" />
    <ellipse cx="36" cy="28" rx="4.5" ry="16" fill="#F6B8C4" stroke="none" />
    <ellipse cx="64" cy="28" rx="4.5" ry="16" fill="#F6B8C4" stroke="none" />
    <circle cx="50" cy="64" r="28" fill="#F4F0EC" />
    {eye(39, 60)}{eye(61, 60)}
    <ellipse cx="50" cy="69" rx="4.5" ry="3.5" fill="#F6849B" strokeWidth="2" />
    <path d="M50 72 q-4 5 -8 2 M50 72 q4 5 8 2" fill="none" />
    <rect x="46" y="77" width="8" height="8" rx="2" fill="#fff" strokeWidth="2" />
  </g>
)

const bear = (
  <g {...S}>
    <circle cx="24" cy="28" r="12" fill="#8B5A3C" />
    <circle cx="76" cy="28" r="12" fill="#8B5A3C" />
    <circle cx="24" cy="28" r="5.5" fill="#D8A67A" stroke="none" />
    <circle cx="76" cy="28" r="5.5" fill="#D8A67A" stroke="none" />
    <circle cx="50" cy="54" r="33" fill="#A8704A" />
    <ellipse cx="50" cy="66" rx="15" ry="12" fill="#EBCBA3" />
    <ellipse cx="50" cy="60" rx="6" ry="4.5" fill={INK} />
    {eye(37, 46)}{eye(63, 46)}
    <path d="M50 64 v5 M50 69 q-5 5 -10 1 M50 69 q5 5 10 1" fill="none" />
  </g>
)

const fox = (
  <g {...S}>
    <path d="M12 54 L16 12 L42 32 Z" fill="#F08A3C" />
    <path d="M88 54 L84 12 L58 32 Z" fill="#F08A3C" />
    <path d="M18 34 L19 20 L32 30 Z" fill="#4A3A2E" stroke="none" />
    <path d="M82 34 L81 20 L68 30 Z" fill="#4A3A2E" stroke="none" />
    <path d="M50 90 L10 56 Q12 36 30 32 Q50 28 70 32 Q88 36 90 56 Z" fill="#F08A3C" />
    <path d="M50 90 L16 58 Q34 60 50 72 Q66 60 84 58 Z" fill="#FFF6EA" stroke="none" />
    <path d="M50 90 L10 56 Q12 36 30 32 Q50 28 70 32 Q88 36 90 56 Z" fill="none" />
    {eye(35, 50)}{eye(65, 50)}
    <circle cx="50" cy="84" r="5" fill={INK} stroke="none" />
  </g>
)

const panda = (
  <g {...S}>
    <circle cx="25" cy="27" r="12" fill="#3A3A3A" />
    <circle cx="75" cy="27" r="12" fill="#3A3A3A" />
    <circle cx="50" cy="55" r="33" fill="#FFFFFF" />
    <ellipse cx="36" cy="50" rx="9" ry="11" fill="#3A3A3A" transform="rotate(22 36 50)" />
    <ellipse cx="64" cy="50" rx="9" ry="11" fill="#3A3A3A" transform="rotate(-22 64 50)" />
    <circle cx="37" cy="50" r="3.5" fill="#fff" stroke="none" />
    <circle cx="63" cy="50" r="3.5" fill="#fff" stroke="none" />
    <ellipse cx="50" cy="64" rx="6" ry="4.5" fill="#3A3A3A" />
    <path d="M50 68 q-5 6 -10 2 M50 68 q5 6 10 2" fill="none" />
  </g>
)

const frog = (
  <g {...S}>
    <ellipse cx="50" cy="62" rx="40" ry="28" fill="#6CC24A" />
    <circle cx="29" cy="34" r="15" fill="#6CC24A" />
    <circle cx="71" cy="34" r="15" fill="#6CC24A" />
    <circle cx="29" cy="34" r="8.5" fill="#fff" strokeWidth="2.5" />
    <circle cx="71" cy="34" r="8.5" fill="#fff" strokeWidth="2.5" />
    {eye(30, 35, 4)}{eye(70, 35, 4)}
    <path d="M26 64 Q50 86 74 64" fill="none" />
    <circle cx="44" cy="55" r="1.8" fill={INK} stroke="none" />
    <circle cx="56" cy="55" r="1.8" fill={INK} stroke="none" />
    <circle cx="22" cy="68" r="5" fill="#F58FA0" stroke="none" opacity="0.8" />
    <circle cx="78" cy="68" r="5" fill="#F58FA0" stroke="none" opacity="0.8" />
  </g>
)

const lion = (
  <g {...S}>
    <circle cx="50" cy="52" r="42" fill="#D9822B" />
    <circle cx="26" cy="22" r="10" fill="#F7C766" />
    <circle cx="74" cy="22" r="10" fill="#F7C766" />
    <circle cx="50" cy="55" r="29" fill="#F7C766" />
    <ellipse cx="50" cy="66" rx="12" ry="9" fill="#FFF1DC" stroke="none" />
    <path d="M44 57 h12 l-6 7 Z" fill="#B0553A" strokeWidth="2" />
    {eye(39, 48)}{eye(61, 48)}
    <path d="M50 64 v4 M50 68 q-4 5 -8 1 M50 68 q4 5 8 1" fill="none" strokeWidth="2.5" />
  </g>
)

const pig = (
  <g {...S}>
    <path d="M18 40 L20 14 L42 28 Z" fill="#F29BB5" />
    <path d="M82 40 L80 14 L58 28 Z" fill="#F29BB5" />
    <circle cx="50" cy="54" r="34" fill="#F8B4C8" />
    <ellipse cx="50" cy="63" rx="16" ry="12" fill="#F29BB5" />
    <ellipse cx="44" cy="63" rx="2.6" ry="4" fill={INK} stroke="none" />
    <ellipse cx="56" cy="63" rx="2.6" ry="4" fill={INK} stroke="none" />
    {eye(34, 44)}{eye(66, 44)}
  </g>
)

const duck = (
  <g {...S}>
    <path d="M44 20 Q40 8 50 10 Q52 16 50 20" fill="#FFD84A" />
    <circle cx="50" cy="52" r="34" fill="#FFD84A" />
    <ellipse cx="50" cy="66" rx="19" ry="11" fill="#FF9A2E" />
    <path d="M33 66 H67" fill="none" strokeWidth="2" />
    {eye(37, 46, 4)}{eye(63, 46, 4)}
    <circle cx="22" cy="60" r="5" fill="#FFA36B" stroke="none" opacity="0.7" />
    <circle cx="78" cy="60" r="5" fill="#FFA36B" stroke="none" opacity="0.7" />
  </g>
)

const fish = (
  <g {...S}>
    <path d="M70 50 L94 28 L94 72 Z" fill="#2F7FC9" />
    <ellipse cx="44" cy="50" rx="36" ry="25" fill="#4DA3E8" />
    <path d="M40 26 Q50 10 58 28" fill="#2F7FC9" />
    <path d="M52 32 Q60 50 52 68 M64 36 Q70 50 64 64" fill="none" stroke="#2F7FC9" />
    <circle cx="26" cy="44" r="6" fill="#fff" strokeWidth="2.5" />
    {eye(25, 44, 3)}
    <path d="M14 56 q5 5 10 1" fill="none" strokeWidth="2.5" />
  </g>
)

const elephant = (
  <g {...S} transform="translate(9 11) scale(0.82)">
    <ellipse cx="15" cy="38" rx="14" ry="23" fill="#A9B4C0" />
    <ellipse cx="85" cy="38" rx="14" ry="23" fill="#A9B4C0" />
    <ellipse cx="16" cy="40" rx="6.5" ry="14" fill="#F6B8C4" stroke="none" />
    <ellipse cx="84" cy="40" rx="6.5" ry="14" fill="#F6B8C4" stroke="none" />
    <circle cx="50" cy="38" r="29" fill="#BCC6D1" />
    {eye(38, 32)}{eye(62, 32)}
    <path d="M36 56 Q26 66 34 78" fill="none" stroke={INK} strokeWidth="9" />
    <path d="M36 56 Q26 66 34 78" fill="none" stroke="#FFF6EA" strokeWidth="4.5" />
    <path d="M64 56 Q74 66 66 78" fill="none" stroke={INK} strokeWidth="9" />
    <path d="M64 56 Q74 66 66 78" fill="none" stroke="#FFF6EA" strokeWidth="4.5" />
    <path d="M50 40 C50 62 47 76 50 85 C52 91 60 90 62 82" fill="none" stroke={INK} strokeWidth="20" />
    <path d="M50 40 C50 62 47 76 50 85 C52 91 60 90 62 82" fill="none" stroke="#BCC6D1" strokeWidth="14" />
    <path d="M44 56 H52 M44 65 H51 M45 74 H51" fill="none" stroke="#97A3B0" strokeWidth="2.5" />
  </g>
)

// ── Food ───────────────────────────────────────────────────────────────────
const apple = (
  <g {...S}>
    <path d="M50 30 C30 14 8 34 14 58 C20 84 38 94 50 87 C62 94 80 84 86 58 C92 34 70 14 50 30 Z" fill="#E5483B" />
    <path d="M50 30 Q50 16 57 9" fill="none" strokeWidth="4.5" stroke="#7A4A2A" />
    <path d="M58 22 Q74 8 84 20 Q70 32 58 22 Z" fill="#6CC24A" />
    <path d="M26 44 Q28 34 36 32" fill="none" stroke="#fff" strokeWidth="4" opacity="0.6" />
  </g>
)

const banana = (
  <g {...S}>
    <path d="M16 30 Q18 84 74 88 Q90 88 90 76 Q54 74 40 28 Q36 16 26 18 Q16 20 16 30 Z" fill="#FFD93D" />
    <path d="M22 20 L18 12 Q22 10 26 14" fill="#7A4A2A" />
    <path d="M86 78 L92 78 L91 86 Z" fill="#7A4A2A" strokeWidth="2" />
    <path d="M28 30 Q34 70 70 80" fill="none" stroke="#E0B21A" strokeWidth="2.5" />
  </g>
)

const strawberry = (
  <g {...S}>
    <path d="M50 92 C20 72 12 42 22 32 C34 22 44 30 50 30 C56 30 66 22 78 32 C88 42 80 72 50 92 Z" fill="#E8344E" />
    <path d="M50 32 L36 22 L44 30 L40 14 L50 24 L60 14 L56 30 L64 22 Z" fill="#4CAF50" />
    {[[36, 48], [54, 46], [64, 58], [44, 62], [30, 62], [52, 76], [40, 76], [68, 46]].map(([x, y]) => (
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.4" ry="3.4" fill="#FFE27A" stroke="none" />
    ))}
  </g>
)

const orange = (
  <g {...S}>
    <circle cx="50" cy="56" r="34" fill="#FF9F1C" />
    <circle cx="50" cy="24" r="3.5" fill="#7A4A2A" />
    <path d="M54 22 Q70 8 84 18 Q70 32 54 22 Z" fill="#6CC24A" />
    <path d="M28 50 Q30 40 38 36" fill="none" stroke="#fff" strokeWidth="4" opacity="0.6" />
  </g>
)

const grapes = (
  <g {...S}>
    <path d="M50 28 Q50 16 60 10" fill="none" strokeWidth="4.5" stroke="#7A4A2A" />
    <path d="M56 18 Q74 6 86 18 Q72 30 56 18 Z" fill="#6CC24A" />
    {[[30, 42], [50, 42], [70, 42], [40, 58], [60, 58], [50, 74]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#8E5BD0" />
    ))}
    <circle cx="27" cy="39" r="2.5" fill="#fff" stroke="none" opacity="0.6" />
    <circle cx="37" cy="55" r="2.5" fill="#fff" stroke="none" opacity="0.6" />
  </g>
)

const watermelon = (
  <g {...S} transform="translate(0 -6)">
    <path d="M6 38 A44 44 0 0 0 94 38 Z" fill="#4CAF50" />
    <path d="M12 38 A38 38 0 0 0 88 38 Z" fill="#F3F1D0" stroke="none" />
    <path d="M16 38 A34 34 0 0 0 84 38 Z" fill="#F0485A" stroke="none" />
    <path d="M6 38 H94" fill="none" />
    {[[36, 52], [50, 58], [64, 52], [43, 68], [57, 68]].map(([x, y]) => (
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.6" ry="4" fill={INK} stroke="none" />
    ))}
  </g>
)

const carrot = (
  <g {...S} transform="rotate(32 50 50)">
    <ellipse cx="38" cy="16" rx="6" ry="13" fill="#6CC24A" transform="rotate(-18 38 16)" />
    <ellipse cx="62" cy="16" rx="6" ry="13" fill="#6CC24A" transform="rotate(18 62 16)" />
    <ellipse cx="50" cy="12" rx="6" ry="14" fill="#4CAF50" />
    <path d="M32 28 Q50 20 68 28 Q60 66 50 94 Q40 66 32 28 Z" fill="#FF8A1F" />
    <path d="M40 42 h8 M54 54 h8 M42 64 h6" fill="none" stroke="#D96A0A" strokeWidth="2.5" />
  </g>
)

const pizza = (
  <g {...S}>
    <path d="M50 92 L12 30 Q50 12 88 30 Z" fill="#FFC857" />
    <path d="M10 28 Q50 8 90 28 Q90 38 82 38 Q50 22 18 38 Q10 38 10 28 Z" fill="#E09F3E" />
    <circle cx="38" cy="48" r="7" fill="#E23D3D" />
    <circle cx="62" cy="50" r="7" fill="#E23D3D" />
    <circle cx="50" cy="68" r="6" fill="#E23D3D" />
  </g>
)

const iceCream = (
  <g {...S}>
    <path d="M30 52 L70 52 L50 94 Z" fill="#E8B26A" />
    <path d="M38 62 L58 62 M44 74 L56 74" fill="none" stroke="#B9843F" strokeWidth="2.5" />
    <path d="M26 54 A24 24 0 1 1 74 54 Q68 62 62 54 Q56 64 50 54 Q44 64 38 54 Q32 62 26 54 Z" fill="#F8A5C2" />
    <circle cx="50" cy="14" r="6" fill="#E8344E" />
    <path d="M50 8 Q54 2 60 2" fill="none" strokeWidth="2.5" />
    <path d="M36 36 Q38 28 46 26" fill="none" stroke="#fff" strokeWidth="4" opacity="0.6" />
  </g>
)

const cookie = (
  <g {...S}>
    <circle cx="50" cy="52" r="38" fill="#D9A066" />
    {[[36, 38], [60, 34], [68, 56], [44, 58], [30, 62], [54, 74], [76, 40]].map(([x, y], i) => (
      <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="6" ry="5" fill="#6B3E26" stroke="none" transform={`rotate(${i * 40} ${x} ${y})`} />
    ))}
  </g>
)

const cupcake = (
  <g {...S}>
    <path d="M22 54 L78 54 L70 92 L30 92 Z" fill="#4DA3E8" />
    <path d="M36 56 L38 90 M50 56 V90 M64 56 L62 90" fill="none" stroke="#2F7FC9" strokeWidth="2.5" />
    <path d="M18 56 Q18 40 34 40 Q36 24 50 24 Q64 24 66 40 Q82 40 82 56 Z" fill="#F8A5C2" />
    <circle cx="50" cy="14" r="6" fill="#E8344E" />
    <path d="M30 48 Q34 44 38 46" fill="none" stroke="#fff" strokeWidth="3.5" opacity="0.6" />
  </g>
)

const cheese = (
  <g {...S}>
    <path d="M8 76 L8 50 L90 24 L90 76 Z" fill="#FFD23F" />
    <path d="M8 50 L90 24" fill="none" />
    <circle cx="28" cy="62" r="7" fill="#F2B705" />
    <circle cx="54" cy="52" r="5.5" fill="#F2B705" />
    <circle cx="72" cy="64" r="8" fill="#F2B705" />
    <circle cx="48" cy="68" r="4" fill="#F2B705" />
    <circle cx="76" cy="40" r="3.5" fill="#F2B705" />
  </g>
)

// ── Vehicles ───────────────────────────────────────────────────────────────
const SKY = '#BFE6F5'
const wheel = (cx, cy, r, hub = '#D9D9D9') => (
  <g key={`${cx}-${cy}`}>
    <circle cx={cx} cy={cy} r={r} fill={INK} />
    <circle cx={cx} cy={cy} r={r * 0.42} fill={hub} stroke="none" />
  </g>
)

const car = (
  <g {...S} transform="translate(-4 -6) scale(1.08)">
    <path d="M7 66 V56 Q7 50 15 48 L29 46 L39 30 Q41 28 45 28 H67 Q71 28 73 31 L81 46 L89 50 Q94 52 94 58 V66 Z" fill="#E8344E" />
    <path d="M44 34 L37 46 H53 V34 Z" fill={SKY} />
    <path d="M58 34 V46 H76 L69 34 Z" fill={SKY} />
    <rect x="86" y="53" width="7" height="6" rx="2" fill="#FFE27A" strokeWidth="2" />
    {wheel(28, 68, 11)}{wheel(74, 68, 11)}
  </g>
)

const bus = (
  <g {...S}>
    <rect x="7" y="22" width="86" height="48" rx="10" fill="#FFC928" />
    {[14, 32, 50, 68].map(x => <rect key={x} x={x} y="30" width="14" height="15" rx="3" fill={SKY} />)}
    <path d="M7 56 H93" fill="none" stroke="#E09F00" />
    <rect x="86" y="58" width="5" height="5" rx="1.5" fill="#fff" strokeWidth="2" />
    {wheel(27, 72, 10)}{wheel(73, 72, 10)}
  </g>
)

const train = (
  <g {...S}>
    <path d="M14 40 V26 H26 V40" fill="#2A5DB0" />
    <circle cx="20" cy="18" r="6" fill="#fff" strokeWidth="2.5" />
    <circle cx="30" cy="9" r="4.5" fill="#fff" strokeWidth="2.5" />
    <rect x="40" y="26" width="48" height="40" rx="4" fill="#3B82E0" />
    <rect x="36" y="20" width="56" height="9" rx="3" fill="#2A5DB0" />
    <rect x="48" y="34" width="16" height="15" rx="2" fill={SKY} />
    <rect x="8" y="38" width="42" height="28" rx="13" fill="#3B82E0" />
    <rect x="5" y="64" width="86" height="8" rx="3" fill="#2A5DB0" />
    {wheel(22, 77, 8)}{wheel(46, 77, 8)}{wheel(76, 77, 8)}
  </g>
)

const plane = (
  <g {...S} transform="rotate(-14 50 50)">
    <path d="M48 44 L38 22 H52 L66 44 Z" fill="#4DA3E8" />
    <path d="M10 52 Q10 42 24 42 H70 Q92 42 95 52 Q92 62 70 62 H24 Q10 62 10 52 Z" fill="#6EC6F0" />
    <path d="M11 46 L5 26 H22 L30 44 Z" fill="#3A8FD8" />
    <path d="M46 56 L32 82 H50 L68 58 Z" fill="#3A8FD8" />
    <path d="M72 44 Q86 44 90 52 H72 Z" fill="#F4F7FB" strokeWidth="2.5" />
    {[30, 40, 50, 60].map(x => <circle key={x} cx={x} cy="50" r="2.8" fill="#F4F7FB" strokeWidth="2" />)}
  </g>
)

const boat = (
  <g {...S}>
    <path d="M50 8 V68" fill="none" strokeWidth="4" />
    <path d="M52 14 Q84 36 86 64 H52 Z" fill="#FFF6EA" />
    <path d="M46 24 Q22 42 15 64 H46 Z" fill="#F4A261" />
    <path d="M50 8 L63 12.5 L50 17 Z" fill="#E8344E" strokeWidth="2.5" />
    <path d="M8 66 H92 L79 85 H21 Z" fill="#1FA39A" />
    <path d="M6 92 q8 -6 16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke="#4DA3E8" strokeWidth="3" />
  </g>
)

const frame = d => (
  <g fill="none" strokeLinejoin="round" strokeLinecap="round">
    <path d={d} stroke={INK} strokeWidth="9" />
    <path d={d} stroke="#9BCB3B" strokeWidth="4" />
  </g>
)

const bike = (
  <g {...S}>
    <circle cx="24" cy="66" r="18" fill="#FFF6EA" strokeWidth="5" />
    <circle cx="76" cy="66" r="18" fill="#FFF6EA" strokeWidth="5" />
    {frame('M24 66 L50 66 L42 38 L68 40 L50 66 M68 40 L76 66 M68 40 L66 30')}
    <path d="M42 38 V32" fill="none" strokeWidth="4" />
    <rect x="32" y="27" width="18" height="6" rx="3" fill={INK} />
    <path d="M60 30 H74" fill="none" strokeWidth="5" />
    <circle cx="24" cy="66" r="4" fill={INK} /><circle cx="76" cy="66" r="4" fill={INK} /><circle cx="50" cy="66" r="5" fill="#F5D840" />
  </g>
)

const truck = (
  <g {...S}>
    <path d="M5 30 H58 V62 H5 Z" fill="#B5703F" />
    <path d="M18 31 V61 M31 31 V61 M44 31 V61" fill="none" stroke="#8A5230" strokeWidth="2.5" />
    <path d="M60 36 H78 L93 52 V64 H60 Z" fill="#E8B04A" />
    <path d="M66 41 H76 L84 52 H66 Z" fill={SKY} />
    <rect x="5" y="62" width="88" height="8" rx="3" fill="#5A4636" />
    {wheel(20, 73, 9)}{wheel(42, 73, 9)}{wheel(76, 73, 9)}
  </g>
)

const helicopter = (
  <g {...S}>
    <rect x="42" y="30" width="5" height="10" fill={INK} />
    <rect x="6" y="22" width="78" height="7" rx="3.5" fill="#6B3FA8" />
    <path d="M62 46 L94 40 V52 L62 58 Z" fill="#8E5BD0" />
    <path d="M88 42 L97 26 H100 L96 44 Z" fill="#6B3FA8" strokeWidth="2.5" />
    <ellipse cx="42" cy="54" rx="29" ry="20" fill="#8E5BD0" />
    <path d="M18 56 Q18 44 34 42 H50 V58 H18 Z" fill={SKY} />
    <path d="M18 80 H66 M28 72 V80 M54 72 V80" fill="none" strokeWidth="4" />
  </g>
)

const rocket = (
  <g {...S} transform="rotate(38 50 50)">
    <path d="M35 60 L19 84 L39 78 Z" fill="#E8344E" />
    <path d="M65 60 L81 84 L61 78 Z" fill="#E8344E" />
    <path d="M40 72 Q50 100 60 72 Z" fill="#FFB020" />
    <path d="M50 6 Q74 28 69 70 H31 Q26 28 50 6 Z" fill="#F4F0EC" />
    <path d="M50 6 Q61 16 65 29 H35 Q39 16 50 6 Z" fill="#E8344E" />
    <circle cx="50" cy="48" r="10" fill="#6EC6F0" />
    <circle cx="46" cy="44" r="3" fill="#fff" stroke="none" opacity="0.7" />
    <rect x="31" y="66" width="38" height="7" rx="2" fill="#B8C4D6" />
  </g>
)

const tractor = (
  <g {...S}>
    <rect x="14" y="24" width="6" height="22" rx="2" fill="#6B6B6B" />
    <rect x="6" y="44" width="42" height="22" rx="7" fill="#3FA34D" />
    <path d="M46 26 H78 V66 H46 Z" fill="#3FA34D" />
    <rect x="52" y="32" width="20" height="19" rx="3" fill={SKY} />
    <rect x="43" y="20" width="40" height="8" rx="3" fill="#2E7D3A" />
    {wheel(70, 68, 21, '#F5D840')}{wheel(24, 74, 12, '#F5D840')}
  </g>
)

const balloon = (
  <g {...S}>
    <path d="M50 6 C12 6 8 50 36 68 H64 C92 50 88 6 50 6 Z" fill="#F26BA7" />
    <path d="M50 6 C34 14 30 52 40 68 H60 C70 52 66 14 50 6 Z" fill="#FFF1DC" stroke="none" />
    <path d="M50 6 C12 6 8 50 36 68 H64 C92 50 88 6 50 6 Z" fill="none" />
    <path d="M38 68 L43 80 M62 68 L57 80" fill="none" strokeWidth="2.5" />
    <rect x="37" y="80" width="26" height="15" rx="3" fill="#C98B4E" />
    <path d="M37 87 H63" fill="none" stroke="#8A5230" strokeWidth="2" />
  </g>
)

const digger = (
  <g {...S}>
    <path d="M52 52 L66 20 L77 26 L63 58 Z" fill="#FF8A1F" />
    <path d="M71 19 L96 42 L89 52 L65 31 Z" fill="#E67300" />
    <path d="M86 44 L99 50 Q100 67 88 70 L81 57 Z" fill="#B8C4D6" />
    <rect x="14" y="48" width="46" height="22" rx="4" fill="#FF8A1F" />
    <path d="M18 48 V28 H42 L52 48 Z" fill="#FF8A1F" />
    <path d="M23 33 H40 L46 46 H23 Z" fill={SKY} />
    <rect x="8" y="68" width="58" height="17" rx="8.5" fill={INK} />
    {[22, 37, 52].map(x => <circle key={x} cx={x} cy="76.5" r="4" fill="#8A7A6A" stroke="none" />)}
  </g>
)

export const CARD_ART = {
  dog:        { name: 'Dog',          art: dog },
  cat:        { name: 'Cat',          art: cat },
  rabbit:     { name: 'Rabbit',       art: rabbit },
  bear:       { name: 'Bear',         art: bear },
  fox:        { name: 'Fox',          art: fox },
  panda:      { name: 'Panda',        art: panda },
  frog:       { name: 'Frog',         art: frog },
  lion:       { name: 'Lion',         art: lion },
  pig:        { name: 'Pig',          art: pig },
  duck:       { name: 'Duck',         art: duck },
  fish:       { name: 'Fish',         art: fish },
  elephant:   { name: 'Elephant',     art: elephant },
  apple:      { name: 'Apple',        art: apple },
  banana:     { name: 'Banana',       art: banana },
  strawberry: { name: 'Strawberry',   art: strawberry },
  orange:     { name: 'Orange',       art: orange },
  grapes:     { name: 'Grapes',       art: grapes },
  watermelon: { name: 'Watermelon',   art: watermelon },
  carrot:     { name: 'Carrot',       art: carrot },
  pizza:      { name: 'Pizza',        art: pizza },
  iceCream:   { name: 'Ice cream',    art: iceCream },
  cookie:     { name: 'Cookie',       art: cookie },
  cupcake:    { name: 'Cupcake',      art: cupcake },
  cheese:     { name: 'Cheese',       art: cheese },
  car:        { name: 'Car',          art: car },
  bus:        { name: 'Bus',          art: bus },
  train:      { name: 'Train',        art: train },
  plane:      { name: 'Plane',        art: plane },
  boat:       { name: 'Boat',         art: boat },
  bike:       { name: 'Bike',         art: bike },
  truck:      { name: 'Truck',        art: truck },
  helicopter: { name: 'Helicopter',   art: helicopter },
  rocket:     { name: 'Rocket',       art: rocket },
  tractor:    { name: 'Tractor',      art: tractor },
  balloon:    { name: 'Balloon',      art: balloon },
  digger:     { name: 'Digger',       art: digger },
}

/** Spoken and screen-reader name for a card. */
export function cardName(id) {
  return CARD_ART[id]?.name ?? id
}
