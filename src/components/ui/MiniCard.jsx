import CardFace from './CardFace.jsx'

/** Small, non-interactive card. Shows a picture, or the "?" back. */
export default function MiniCard({ face, width = 48, style }) {
  return (
    <span
      aria-hidden="true"
      className="flex items-center justify-center shrink-0 select-none"
      style={{
        width,
        height: width * 1.15,
        borderRadius: width * 0.24,
        backgroundColor: face ? 'var(--card-faceup-face)' : 'var(--card-back-face)',
        border: `var(--elevation-card-stroke) solid ${face ? 'var(--card-faceup-stroke)' : 'var(--card-back-stroke)'}`,
        boxShadow: face ? 'inset 0 -4px var(--card-faceup-shadow)' : 'inset 0 -4px rgba(0,0,0,0.35)',
        fontFamily: 'var(--font-display)',
        fontSize: width * 0.55,
        lineHeight: 1,
        color: '#ffffff',
        ...style,
      }}
    >
      {face ? <CardFace id={face} size={width * 0.74} /> : '?'}
    </span>
  )
}
