import { useRef, useEffect } from 'react'

export default function ParticleCanvas({ colors }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const canvas = canvasRef.current
    const ctx    = canvas.getContext('2d')
    let particles = []
    let rafId

    function resize() {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resize()

    // Initial burst from top-center
    emitBurst(canvas.width / 2, canvas.height * 0.2, 70)

    function emitBurst(x, y, count) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i / count) + (Math.random() - 0.5) * 1.2
        const speed = 3 + Math.random() * 9
        const life  = 90 + Math.floor(Math.random() * 70)
        particles.push({
          x, y,
          vx:       Math.cos(angle) * speed,
          vy:       Math.sin(angle) * speed - 6,
          gravity:  0.22,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.18,
          w:        6  + Math.random() * 7,
          h:        4  + Math.random() * 4,
          color:    colors[Math.floor(Math.random() * colors.length)],
          life,
          maxLife:  life,
        })
      }
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles = particles.filter(p => p.life > 0)

      for (const p of particles) {
        p.x  += p.vx
        p.y  += p.vy
        p.vy += p.gravity
        p.vx *= 0.98
        p.rotation += p.rotSpeed
        p.life--

        ctx.save()
        ctx.globalAlpha = p.life / p.maxLife
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }

      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(rafId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}
