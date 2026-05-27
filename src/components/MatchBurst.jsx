import { useEffect, useRef } from 'react'

const CARD_SIZE = 96
const CARD_GAP  = 16

function getCardCenter(gridRef, index, cols) {
  if (!gridRef.current) return { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  const rect = gridRef.current.getBoundingClientRect()
  const row = Math.floor(index / cols)
  const col = index % cols
  return {
    x: rect.left + col * (CARD_SIZE + CARD_GAP) + CARD_SIZE / 2,
    y: rect.top  + row * (CARD_SIZE + CARD_GAP) + CARD_SIZE / 2,
  }
}

export default function MatchBurst({ indices, cols, gridRef, colors, onDone }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onDone?.()
      return
    }

    const canvas = canvasRef.current
    if (!canvas) return
    canvas.width  = window.innerWidth
    canvas.height = window.innerHeight

    const [i1, i2] = indices
    const c1 = getCardCenter(gridRef, i1, cols)
    const c2 = getCardCenter(gridRef, i2, cols)
    const cx = (c1.x + c2.x) / 2
    const cy = (c1.y + c2.y) / 2

    const ctx = canvas.getContext('2d')
    const particles = Array.from({ length: 40 }, () => {
      const angle = Math.random() * Math.PI * 2
      const speed = 2 + Math.random() * 4
      return {
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        gravity: 0.18,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: 35 + Math.floor(Math.random() * 20),
      }
    })

    let rafId
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let alive = 0
      for (const p of particles) {
        p.x  += p.vx
        p.y  += p.vy
        p.vy += p.gravity
        p.rotation += p.rotSpeed
        p.life++
        if (p.life >= p.maxLife) continue
        alive++
        const alpha = 1 - p.life / p.maxLife
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }
      if (alive > 0) {
        rafId = requestAnimationFrame(tick)
      } else {
        onDone?.()
      }
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 40,
      }}
      aria-hidden="true"
    />
  )
}
