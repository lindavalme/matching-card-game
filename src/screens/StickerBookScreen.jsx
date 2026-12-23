import { ArrowClockwiseIcon, ArrowCounterClockwiseIcon, ArrowLeftIcon, LockIcon, MinusIcon, PlusIcon, TrayIcon } from '@phosphor-icons/react'
import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import useNavigationStore from '../store/navigationStore.js'
import useGameStore from '../store/gameStore.js'
import { SCENES, DEFAULT_SCENE_ID, SCALE_STEP, TURN_STEP, getScene, isSceneUnlocked, tiltFor } from '../utils/stickers.js'
import { play } from '../utils/audioManager.js'
import { vibrate, HAPTIC } from '../utils/hapticManager.js'
import { cardName } from '../components/ui/cardArt.jsx'
import IconButton from '../components/ui/IconButton.jsx'
import Sticker from '../components/ui/Sticker.jsx'
import SceneArt from '../components/ui/sceneArt.jsx'

// While a finger drags a sticker it floats this far above the fingertip, so the finger doesn't hide it
const LIFT = 0.55
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n))
const scaleOf = s => s.scale ?? 1
const rotOf = s => s.rot ?? tiltFor(s.uid)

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

function ToolButton({ label, icon, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
      title={label}
      className="flex items-center justify-center"
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        fontSize: 22,
        color: 'var(--text-primary)',
        backgroundColor: 'var(--bg-surface-alt)',
      }}
    >
      {icon}
    </motion.button>
  )
}

export default function StickerBookScreen() {
  const { goBack } = useNavigationStore()
  const { stickers, totalWins, currentSceneId, setScene, placeSticker, moveSticker, adjustSticker, returnSticker } = useGameStore()

  const requested = getScene(currentSceneId)
  const scene = isSceneUnlocked(requested, totalWins) ? requested : getScene(DEFAULT_SCENE_ID)

  const rootRef = useRef(null)
  const canvasRef = useRef(null)
  const sizeRef = useRef(72)
  const dragInfo = useRef(null)        // the drag or pinch in progress, if any
  const startRef = useRef(null)        // starts tracking a pointer (set up below)
  const suppressClick = useRef(false)  // a drop is not also a tap
  const [drag, setDrag] = useState(null)
  const [selectedUid, setSelectedUid] = useState(null)
  const [stickerSize, setStickerSize] = useState(72)

  const placed = stickers.filter(s => s.scene === scene.id)
  const inTray = stickers.filter(s => s.scene === null).reverse()   // newest first
  const selected = placed.find(s => s.uid === selectedUid) ?? null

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

  // Pointer dragging: from the tray onto the page, around the page, and back to the tray.
  // A second finger on a sticker already being held turns and resizes it instead.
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

    function pinchFrom(info) {
      const dx = info.p2.x - info.p1.x
      const dy = info.p2.y - info.p1.y
      return { dist: Math.hypot(dx, dy) || 1, angle: Math.atan2(dy, dx) * 180 / Math.PI }
    }

    function onMove(e) {
      const info = dragInfo.current
      if (!info) return

      // Two fingers: size follows how far apart they are, angle follows how they twist
      if (info.pinch) {
        if (e.pointerId === info.id) info.p1 = { x: e.clientX, y: e.clientY }
        else if (e.pointerId === info.pinch.id2) info.p2 = { x: e.clientX, y: e.clientY }
        else return
        const now = pinchFrom(info)
        useGameStore.getState().adjustSticker(info.sticker.uid, {
          scale: info.pinch.scale * (now.dist / info.pinch.dist),
          rot: info.pinch.rot + (now.angle - info.pinch.angle),
        })
        return
      }

      if (e.pointerId !== info.id) return
      info.p1 = { x: e.clientX, y: e.clientY }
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
        sound('flip')
      }
      const root = rootRef.current.getBoundingClientRect()
      const point = ghostPoint(e, info)
      setDrag({
        sticker: info.sticker,
        from: info.from,
        size: info.size,
        rot: info.from === 'scene' ? rotOf(info.sticker) : 5,
        x: point.x - root.left,
        y: point.y - root.top,
        inside: insideCanvas(point),
      })
    }

    function onUp(e) {
      const info = dragInfo.current
      if (!info) return
      if (info.pinch) {
        // Lifting either finger ends the pinch
        if (e.pointerId !== info.id && e.pointerId !== info.pinch.id2) return
        suppressClick.current = true
        setTimeout(() => { suppressClick.current = false }, 0)
        setSelectedUid(info.sticker.uid)
        stop()
        return
      }
      if (e.pointerId !== info.id) return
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
          setSelectedUid(info.sticker.uid)
          sound('pop')
          buzz()
        } else if (info.from === 'scene') {
          giveBack(info.sticker.uid)
          setSelectedUid(null)
          sound('pop')
        }
      }
      setDrag(null)
      stop()
    }

    function onCancel(e) {
      const info = dragInfo.current
      if (!info) return
      if (e.pointerId !== info.id && e.pointerId !== info.pinch?.id2) return
      setDrag(null)
      stop()
    }

    startRef.current = (e, sticker, from) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return

      // A second finger on the sticker already being moved: switch to resize and turn
      const current = dragInfo.current
      if (current) {
        const sameSticker = current.sticker.uid === sticker.uid && current.from === 'scene' && from === 'scene'
        if (sameSticker && !current.pinch && e.pointerType !== 'mouse') {
          current.p2 = { x: e.clientX, y: e.clientY }
          const now = pinchFrom(current)
          const latest = useGameStore.getState().stickers.find(st => st.uid === sticker.uid) ?? sticker
          current.pinch = { id2: e.pointerId, dist: now.dist, angle: now.angle, scale: scaleOf(latest), rot: rotOf(latest) }
          current.active = false
          setDrag(null)
          setSelectedUid(sticker.uid)
        }
        return
      }

      const latest = useGameStore.getState().stickers.find(st => st.uid === sticker.uid) ?? sticker
      dragInfo.current = {
        sticker, from, id: e.pointerId, type: e.pointerType,
        startX: e.clientX, startY: e.clientY, p1: { x: e.clientX, y: e.clientY },
        active: false, size: sizeRef.current * (from === 'scene' ? scaleOf(latest) : 1),
      }
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', onUp)
      window.addEventListener('pointercancel', onCancel)
    }

    return stop
  }, [])

  // The toolbar goes away when its sticker leaves the page or the scene changes
  useEffect(() => {
    if (selectedUid && !placed.some(s => s.uid === selectedUid)) setSelectedUid(null)
  }, [selectedUid, placed])

  // A tap (or Enter on the keyboard) puts a tray sticker somewhere in the middle of the page
  function placeNearMiddle(sticker) {
    if (suppressClick.current) return
    placeSticker(sticker.uid, scene.id, 0.3 + Math.random() * 0.4, 0.3 + Math.random() * 0.4)
    setSelectedUid(sticker.uid)
    if (useGameStore.getState().settings.soundEnabled) play('pop')
  }

  function resize(sticker, factor) {
    adjustSticker(sticker.uid, { scale: scaleOf(sticker) * factor })
    if (useGameStore.getState().settings.soundEnabled) play('flip')
  }

  function turn(sticker, degrees) {
    adjustSticker(sticker.uid, { rot: rotOf(sticker) + degrees })
    if (useGameStore.getState().settings.soundEnabled) play('flip')
  }

  function putBack(sticker) {
    returnSticker(sticker.uid)
    setSelectedUid(null)
    if (useGameStore.getState().settings.soundEnabled) play('pop')
  }

  function onPlacedKeyDown(e, sticker) {
    const step = 0.04
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    if (moves[e.key]) {
      e.preventDefault()
      const [dx, dy] = moves[e.key]
      moveSticker(sticker.uid, clamp(sticker.x + dx, 0.1, 0.9), clamp(sticker.y + dy, 0.08, 0.92))
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault()
      resize(sticker, SCALE_STEP)
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault()
      resize(sticker, 1 / SCALE_STEP)
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault()
      turn(sticker, e.shiftKey ? -TURN_STEP : TURN_STEP)
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault()
      putBack(sticker)
    }
  }

  const backToTray = drag?.from === 'scene' && !drag.inside
  const noStickers = stickers.length === 0
  const toolbarOnTop = selected && selected.y > 0.7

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
        onClick={e => { if (!e.target.closest('button')) setSelectedUid(null) }}
        className="relative flex-1 overflow-hidden"
        style={{ minHeight: 260, borderRadius: 'var(--radius-xl)', border: '3px solid var(--border-surface)' }}
      >
        <SceneArt id={scene.id} className="absolute inset-0" />
        {placed.map(s => {
          const size = stickerSize * scaleOf(s)
          const isSelected = s.uid === selectedUid
          return (
            <motion.button
              key={s.uid}
              onPointerDown={e => startRef.current?.(e, s, 'scene')}
              onKeyDown={e => onPlacedKeyDown(e, s)}
              onClick={() => { if (!suppressClick.current) setSelectedUid(s.uid) }}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: drag?.sticker.uid === s.uid ? 0 : 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
              aria-pressed={isSelected}
              aria-label={`${cardName(s.face)} sticker on the page. Drag it to move it. Arrow keys move it, plus and minus resize it, R turns it, Delete puts it back in the tray`}
              className="absolute"
              style={{
                left: `${s.x * 100}%`,
                top: `${s.y * 100}%`,
                width: size,
                height: size,
                marginLeft: -size / 2,
                marginTop: -size / 2,
                rotate: rotOf(s),
                zIndex: isSelected ? 2 : 1,
                touchAction: 'none',
                cursor: 'grab',
                borderRadius: size * 0.3,
                outline: isSelected ? '3px dashed var(--color-amber-500)' : 'none',
                outlineOffset: 4,
                WebkitTouchCallout: 'none',
              }}
            >
              <Sticker face={s.face} gold={s.gold} size={size} />
            </motion.button>
          )
        })}

        {selected && (
          <div
            role="toolbar"
            aria-label={`Change the ${cardName(selected.face)} sticker`}
            className="absolute flex items-center gap-1.5 p-1.5"
            style={{
              left: '50%',
              transform: 'translateX(-50%)',
              [toolbarOnTop ? 'top' : 'bottom']: 10,
              zIndex: 5,
              borderRadius: 999,
              backgroundColor: 'var(--bg-surface)',
              border: '2px solid var(--border-surface)',
              boxShadow: '0 4px 0 rgba(0,0,0,0.12)',
            }}
          >
            <ToolButton label="Make it smaller" icon={<MinusIcon weight="bold" />} onClick={() => resize(selected, 1 / SCALE_STEP)} />
            <ToolButton label="Make it bigger" icon={<PlusIcon weight="bold" />} onClick={() => resize(selected, SCALE_STEP)} />
            <ToolButton label="Turn it left" icon={<ArrowCounterClockwiseIcon weight="bold" />} onClick={() => turn(selected, -TURN_STEP)} />
            <ToolButton label="Turn it right" icon={<ArrowClockwiseIcon weight="bold" />} onClick={() => turn(selected, TURN_STEP)} />
            <ToolButton label="Put it back in the tray" icon={<TrayIcon weight="fill" />} onClick={() => putBack(selected)} />
          </div>
        )}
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
          <motion.div initial={{ scale: 1, rotate: drag.rot }} animate={{ scale: 1.12, rotate: drag.rot + 4 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
            <Sticker face={drag.sticker.face} gold={drag.sticker.gold} size={drag.size} lifted />
          </motion.div>
        </div>
      )}
    </div>
  )
}
