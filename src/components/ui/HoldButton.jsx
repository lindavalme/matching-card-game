import { useEffect, useRef, useState } from 'react'

/**
 * Press-and-hold "grown-ups" button. A quick tap only shows a hint, so a
 * toddler can't leave a game or open Settings by accident. Keyboard and screen
 * reader activation works right away.
 */
export default function HoldButton({ children, onActivate, holdMs = 900, className = '', style, fill = 'var(--bg-surface-selected)', 'aria-label': ariaLabel }) {
  const [holding, setHolding] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  function start(e) {
    if (e.button !== 0) return
    clearTimeout(timerRef.current)
    setHolding(true)
    timerRef.current = setTimeout(() => {
      setHolding(false)
      onActivate()
    }, holdMs)
  }

  function cancel() {
    clearTimeout(timerRef.current)
    setHolding(false)
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onPointerDown={start}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onContextMenu={e => e.preventDefault()}
      // detail is 0 when the click comes from the keyboard or a screen reader
      onClick={e => { if (e.detail === 0) onActivate() }}
      className={`relative overflow-hidden flex items-center justify-center select-none ${className}`}
      style={{ WebkitTouchCallout: 'none', ...style }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: fill,
          transformOrigin: 'left',
          transform: `scaleX(${holding ? 1 : 0})`,
          transition: holding ? `transform ${holdMs}ms linear` : 'none',
        }}
      />
      <span className="relative flex items-center justify-center gap-2">{children}</span>
    </button>
  )
}
