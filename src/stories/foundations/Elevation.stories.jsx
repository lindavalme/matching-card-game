import { ConfettiIcon, PawPrintIcon } from '@phosphor-icons/react'
import CTAButton from '../../components/ui/CTAButton.jsx'

function CardExtrusion({ label, faceColor, baseColor, highlight, stroke }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 'var(--radius-card)',
          border: `var(--elevation-card-stroke) solid ${stroke}`,
          paddingBottom: 'var(--elevation-card)',
          backgroundColor: baseColor,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            flex: 1,
            borderRadius: 'var(--radius-card-inner)',
            backgroundColor: faceColor,
            borderTop: `2px solid ${highlight}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <span style={{ color: '#fff', fontSize: 22, fontFamily: 'var(--font-display)' }}>?</span>
        </div>
      </div>
      <span style={{ fontSize: 11, fontFamily: 'var(--font-label)', color: 'var(--text-secondary)' }}>
        {label}
      </span>
    </div>
  )
}

export default {
  title: 'Foundations/Elevation',
}

export const CardStates = () => (
  <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', padding: 8 }}>
    <CardExtrusion
      label="Face down"
      faceColor="var(--card-back-face)"
      baseColor="var(--card-back-base)"
      highlight="var(--card-back-highlight)"
      stroke="var(--card-back-stroke)"
    />
    <CardExtrusion
      label="Face up"
      faceColor="var(--card-faceup-face)"
      baseColor="var(--card-faceup-base)"
      highlight="var(--card-faceup-stroke)"
      stroke="var(--card-faceup-stroke)"
    />
    <CardExtrusion
      label="Matched"
      faceColor="var(--card-matched-bg)"
      baseColor="var(--card-matched-border)"
      highlight="transparent"
      stroke="var(--card-matched-border)"
    />
    <CardExtrusion
      label="Mismatch"
      faceColor="var(--card-miss-face)"
      baseColor="var(--card-miss-base)"
      highlight="var(--card-miss-highlight)"
      stroke="var(--card-miss-stroke)"
    />
  </div>
)

export const CTAButtonStory = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 320, padding: 8 }}>
    <CTAButton onClick={() => {}}>Play! <PawPrintIcon weight="fill" /></CTAButton>
    <CTAButton onClick={() => {}}>Play Again! <ConfettiIcon weight="fill" /></CTAButton>
    <CTAButton onClick={() => {}} disabled>Disabled</CTAButton>
  </div>
)
CTAButtonStory.storyName = 'CTA Button'
