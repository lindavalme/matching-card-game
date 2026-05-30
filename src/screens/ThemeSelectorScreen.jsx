import { motion } from 'framer-motion'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { nanaboobooTheme, ourFamilyTheme } from '../config/themes.js'
import useImagePreloader from '../hooks/useImagePreloader.js'
import useDynamicThemeCards from '../hooks/useDynamicThemeCards.js'

function ThemeTile({ emoji, name, description, selected, disabled, onSelect }) {
  return (
    <button
      onClick={onSelect}
      disabled={disabled}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-4 text-left transition-all ${
        disabled
          ? 'border-border bg-charcoal-50 opacity-50 cursor-not-allowed'
          : selected
            ? 'border-primary'
            : 'border-border bg-white hover:border-charcoal-300'
      }`}
      style={(!disabled && selected) ? { backgroundColor: 'var(--color-primary-bg)' } : {}}
      aria-pressed={selected && !disabled}
    >
      <span className="text-4xl shrink-0" aria-hidden="true">{emoji}</span>
      <div className="flex-1 min-w-0">
        <p
          className="font-semibold"
          style={{
            fontFamily: 'var(--font-display)',
            color: disabled ? 'var(--color-text-tertiary)' : selected ? 'var(--color-primary-pressed)' : 'var(--color-text-primary)',
          }}
        >
          {name}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-tertiary)' }}
        >
          {description}
        </p>
      </div>
      {selected && !disabled && (
        <span className="text-sm font-bold shrink-0" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-primary)' }}>
          Selected ✓
        </span>
      )}
    </button>
  )
}

export default function ThemeSelectorScreen() {
  const { goBack } = useNavigationStore()
  const { currentThemeId, setTheme } = useGameStore()
  const { cards: nanaCards } = useDynamicThemeCards(nanaboobooTheme)
  const { cards: familyCards } = useDynamicThemeCards(ourFamilyTheme)
  useImagePreloader([...nanaCards, ...familyCards])

  function selectAndReturn(id) {
    setTheme(id)
    setTimeout(goBack, 350)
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
          Choose a Theme
        </h1>
      </header>

      <main className="flex-1 px-6 py-6 flex flex-col gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <ThemeTile
            emoji="🐾"
            name="Animals"
            description="🐶 🐱 🐰 🐻 🦊 🐼 🐸 🐯"
            selected={currentThemeId === 'animals'}
            onSelect={() => selectAndReturn('animals')}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <ThemeTile
            emoji="👧🏾"
            name="NaNaBooBoo"
            description="The wonderful faces of our NaNa-Na 🩷"
            selected={currentThemeId === 'nanabooboo'}
            onSelect={() => selectAndReturn('nanabooboo')}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <ThemeTile
            emoji="🥰"
            name="Our Family"
            description="L💖VE."
            selected={currentThemeId === 'ourfamily'}
            onSelect={() => selectAndReturn('ourfamily')}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <ThemeTile
            emoji="🍕"
            name="Yummy Food"
            description="🍕 🍔 🍟 🍦 🍩 🍪 🌮 🍎"
            selected={currentThemeId === 'food'}
            onSelect={() => selectAndReturn('food')}
          />
        </motion.div>
      </main>
    </div>
  )
}
