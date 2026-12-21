import { ArrowLeftIcon, GearSixIcon, PaletteIcon, PawPrintIcon, StickerIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import Sticker from '../../components/ui/Sticker.jsx'
import IconButton from '../../components/ui/IconButton.jsx'
import CTAButton from '../../components/ui/CTAButton.jsx'
import SecondaryButton from '../../components/ui/SecondaryButton.jsx'
import HUDPill from '../../components/ui/HUDPill.jsx'
import SegmentedControl from '../../components/ui/SegmentedControl.jsx'
import Toggle from '../../components/ui/Toggle.jsx'

export default { title: 'Components/UI Kit' }

export const Buttons = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}>
    <CTAButton onClick={() => {}}>Play! <PawPrintIcon weight="fill" /></CTAButton>
    <SecondaryButton onClick={() => {}} icon={<PaletteIcon weight="fill" />}>Change theme</SecondaryButton>
    <div style={{ display: 'flex', gap: 8 }}>
      <IconButton icon={<ArrowLeftIcon weight="bold" />} aria-label="Back" onClick={() => {}} />
      <IconButton icon={<StickerIcon weight="fill" />} aria-label="Sticker book" onClick={() => {}} />
      <IconButton icon={<GearSixIcon weight="fill" />} aria-label="Settings" onClick={() => {}} />
    </div>
  </div>
)

export const HUDPills = () => (
  <div style={{ display: 'flex', gap: 8 }}>
    <HUDPill label="MOVES" value="12" />
    <HUDPill label="TIME"  value="0:42" />
  </div>
)

export const SegControl = () => {
  const [val, setVal] = useState('easy')
  return (
    <div style={{ maxWidth: 360 }}>
      <SegmentedControl
        options={[
          { value: 'easy',    label: 'Baby 🐻' },
          { value: 'hard',    label: 'Mama 🐻' },
          { value: 'hardest', label: 'Papa 🐻' },
        ]}
        value={val}
        onChange={setVal}
      />
    </div>
  )
}
SegControl.storyName = 'Segmented Control'

export const Stickers = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <Sticker face="dog" size={88} />
    <Sticker face="rocket" size={88} />
    <Sticker face="pizza" gold size={88} />
    <Sticker face="elephant" size={88} lifted />
  </div>
)

export const Toggles = () => {
  const [on, setOn] = useState(true)
  const [off, setOff] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Toggle id="on-ex" checked={on} onChange={setOn} />
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text-primary)' }}>
          Sound effects (on)
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Toggle id="off-ex" checked={off} onChange={setOff} />
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text-primary)' }}>
          Dark mode (off)
        </span>
      </div>
    </div>
  )
}
