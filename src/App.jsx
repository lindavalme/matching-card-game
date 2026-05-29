import { useEffect } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import useNavigationStore from './store/navigationStore.js'
import useGameStore from './store/gameStore.js'
import HomeScreen from './screens/HomeScreen.jsx'
import GameBoard from './components/GameBoard.jsx'
import WinScreen from './screens/WinScreen.jsx'
import LeaderboardScreen from './screens/LeaderboardScreen.jsx'
import ThemeSelectorScreen from './screens/ThemeSelectorScreen.jsx'
import SettingsScreen from './screens/SettingsScreen.jsx'
import ColorPickerScreen from './screens/ColorPickerScreen.jsx'

const SCREENS = {
  'home':           HomeScreen,
  'game':           GameBoard,
  'win':            WinScreen,
  'leaderboard':    LeaderboardScreen,
  'theme-selector': ThemeSelectorScreen,
  'settings':       SettingsScreen,
  'color-picker':   ColorPickerScreen,
}

export default function App() {
  const { currentScreen } = useNavigationStore()
  const { settings, currentThemeId, customColors } = useGameStore()
  const Screen = SCREENS[currentScreen] ?? HomeScreen

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode)
  }, [settings.darkMode])

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', settings.highContrast ?? false)
  }, [settings.highContrast])

  useEffect(() => {
    const root = document.documentElement
    if (currentThemeId === 'custom' && customColors) {
      root.style.setProperty('--color-card-back',          customColors.secondary)
      root.style.setProperty('--color-card-active-border', customColors.primary)
    } else {
      root.style.removeProperty('--color-card-back')
      root.style.removeProperty('--color-card-active-border')
    }
  }, [currentThemeId, customColors])

  return (
    <MotionConfig reducedMotion={settings.animations ? 'never' : 'always'}>
      <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg-page)' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.18 }}
            className="min-h-screen"
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
