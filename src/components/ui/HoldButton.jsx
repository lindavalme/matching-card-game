import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'

const HINT_TEXT = 'Grown-ups: press and hold'
const HINT_MS = 2000
const HINT_WIDTH = 230
const RING_GAP = 5
const EDGE = 12

/** Where the button is on screen, kept inside the app frame for the hint. */
function measure(button) {
  const rect = button.getBoundingClientRect()
  const frame = (button.closest('.app-frame') ?? document.documentElement).getBoundingClientRect()
  const centered = rect.left + rect.width / 2 - HINT_WIDTH / 2
  return {
    rect,
    radius: parseFloat(getComputedStyle(button).borderTopLeftRadius) || 0,
    hintLeft: Math.max(frame.left + EDGE, Math.min(centered, frame.right - HINT_WIDTH - EDGE)),
    // Above the finger, unless the button is at the top of the screen
    below: rect.top - frame.top < 80,
  }
}

/**
 * Press-and-hold "grown-ups" button, so a toddler can't leave a game or open
 * Settings by accident. A ring fills around the button while it is held, and a
 * quick tap shows how to use it. Keyboard and screen reader activation works
 * right away.
 *
 * The ring and hint are drawn in a portal so scroll containers can't clip them.
 */
export default function HoldButton({ children, onActivate, holdMs = 900, className = '', style, 'aria-label': ariaLabel }) {
  const [holding, setHolding] = useState(false)
  const [hint, setHint] = useState(false)
  const [spot, setSpot] = useState(null)
  const timerRef = useRef(null)
  const hintTimerRef = useRef(null)

  useEffect(() => () => {
    clearTimeout(timerRef.current)
    clearTimeout(hintTimerRef.current)
  }, [])

  function start(e) {
    if (e.button !== 0) return
    clearTimeout(timerRef.current)
    clearTimeout(hintTimerRef.current)
    setHint(false)
    setSpot(measure(e.currentTarget))
    setHolding(true)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      setHolding(false)
      onActivate()
    }, holdMs)
  }

  // Sliding off or scrolling cancels quietly
  function cancel() {
    clearTimeout(timerRef.current)
    timerRef.current = null
    setHolding(false)
  }

  // Letting go too soon shows the hint
  function release() {
    if (!timerRef.current) return
    cancel()
    setHint(true)
    hintTimerRef.current = setTimeout(() => setHint(false), HINT_MS)
  }

  return (
    <>
      <motion.button
        type="button"
        aria-label={ariaLabel}
        onPointerDown={start}
        onPointerUp={release}
        onPointerLeave={cancel}
        onPointerCancel={cancel}
        onContextMenu={e => e.preventDefault()}
        // detail is 0 when the click comes from the keyboard or a screen reader
        onClick={e => { if (e.detail === 0) onActivate() }}
        // MotionConfig in App.jsx drops the wiggle when animations are off
        animate={{ rotate: hint ? [0, -8, 8, -5, 5, 0] : 0 }}
        transition={{ duration: 0.4 }}
        className={`flex items-center justify-center gap-2 select-none ${className}`}
        style={{ WebkitTouchCallout: 'none', ...style }}
      >
        {children}
      </motion.button>

      {createPortal(
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1000 }}>
          {holding && (
            <svg
              aria-hidden="true"
              className="fixed overflow-visible"
              style={{
                left: spot.rect.left - RING_GAP,
                top: spot.rect.top - RING_GAP,
                width: spot.rect.width + RING_GAP * 2,
                height: spot.rect.height + RING_GAP * 2,
              }}
            >
              <motion.rect
                width="100%"
                height="100%"
                rx={spot.radius + RING_GAP}
                fill="none"
                stroke="var(--toggle-on)"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: holdMs / 1000, ease: 'linear' }}
              />
            </svg>
          )}
          <div role="status">
            <AnimatePresence>
              {hint && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed text-center text-sm px-3 py-2"
                  style={{
                    left: spot.hintLeft,
                    width: HINT_WIDTH,
                    ...(spot.below
                      ? { top: spot.rect.bottom + 10 }
                      : { bottom: window.innerHeight - spot.rect.top + 10 }),
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-app)',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  {HINT_TEXT}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}
