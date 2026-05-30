import { useState } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { generateCustomTheme } from '../config/themes.js'

const PRESETS = [
  { primary: '#F96B3F', secondary: '#3D4FE0', name: 'Classic'  },
  { primary: '#E91E8C', secondary: '#6B48FF', name: 'Berry'    },
  { primary: '#00BFA5', secondary: '#FF7043', name: 'Ocean'    },
  { primary: '#FFB300', secondary: '#2E7D32', name: 'Harvest'  },
  { primary: '#E53935', secondary: '#1A237E', name: 'Fire'     },
  { primary: '#7B1FA2', secondary: '#F06292', name: 'Dream'    },
  { primary: '#0288D1', secondary: '#F4511E', name: 'Sky'      },
  { primary: '#43A047', secondary: '#D81B60', name: 'Forest'   },
]

function PreviewCards({ primary, secondary }) {
  const shadowColor = secondary + '99'
  return (
    <div className="flex gap-5 justify-center py-2">
      {/* Card back */}
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl text-white font-bold select-none"
        style={{
          backgroundColor: secondary,
          boxShadow:        `0 6px 0 0 ${secondary}aa`,
        }}
        aria-label="Card back preview"
      >
        ?
      </div>
      {/* Card flipped */}
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl bg-white border-4 select-none"
        style={{ borderColor: primary }}
        aria-label="Card front preview"
      >
        🐶
      </div>
    </div>
  )
}

export default function ColorPickerScreen() {
  const { goBack } = useNavigationStore()
  const { customColors, setTheme } = useGameStore()

  const initial = customColors ?? PRESETS[0]
  const [primary,   setPrimary]   = useState(initial.primary)
  const [secondary, setSecondary] = useState(initial.secondary)
  const [advanced,  setAdvanced]  = useState(false)
  const [selected,  setSelected]  = useState(
    customColors
      ? PRESETS.findIndex(p => p.primary === customColors.primary && p.secondary === customColors.secondary)
      : 0
  )

  function applyPreset(i) {
    setSelected(i)
    setPrimary(PRESETS[i].primary)
    setSecondary(PRESETS[i].secondary)
  }

  function handleSave() {
    setTheme('custom', { primary, secondary })
    goBack()
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      {/* Header */}
      <header className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-default)' }}>
        <button
          onClick={goBack}
          className="w-11 h-11 flex items-center justify-center rounded-xl text-charcoal-400 hover:bg-charcoal-100 transition-colors text-xl"
          aria-label="Go back"
        >
          ←
        </button>
        <h1
          className="text-heading-md"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text-primary)' }}
        >
          Custom Colors 🎨
        </h1>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6 overflow-y-auto pb-24">
        {/* Live preview */}
        <section>
          <p
            className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Preview
          </p>
          <div className="bg-white rounded-2xl py-4 shadow-soft">
            <PreviewCards primary={primary} secondary={secondary} />
          </div>
        </section>

        {/* Preset swatches */}
        <section>
          <p
            className="text-xs font-semibold uppercase tracking-widest text-charcoal-400 mb-3"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Color Sets
          </p>
          <div className="grid grid-cols-4 gap-3">
            {PRESETS.map((preset, i) => (
              <motion.button
                key={preset.name}
                whileTap={{ scale: 0.92 }}
                onClick={() => applyPreset(i)}
                className={`flex flex-col items-center gap-1.5 p-2 rounded-2xl border-4 transition-all ${
                  selected === i ? 'border-charcoal-700' : 'border-transparent'
                }`}
                aria-label={preset.name}
                aria-pressed={selected === i}
              >
                {/* Two-tone swatch */}
                <div className="w-12 h-12 rounded-xl overflow-hidden">
                  <div className="h-1/2 w-full" style={{ backgroundColor: preset.primary }} />
                  <div className="h-1/2 w-full" style={{ backgroundColor: preset.secondary }} />
                </div>
                <span
                  className="text-xs text-charcoal-500 leading-none text-center"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {preset.name}
                </span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* Advanced section */}
        <section>
          <button
            onClick={() => setAdvanced(v => !v)}
            className="flex items-center gap-2 text-sm text-charcoal-400 hover:text-charcoal-600 transition-colors"
            style={{ fontFamily: 'var(--font-body)' }}
            aria-expanded={advanced}
          >
            <span>Advanced</span>
            <span className="transition-transform duration-200" style={{ transform: advanced ? 'rotate(180deg)' : 'none' }}>▾</span>
          </button>

          {advanced && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 bg-white rounded-2xl px-4 py-4 space-y-4 shadow-soft overflow-hidden"
            >
              <div className="flex items-center gap-4">
                <label className="text-sm text-charcoal-600 w-24 shrink-0" style={{ fontFamily: 'var(--font-body)' }}>
                  Primary
                </label>
                <input
                  type="color"
                  value={primary}
                  onChange={e => { setPrimary(e.target.value); setSelected(-1) }}
                  className="w-10 h-10 rounded-lg border-2 border-border cursor-pointer"
                  aria-label="Primary color"
                />
                <input
                  type="text"
                  value={primary}
                  onChange={e => { if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) { setPrimary(e.target.value); setSelected(-1) } }}
                  className="flex-1 border-2 border-border rounded-lg px-3 py-2 text-sm font-mono text-charcoal-700"
                  maxLength={7}
                  aria-label="Primary color hex"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm text-charcoal-600 w-24 shrink-0" style={{ fontFamily: 'var(--font-body)' }}>
                  Secondary
                </label>
                <input
                  type="color"
                  value={secondary}
                  onChange={e => { setSecondary(e.target.value); setSelected(-1) }}
                  className="w-10 h-10 rounded-lg border-2 border-border cursor-pointer"
                  aria-label="Secondary color"
                />
                <input
                  type="text"
                  value={secondary}
                  onChange={e => { if (/^#[0-9a-fA-F]{0,6}$/.test(e.target.value)) { setSecondary(e.target.value); setSelected(-1) } }}
                  className="flex-1 border-2 border-border rounded-lg px-3 py-2 text-sm font-mono text-charcoal-700"
                  maxLength={7}
                  aria-label="Secondary color hex"
                />
              </div>
            </motion.div>
          )}
        </section>
      </main>

      {/* Save button — fixed to bottom */}
      <div className="fixed bottom-0 left-0 right-0 px-6 pb-6 pt-3 bg-gradient-to-t from-cream-100 to-transparent">
        <button
          onClick={handleSave}
          className="w-full py-5 bg-primary text-white rounded-2xl text-xl font-bold shadow-btn-primary"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Save Theme
        </button>
      </div>
    </div>
  )
}
