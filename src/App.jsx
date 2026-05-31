import { useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { SpeedInsights } from "@vercel/speed-insights/react"
import { DARK_MODE_ENABLED } from './utils/flags.js'
import useNavigationStore from './store/navigationStore.js'
import useGameStore from './store/gameStore.js'
import HomeScreen from './screens/HomeScreen.jsx'
import GameBoard from './components/GameBoard.jsx'
import WinScreen from './screens/WinScreen.jsx'
import LeaderboardScreen from './screens/LeaderboardScreen.jsx'
import ThemeSelectorScreen from './screens/ThemeSelectorScreen.jsx'
import SettingsScreen from './screens/SettingsScreen.jsx'
import ColorPickerScreen from './screens/ColorPickerScreen.jsx'
import SplashScreen from './screens/SplashScreen.jsx'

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
  const { settings } = useGameStore()
  const Screen = SCREENS[currentScreen] ?? HomeScreen
  const [splashDone, setSplashDone] = useState(false)

  useEffect(() => {
    if (DARK_MODE_ENABLED) {
      document.documentElement.setAttribute('data-theme', settings.darkMode ? 'dark' : 'light')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [settings.darkMode])

  return (
    <MotionConfig reducedMotion={settings.animations ? 'never' : 'always'}>
      <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-app)' }}>
        <AnimatePresence mode="wait">
          {!splashDone ? (
            <SplashScreen key="splash" onComplete={() => setSplashDone(true)} />
          ) : (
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
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
