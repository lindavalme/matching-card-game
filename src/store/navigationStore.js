import { create } from 'zustand'

const useNavigationStore = create((set) => ({
  currentScreen: 'home',
  screenParams:  {},
  history:       ['home'],

  navigate(screen, params = {}) {
    set(state => ({
      currentScreen: screen,
      screenParams:  params,
      history:       [...state.history, screen],
    }))
  },

  // Navigate and reset history to home → screen (used for restart/loop flows)
  navigateFresh(screen, params = {}) {
    set({
      currentScreen: screen,
      screenParams:  params,
      history:       ['home', screen],
    })
  },

  goBack() {
    set(state => {
      const newHistory = state.history.slice(0, -1)
      const prev = newHistory[newHistory.length - 1] ?? 'home'
      return { currentScreen: prev, screenParams: {}, history: newHistory }
    })
  },
}))

export default useNavigationStore
