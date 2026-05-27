import { useState } from 'react'
import GameBoard from './components/GameBoard.jsx'

export default function App() {
  // Phase 1: hardcoded to easy + playing. Home screen / routing added in Phase 2.
  const [difficulty] = useState('easy')

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg-page)' }}>
      <GameBoard difficulty={difficulty} />
    </div>
  )
}
