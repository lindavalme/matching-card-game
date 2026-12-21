import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { SpeedInsights } from "@vercel/speed-insights/react"
import { DARK_MODE_ENABLED } from './utils/flags.js'
import useNavigationStore from './store/navigationStore.js'
import useGameStore from './store/gameStore.js'
import HomeScreen from './screens/HomeScreen.jsx'
import GameBoard from './components/GameBoard.jsx'
import WinScreen from './screens/WinScreen.jsx'
import StickerBookScreen from './screens/StickerBookScreen.jsx'
import ThemeSelectorScreen from './screens/ThemeSelectorScreen.jsx'
import SettingsScreen from './screens/SettingsScreen.jsx'
import SplashScreen from './screens/SplashScreen.jsx'
import AboutPanel from './components/AboutPanel.jsx'

const SCREENS = {
  'home':           HomeScreen,
  'game':           GameBoard,
  'win':            WinScreen,
  'stickers':       StickerBookScreen,
  'theme-selector': ThemeSelectorScreen,
  'settings':       SettingsScreen,
}

export default function App() {
  const { currentScreen } = useNavigationStore()
  const { settings } = useGameStore()
  const Screen = SCREENS[currentScreen] ?? HomeScreen
  const [splashDone, setSplashDone] = useState(false)
  const finishSplash = useCallback(() => setSplashDone(true), [])
  const frameRef = useRef(null)

  useEffect(() => {
    if (DARK_MODE_ENABLED) {
      document.documentElement.setAttribute('data-theme', settings.darkMode ? 'dark' : 'light')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
  }, [settings.darkMode])

  return (
    <MotionConfig reducedMotion={settings.animations ? 'user' : 'always'}>
      {/* Phones get the app full screen. Wide screens add a short intro beside it. */}
      <div className="app-stage">
        <AboutPanel />
        <div className="app-frame" ref={frameRef}>
          <AnimatePresence mode="wait" onExitComplete={() => frameRef.current?.scrollTo(0, 0)}>
            {!splashDone ? (
              <SplashScreen key="splash" onComplete={finishSplash} />
            ) : (
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.18 }}
                className="h-full"
              >
                <Screen />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <SpeedInsights />
    </MotionConfig>
  )
}
