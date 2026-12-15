import MiniCard from './MiniCard.jsx'

/** A matching pair and one face-down card, fanned out. The game in one picture. */
export default function CardFan({ face, width = 72 }) {
  const tilt = (deg, lift = 0) => ({ transform: `translateY(${lift}px) rotate(${deg}deg)` })
  return (
    <div className="flex items-start justify-center" style={{ height: width * 1.15 + 14 }} aria-hidden="true">
      <MiniCard face={face} width={width} style={{ ...tilt(-11, 10), marginRight: -width * 0.1 }} />
      <MiniCard width={width} style={{ ...tilt(0), position: 'relative', zIndex: 1 }} />
      <MiniCard face={face} width={width} style={{ ...tilt(11, 10), marginLeft: -width * 0.1 }} />
    </div>
  )
}
