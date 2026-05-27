let ctx = null
let masterGain = null

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    masterGain = ctx.createGain()
    masterGain.gain.value = 0.8
    masterGain.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return { ctx, masterGain }
}

function tone(freq, duration, { type = 'sine', gain = 0.35, endGain = 0.001, delay = 0 } = {}) {
  try {
    const { ctx: c, masterGain: mg } = getCtx()
    const t = c.currentTime + delay
    const osc = c.createOscillator()
    const g = c.createGain()
    osc.type = type
    osc.frequency.value = freq
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(endGain, t + duration)
    osc.connect(g)
    g.connect(mg)
    osc.start(t)
    osc.stop(t + duration + 0.01)
  } catch (_) {}
}

const sounds = {
  flip()      { tone(420, 0.08, { gain: 0.25 }) },
  match()     {
    tone(523, 0.25, { gain: 0.3 })
    tone(659, 0.25, { gain: 0.25, delay: 0.07 })
    tone(784, 0.3,  { gain: 0.2,  delay: 0.14 })
  },
  mismatch()  {
    try {
      const { ctx: c, masterGain: mg } = getCtx()
      const osc = c.createOscillator()
      const g = c.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(320, c.currentTime)
      osc.frequency.exponentialRampToValueAtTime(180, c.currentTime + 0.18)
      g.gain.setValueAtTime(0.28, c.currentTime)
      g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.18)
      osc.connect(g)
      g.connect(mg)
      osc.start(c.currentTime)
      osc.stop(c.currentTime + 0.2)
    } catch (_) {}
  },
  win()       {
    [523, 659, 784, 1047].forEach((freq, i) => {
      tone(freq, 0.45, { gain: 0.3 - i * 0.04, delay: i * 0.14 })
    })
  },
}

export function play(sound) {
  if (sounds[sound]) sounds[sound]()
}

export function setVolume(level) {
  try {
    const { masterGain: mg } = getCtx()
    mg.gain.value = Math.max(0, Math.min(1, level / 100))
  } catch (_) {}
}

export function resume() {
  if (ctx?.state === 'suspended') ctx.resume()
}
