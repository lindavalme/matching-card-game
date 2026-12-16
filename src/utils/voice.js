// Spoken cues. Each line is a recorded clip in public/voice (made by
// scripts/generate-voice.py). A line with no clip, or one that fails to load,
// is read by the browser's built-in speech instead.
// Everything here is optional: if neither works, the game stays quiet.
import { getCtx } from './audioManager.js'

const PRAISE = ['Yay!', 'You found it!', 'Great job!', 'Hooray!', 'Well done!']

// Higher-quality voices say so in their name or id ("Ava (Premium)",
// "com.apple.voice.enhanced...", "Microsoft Aria Online (Natural)").
const HIGH_QUALITY = /premium|enhanced|natural|neural/i
const PREFERRED = /samantha|karen|moira|tessa|google us english|zira|female/i

let praiseIndex = 0

// Quality matters most, then a known friendly voice, then US English.
function scoreVoice(v) {
  const label = `${v.name} ${v.voiceURI}`
  return (HIGH_QUALITY.test(label) ? 4 : 0)
    + (PREFERRED.test(v.name) ? 2 : 0)
    + (v.lang.replace('_', '-').toLowerCase() === 'en-us' ? 1 : 0)
}

function pickVoice(synth) {
  const voices = synth.getVoices().filter(v => v.lang?.toLowerCase().startsWith('en'))
  return voices.sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] ?? null
}

/** Whether the player's settings allow speech right now. */
export function voiceOn(settings) {
  return !!settings?.soundEnabled && settings?.voiceEnabled !== false
}

function speakWithBrowser(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    const synth = window.speechSynthesis
    const u = new SpeechSynthesisUtterance(text)
    const voice = pickVoice(synth)
    if (voice) { u.voice = voice; u.lang = voice.lang } else { u.lang = 'en-US' }
    u.rate = 0.85   // slower than normal speech, easier for little ears
    u.pitch = 1.15
    synth.speak(u)
  } catch (_) {}
}

/** "Where is the other dog?" -> "where-is-the-other-dog" */
export function clipName(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const clips = new Map()

function loadClip(name) {
  if (!clips.has(name)) {
    const clip = fetch(`/voice/${name}.mp3`)
      .then(res => {
        if (!res.ok) throw new Error(`No clip: ${name}`)
        return res.arrayBuffer()
      })
      .then(data => getCtx().ctx.decodeAudioData(data))
    clip.catch(() => clips.delete(name))   // try again next time
    clips.set(name, clip)
  }
  return clips.get(name)
}

let queue = Promise.resolve()
let generation = 0   // goes up on every interrupt, so older lines are dropped
let playing = null

async function say(text, ownGeneration) {
  if (ownGeneration !== generation) return
  try {
    const buffer = await loadClip(clipName(text))
    if (ownGeneration !== generation) return
    const { ctx } = getCtx()
    await new Promise(resolve => {
      playing = ctx.createBufferSource()
      playing.buffer = buffer
      playing.onended = resolve
      playing.connect(ctx.destination)
      playing.start()
    })
  } catch (_) {
    if (ownGeneration === generation) speakWithBrowser(text)
  }
}

export function stopSpeaking() {
  generation++
  queue = Promise.resolve()
  try { playing?.stop() } catch (_) {}
  try { window.speechSynthesis?.cancel() } catch (_) {}
}

/** Says a line now, or after the current one when `interrupt` is false. */
export function speak(text, { interrupt = true } = {}) {
  if (interrupt) stopSpeaking()
  const ownGeneration = generation
  queue = queue.then(() => say(text, ownGeneration))
}

export function nextPraise() {
  praiseIndex = (praiseIndex + 1) % PRAISE.length
  return PRAISE[praiseIndex]
}
