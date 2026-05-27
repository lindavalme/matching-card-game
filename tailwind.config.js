/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],

  darkMode: 'class',

  theme: {
    extend: {
      // ── COLORS ──────────────────────────────────────────────────────────────
      colors: {
        // Primitive scale: Coral
        coral: {
          50:  '#FFF0EB',
          100: '#FFD9CE',
          200: '#FFBBA6',
          300: '#FF9A7E',
          400: '#FB8162',
          500: '#F96B3F',
          600: '#E04D20',
          700: '#B33A14',
          800: '#8A2A0C',
          900: '#621D07',
        },

        // Primitive scale: Indigo
        indigo: {
          50:  '#ECEFFE',
          100: '#CDD2FC',
          200: '#A8B0F8',
          300: '#7F8EF5',
          400: '#6070F0',
          500: '#3D4FE0',
          600: '#2535C4',
          700: '#1A2499',
          800: '#111870',
          900: '#0A0E4A',
        },

        // Primitive scale: Lemon
        lemon: {
          50:  '#FFFBE8',
          100: '#FFF3BD',
          200: '#FFE980',
          300: '#FFDD52',
          400: '#FFD53E',
          500: '#FFD53E',
          600: '#E6B800',
          700: '#B38E00',
          800: '#7A6000',
          900: '#4A3A00',
        },

        // Primitive scale: Mint
        mint: {
          50:  '#E8FBF5',
          100: '#C7F2E3',
          200: '#93E6CB',
          300: '#55D5AD',
          400: '#33CC9B',
          500: '#22D9A0',
          600: '#17B882',
          700: '#0D8F63',
          800: '#096645',
          900: '#054028',
        },

        // Primitive scale: Charcoal
        charcoal: {
          50:  '#F5F4FA',
          100: '#D9D6EC',
          200: '#B8B3D8',
          300: '#9C96B8',
          400: '#7A7399',
          500: '#5E5880',
          600: '#443F66',
          700: '#2E2952',
          800: '#1C1640',
          900: '#1C1640',
        },

        // Semantic aliases — flat, component-oriented
        primary:    '#F96B3F',  // coral-500
        secondary:  '#3D4FE0',  // indigo-500
        accent:     '#FFD53E',  // lemon-500
        success:    '#22D9A0',  // mint-500
        background: '#FFFDF7',  // cream-200 (build spec)
        surface:    '#FFFFFF',
        text:       '#1C1640',  // charcoal-900
        'text-light':'#5E5880', // charcoal-500
        border:     '#D9D6EC',  // charcoal-100
        error:      '#E04D20',  // coral-600
      },

      // ── FONT FAMILY ──────────────────────────────────────────────────────────
      fontFamily: {
        display: ['Baloo 2', { fontWeight: '700' }],
        body:    ['DM Sans',   { fontWeight: '400' }],
        mono:    ['Space Mono',{ fontWeight: '700' }],
      },

      // ── FONT SIZE ─────────────────────────────────────────────────────────────
      // Each entry: [fontSize, { lineHeight, fontWeight }]
      fontSize: {
        'display':       ['40px', { lineHeight: '1.2',  fontWeight: '800' }],
        'celebration':   ['32px', { lineHeight: '1.2',  fontWeight: '700' }],
        'h1':            ['32px', { lineHeight: '1.25', fontWeight: '700' }],
        'h2':            ['24px', { lineHeight: '1.3',  fontWeight: '700' }],
        'body-large':    ['18px', { lineHeight: '1.55', fontWeight: '400' }],
        'body-default':  ['16px', { lineHeight: '1.5',  fontWeight: '400' }],
        'label':         ['14px', { lineHeight: '1.5',  fontWeight: '500' }],
        'label-small':   ['12px', { lineHeight: '1.4',  fontWeight: '500' }],
        'numeric-score': ['24px', { lineHeight: '1.2',  fontWeight: '700' }],
        'numeric-timer': ['18px', { lineHeight: '1.25', fontWeight: '700' }],
        'button-large':  ['20px', { lineHeight: '1.35', fontWeight: '700' }],
      },

      // ── SPACING ───────────────────────────────────────────────────────────────
      // Named by pixel value to avoid colliding with Tailwind's default scale.
      spacing: {
        '4':  '4px',
        '8':  '8px',
        '12': '12px',
        '16': '16px',
        '24': '24px',
        '32': '32px',
        '40': '40px',
        '48': '48px',
        '56': '56px',
        '64': '64px',
        '80': '80px',
        '96': '96px',
      },

      // ── BORDER RADIUS ─────────────────────────────────────────────────────────
      borderRadius: {
        'none': '0px',
        'sm':   '8px',
        'md':   '12px',
        'lg':   '16px',
        'xl':   '24px',
        '2xl':  '32px',
        'full': '9999px',
      },

      // ── BOX SHADOW ────────────────────────────────────────────────────────────
      boxShadow: {
        // Generic utility shadows
        'soft':         '0 2px 8px rgba(0,0,0,0.08)',
        'medium':       '0 4px 16px rgba(0,0,0,0.12)',
        'strong':       '0 8px 24px rgba(0,0,0,0.16)',
        'coral-tinted': '0 4px 12px rgba(255,107,107,0.2)',

        // Pairzy brand shadows (colored — signature aesthetic)
        'card':              '0 6px 0 0 #1A2499',
        'card-hover':        '0 8px 0 0 #1A2499, 0 12px 16px 0 rgba(61,79,224,0.25)',
        'card-matched':      '0 6px 0 0 #0D8F63, 0 10px 20px 2px rgba(34,217,160,0.35)',
        'card-pressed':      '0 2px 0 0 #1A2499',
        'btn-primary':       '0 5px 0 0 #B33A14',
        'btn-secondary':     '0 5px 0 0 #1A2499',
        'panel':             '0 8px 32px 0 rgba(28,22,64,0.12), 0 2px 8px 0 rgba(28,22,64,0.06)',
        'celebration-glow':  '0 0 32px 8px rgba(255,213,62,0.6), 0 0 64px 16px rgba(249,107,63,0.3)',
      },

      // ── TRANSITION DURATION ───────────────────────────────────────────────────
      transitionDuration: {
        'quick':       '200ms',
        'DEFAULT':     '300ms',
        'slow':        '400ms',
        'celebration': '800ms',
      },

      // ── TRANSITION TIMING FUNCTION ────────────────────────────────────────────
      transitionTimingFunction: {
        'easeOut':   'cubic-bezier(0, 0, 0.2, 1)',
        'easeInOut': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'spring':    'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },

  plugins: [],
};
