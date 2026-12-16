import { CARD_ART } from './cardArt.jsx'

/**
 * The picture on a card. Known ids draw their illustration; anything else
 * (like the star icon on the splash screen) is shown as is.
 */
export default function CardFace({ id, size = '100%' }) {
  const entry = CARD_ART[id]
  if (!entry) return id
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      {entry.art}
    </svg>
  )
}
