export const tokens = {

  // ---------------------------------------------------------------------------
  // COLOR — primitive scales + semantic aliases
  // ---------------------------------------------------------------------------
  color: {

    // Primitive: Coral
    coral: {
      50:  '#FFF0EB',
      100: '#FFD9CE',
      200: '#FFBBA6',
      300: '#FF9A7E',
      400: '#FB8162',
      500: '#F96B3F',   // brand primary
      600: '#E04D20',   // primary pressed / error
      700: '#B33A14',   // primary shadow
      800: '#8A2A0C',
      900: '#621D07',
    },

    // Primitive: Indigo
    indigo: {
      50:  '#ECEFFE',
      100: '#CDD2FC',
      200: '#A8B0F8',
      300: '#7F8EF5',
      400: '#6070F0',   // secondary hover
      500: '#3D4FE0',   // brand secondary / card back
      600: '#2535C4',   // card back pattern
      700: '#1A2499',   // card / button secondary shadow
      800: '#111870',
      900: '#0A0E4A',
    },

    // Primitive: Lemon
    lemon: {
      50:  '#FFFBE8',
      100: '#FFF3BD',
      200: '#FFE980',
      300: '#FFDD52',
      400: '#FFD53E',   // accent
      500: '#FFD53E',   // lemon/500 = lemon/400 (same in system)
      600: '#E6B800',   // accent dark
      700: '#B38E00',   // celebration shadow
      800: '#7A6000',
      900: '#4A3A00',
    },

    // Primitive: Mint
    mint: {
      50:  '#E8FBF5',
      100: '#C7F2E3',   // card matched fill
      200: '#93E6CB',
      300: '#55D5AD',
      400: '#33CC9B',
      500: '#22D9A0',   // success / matched border
      600: '#17B882',
      700: '#0D8F63',   // matched shadow
      800: '#096645',
      900: '#054028',
    },

    // Primitive: Charcoal
    charcoal: {
      50:  '#F5F4FA',
      100: '#D9D6EC',   // border default
      200: '#B8B3D8',
      300: '#9C96B8',   // border strong / text disabled
      400: '#7A7399',
      500: '#5E5880',   // text secondary
      600: '#443F66',
      700: '#2E2952',
      800: '#1C1640',   // text primary / charcoal 900
      900: '#1C1640',   // charcoal/900
    },

    // Primitive: Cream
    cream: {
      50:  '#FFFCF5',   // surface raised
      100: '#FFF8EE',   // page background (Figma)
      200: '#FFFDF7',   // page background (build spec)
    },

    // ── Semantic aliases ──────────────────────────────────────────────────────

    brand: {
      primary:          '#F96B3F',   // coral/500
      primaryHover:     '#FB8162',   // coral/400
      primaryPressed:   '#E04D20',   // coral/600
      primaryShadow:    '#B33A14',   // coral/700
      secondary:        '#3D4FE0',   // indigo/500
      secondaryHover:   '#6070F0',   // indigo/400
      secondaryPressed: '#2535C4',   // indigo/600
      secondaryShadow:  '#1A2499',   // indigo/700
      accent:           '#FFD53E',   // lemon/500
      accentDark:       '#E6B800',   // lemon/600
    },

    feedback: {
      success:          '#22D9A0',   // mint/500
      successBg:        '#C7F2E3',   // mint/100
      successShadow:    '#0D8F63',   // mint/700
      error:            '#E04D20',   // coral/600
    },

    bg: {
      page:             '#FFFDF7',   // warm cream (build spec)
      surface:          '#FFFFFF',
      surfaceRaised:    '#FFFCF5',   // cream/50
      overlay:          '#1C1640',   // charcoal/900
    },

    card: {
      back:             '#3D4FE0',   // indigo/500
      backPattern:      '#2535C4',   // indigo/600
      front:            '#FFFFFF',
      matched:          '#C7F2E3',   // mint/100
      matchedBorder:    '#22D9A0',   // mint/500
      activeBorder:     '#F96B3F',   // coral/500
      shadow:           '#1A2499',   // indigo/700
    },

    text: {
      primary:          '#1C1640',   // charcoal/900
      secondary:        '#5E5880',   // charcoal/500
      disabled:         '#9C96B8',   // charcoal/300
      onPrimary:        '#FFFFFF',
      onSecondary:      '#FFFFFF',
      onDark:           '#FFFFFF',
      onAccent:         '#1C1640',
      link:             '#3D4FE0',   // indigo/500
    },

    border: {
      default:          '#D9D6EC',   // charcoal/100
      strong:           '#9C96B8',   // charcoal/300
      focus:            '#3D4FE0',   // indigo/500
    },
  },

  // ---------------------------------------------------------------------------
  // TYPOGRAPHY
  // ---------------------------------------------------------------------------
  typography: {
    fontFamily: {
      display:  "'Baloo 2', cursive",
      body:     "'DM Sans', sans-serif",
      numeric:  "'Space Mono', monospace",
    },

    // 11 named styles
    displayXl: { fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: '72px', lineHeight: 1.1 },
    displayLg: { fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: '56px', lineHeight: 1.15 },
    displayMd: { fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: '40px', lineHeight: 1.2 },
    headingLg: { fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: '32px', lineHeight: 1.25 },
    headingMd: { fontFamily: "'Baloo 2', cursive", fontWeight: 700, fontSize: '24px', lineHeight: 1.3 },
    headingSm: { fontFamily: "'Baloo 2', cursive", fontWeight: 600, fontSize: '20px', lineHeight: 1.35 },
    headingXs: { fontFamily: "'Baloo 2', cursive", fontWeight: 600, fontSize: '16px', lineHeight: 1.4 },
    bodyLg:    { fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: '18px', lineHeight: 1.55 },
    bodyMd:    { fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: '16px', lineHeight: 1.5 },
    bodySm:    { fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '14px', lineHeight: 1.5 },
    label:     { fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '12px', lineHeight: 1.4, letterSpacing: '0.01em' },
    numeric:   { fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '24px', lineHeight: 1.2 },
    numericLg: { fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '32px', lineHeight: 1.15 },
    numericSm: { fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: '18px', lineHeight: 1.25 },
  },

  // ---------------------------------------------------------------------------
  // SPACING  (4px base-4 scale)
  // ---------------------------------------------------------------------------
  spacing: {
    0:   '0px',
    1:   '4px',
    2:   '8px',
    3:   '12px',
    4:   '16px',
    5:   '20px',
    6:   '24px',
    7:   '32px',
    8:   '40px',
    9:   '48px',
    10:  '64px',
    11:  '80px',
    12:  '96px',
  },

  // ---------------------------------------------------------------------------
  // BORDER RADIUS
  // ---------------------------------------------------------------------------
  radius: {
    none:  '0px',
    sm:    '8px',
    md:    '12px',
    lg:    '16px',
    xl:    '24px',
    '2xl': '32px',
    full:  '999px',
  },

  // ---------------------------------------------------------------------------
  // SHADOWS
  // ---------------------------------------------------------------------------
  shadow: {
    card:             '0 6px 0 0 #1A2499',
    cardHover:        '0 8px 0 0 #1A2499, 0 12px 16px 0 rgba(61,79,224,0.25)',
    cardMatched:      '0 6px 0 0 #0D8F63, 0 10px 20px 2px rgba(34,217,160,0.35)',
    cardPressed:      '0 2px 0 0 #1A2499',
    buttonPrimary:    '0 5px 0 0 #B33A14',
    buttonSecondary:  '0 5px 0 0 #1A2499',
    panel:            '0 8px 32px 0 rgba(28,22,64,0.12), 0 2px 8px 0 rgba(28,22,64,0.06)',
    celebrationGlow:  '0 0 32px 8px rgba(255,213,62,0.6), 0 0 64px 16px rgba(249,107,63,0.3)',
  },

  // ---------------------------------------------------------------------------
  // ANIMATION
  // ---------------------------------------------------------------------------
  animation: {
    duration: {
      instant:  '80ms',
      fast:     '150ms',
      normal:   '300ms',
      slow:     '500ms',
      xslow:    '800ms',
    },
    easing: {
      default:  'cubic-bezier(0.4, 0, 0.2, 1)',
      spring:   'cubic-bezier(0.34, 1.56, 0.64, 1)',
      in:       'cubic-bezier(0.4, 0, 1, 1)',
      out:      'cubic-bezier(0, 0, 0.2, 1)',
    },
    staggerDelay: '60ms',
  },
};
