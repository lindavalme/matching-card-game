import { ArrowLeftIcon, LockIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { SCENES, getScene, isSceneUnlocked, tiltFor, DEFAULT_SCENE_ID } from '../utils/stickers.js'
import { play } from '../utils/audioManager.js'
import { vibrate, HAPTIC } from '../utils/hapticManager.js'
import { cardName } from '../components/ui/cardArt.jsx'
import IconButton from '../components/ui/IconButton.jsx'
import Sticker from '../components/ui/Sticker.jsx'
import SceneArt from '../components/ui/sceneArt.jsx'

// While a finger drags a sticker it floats this far above the fingertip, so the finger doesn't hide it
const LIFT = 0.55
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))

function SceneChip({ scene, selected, unlocked, winsLeft, onSelect }) {
  return (
    <motion.button
      onClick={() => unlocked && onSelect(scene.id)}
      whileTap={{ scale: 0.94 }}
      aria-pressed={selected}
      aria-disabled={!unlocked}
      aria-label={unlocked ? `${scene.name} scene` : `${scene.name} scene, locked. Win ${winsLeft} more ${winsLeft === 1 ? 'game' : 'games'} to open it`}
      className="relative flex-1 overflow-hidden"
      style={{
        height: 56,
        borderRadius: 'var(--radius-md)',
        border: `3px solid ${selected ? 'var(--border-selected)' : 'var(--border-surface)'}`,
        boxShadow: selected ? '0 0 0 2px var(--bg-surface-selected)' : 'none',
      }}
    >
      <SceneArt id={scene.id} />
      {!unlocked && (
        <span
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ backgroundColor: 'rgba(40, 30, 20, 0.55)', color: '#fff', fontFamily: 'var(--font-display)' }}
        >
          <LockIcon weight="fill" size={18} />
          <span className="text-xxs leading-none mt-0.5">{winsLeft} more</span>
        </span>
      )}
    </motion.button>
  )
}

export default function StickerBookScreen() {
  const { goBack } = useNavigationStore()
  const { stickers, totalWins, currentSceneId, setScene, placeSticker, moveSticker, returnSticker } = useGameStore()

  const requested = getScene(currentSceneId)
  const scene = isSceneUnlocked(requested, totalWins) ? requested : getScene(DEFAULT_SCENE_ID)

  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const sizeRef = useRef(72)
  const dragInfo = useRef(null)        // the drag in progress, if any
  const startRef = useRef(null)        // starts tracking a pointer (set up below)
  const suppressClick = useRef(false)  // a drop is not also a tap
  const [drag, setDrag] = useState(null)
  const [stickerSize, setStickerSize] = useState(72)

  const placed = stickers.filter(s => s.scene === scene.id)
  const inTray = stickers.filter(s => s.scene === null).reverse()   // newest first

  // Stickers are about a quarter of the page width, whatever the screen
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const measure = () => {
      const size = clamp(Math.round(canvas.clientWidth * 0.25), 60, 120)
      sizeRef.current = size
      setStickerSize(size)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  // Pointer dragging: from the tray onto the page, around the page, and back to the tray
  useEffect(() => {
    const sound = name => { if (useGameStore.getState().settings.soundEnabled) play(name) }
    const buzz = () => { if (useGameStore.getState().settings.vibration) vibrate(HAPTIC.flip) }

    function ghostPoint(e, info) {
      const lift = info.type === 'mouse' ? 0 : info.size * LIFT
      return { x: e.clientX, y: e.clientY - lift }
    }

    function insideCanvas(point) {
      const r = canvasRef.current.getBoundingClientRect()
      return point.x >= r.left && point.x <= r.right && point.y >= r.top && point.y <= r.bottom
    }

    function stop() {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
      dragInfo.current = null
    }

    function onMove(e) {
      const info = dragInfo.current
      if (!info || e.pointerId !== info.id) return
      if (!info.active) {
        const dx = e.clientX - info.startX
        const dy = e.clientY - info.startY
        const dist = Math.hypot(dx, dy)
        // A sideways swipe on the tray scrolls it. Pulling up or down lifts the sticker.
        const begins = info.from === 'scene' ? dist > 3
          : info.type === 'mouse' ? dist > 4
          : Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)
        if (!begins) return
        info.active = true
        info.size = sizeRef.current
        sound('flip')
      }
      const root = rootRef.current.getBoundingClientRect()
      const point = ghostPoint(e, info)
      setDrag({
        sticker: info.sticker,
        from: info.from,
        size: info.size,
        x: point.x - root.left,
        y: point.y - root.top,
        inside: insideCanvas(point),
      })
    }

    function onUp(e) {
      const info = dragInfo.current
      if (!info || e.pointerId !== info.id) return
      if (info.active) {
        suppressClick.current = true
        setTimeout(() => { suppressClick.current = false }, 0)
        const point = ghostPoint(e, info)
        const { currentSceneId: sceneId, placeSticker: place, returnSticker: giveBack } = useGameStore.getState()
        if (insideCanvas(point)) {
          const r = canvasRef.current.getBoundingClientRect()
          place(
            info.sticker.uid,
            sceneId,
            clamp((point.x - r.left) / r.width, 0.1, 0.9),
            clamp((point.y - r.top) / r.height, 0.08, 0.92),
          )
          sound('pop')
          buzz()
        } else if (info.from === 'scene') {
          giveBack(info.sticker.uid)
          sound('pop')
        }
      }
      setDrag(null)
      stop()
    }

    function onCancel(e) {
      const info = dragInfo.current
      if (!info || e.pointerId !== info.id) return
      setDrag(null)
      stop()
    }

    startRef.current = (e, sticker, from) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      if (dragInfo.current) return
      dragInfo.current = {
        sticker, from, id: e.pointerId, type: e.pointerType,
        startX: e.clientX, startY: e.clientY, active: false, size: sizeRef.current,
      }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
    }

    return stop
  }, [])

  // A tap (or Enter on the keyboard) puts a tray sticker somewhere in the middle of the page
  function placeNearMiddle(sticker) {
    if (suppressClick.current) return
    placeSticker(sticker.uid, scene.id, 0.3 + Math.random() * 0.4, 0.3 + Math.random() * 0.4)
    if (useGameStore.getState().settings.soundEnabled) play('pop')
  }

  function onPlacedKeyDown(e, sticker) {
    const step = 0.04
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    if (moves[e.key]) {
      e.preventDefault()
      const [dx, dy] = moves[e.key]
      moveSticker(sticker.uid, clamp(sticker.x + dx, 0.1, 0.9), clamp(sticker.y + dy, 0.08, 0.92))
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      returnSticker(sticker.uid)
    }
  }

  const backToTray = drag?.from === 'scene' && !drag.inside
  const noStickers = stickers.length === 0

  return (
    <div
      ref={rootRef}
      className="relative min-h-full flex flex-col overflow-hidden"
      style={{ backgroundColor: 'var(--bg-app)', padding: 'var(--screen-padding-top) var(--screen-padding-x) var(--screen-padding-bottom)' }}
    >
      <header className="flex items-center gap-3 shrink-0 pb-3">
        <IconButton icon={<ArrowLeftIcon weight="bold" />} onClick={goBack} aria-label="Go back" />
        <h1 className="flex-1 text-heading" style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>
          My stickers
        </h1>
      </header>

      {/* Scenes */}
      <div className="flex gap-2 shrink-0 pb-3">
        {SCENES.map(s => (
          <SceneChip
            key={s.id}
            scene={s}
            selected={s.id === scene.id}
            unlocked={isSceneUnlocked(s, totalWins)}
            winsLeft={s.winsToUnlock - totalWins}
            onSelect={setScene}
          />
        ))}
      </div>

      {/* The page */}
      <div
        ref={canvasRef}
        role="group"
        aria-label={`${scene.name} scene`}
        className="relative flex-1 overflow-hidden"
        style={{ minHeight: 260, borderRadius: 'var(--radius-xl)', border: '3px solid var(--border-surface)' }}
      >
        <SceneArt id={scene.id} className="absolute inset-0" />
        {placed.map(s => (
          <motion.button
            key={s.uid}
            onPointerDown={e => startRef.current?.(e, s, 'scene')}
            onKeyDown={e => onPlacedKeyDown(e, s)}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: drag?.sticker.uid === s.uid ? 0 : 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 18 }}
            aria-label={`${cardName(s.face)} sticker on the page. Drag it to move it. Arrow keys move it and Delete puts it back in the tray`}
            className="absolute"
            style={{
              left: `${s.x * 100}%`,
              top: `${s.y * 100}%`,
              width: stickerSize,
              height: stickerSize,
              marginLeft: -stickerSize / 2,
              marginTop: -stickerSize / 2,
              rotate: tiltFor(s.uid),
              touchAction: 'none',
              cursor: 'grab',
              WebkitTouchCallout: 'none',
            }}
          >
            <Sticker face={s.face} gold={s.gold} size={stickerSize} />
          </motion.button>
        ))}
      </div>

      {/* The tray */}
      <div
        className="shrink-0 mt-3 flex items-center overflow-x-auto"
        style={{
          minHeight: 96,
          padding: '10px 12px',
          gap: 12,
          borderRadius: 'var(--radius-lg, 20px)',
          backgroundColor: 'var(--bg-surface-alt)',
          border: `3px ${backToTray ? 'solid' : 'dashed'} ${backToTray ? 'var(--border-selected)' : 'var(--border-surface)'}`,
        }}
        aria-label="Sticker tray"
      >
        {inTray.length === 0 ? (
          <p className="w-full text-center text-md" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-display)' }}>
            {noStickers ? 'Win a game to get a sticker!' : 'All your stickers are on the page!'}
          </p>
        ) : (
          inTray.map(s => (
            <button
              key={s.uid}
              onPointerDown={e => startRef.current?.(e, s, 'tray')}
              onClick={() => placeNearMiddle(s)}
              aria-label={`${cardName(s.face)} sticker${s.gold ? ', gold' : ''}, in your tray. Press to put it on the page`}
              className="shrink-0 select-none"
              style={{ touchAction: 'pan-x', opacity: drag?.sticker.uid === s.uid ? 0.3 : 1, cursor: 'grab', WebkitTouchCallout: 'none' }}
            >
              <Sticker face={s.face} gold={s.gold} size={72} />
            </button>
          ))
        )}
      </div>

      {/* The sticker being held */}
      {drag && (
        <div
          aria-hidden="true"
          className="absolute pointer-events-none z-50"
          style={{ left: drag.x - drag.size / 2, top: drag.y - drag.size / 2 }}
        >
          <motion.div initial={{ scale: 1 }} animate={{ scale: 1.15, rotate: 5 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            <Sticker face={drag.sticker.face} gold={drag.sticker.gold} size={drag.size} lifted />
          </motion.div>
        </div>
      )}
    </div>
  )
}
