// Spoken cues via the browser's built-in speech. No audio files, no network.
// Everything here is optional: if the browser has no voices, the game stays quiet.

const PRAISE = ['Yay!', 'You found it!', 'Great job!', 'Hooray!', 'Well done!']
const PREFERRED = /samantha|karen|moira|tessa|google us english|zira|female/i

let praiseIndex = 0

function pickVoice(synth) {
  const voices = synth.getVoices().filter(v => v.lang?.toLowerCase().startsWith('en'))
  return voices.find(v => PREFERRED.test(v.name)) ?? voices[0] ?? null
}

/** Whether the player's settings allow speech right now. */
export function voiceOn(settings) {
  return !!settings?.soundEnabled && settings?.voiceEnabled !== false
}

export function speak(text, { interrupt = true } = {}) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
  try {
    const synth = window.speechSynthesis
    if (interrupt) synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const voice = pickVoice(synth)
    if (voice) { u.voice = voice; u.lang = voice.lang } else { u.lang = 'en-US' }
    u.rate = 0.85   // slower than normal speech, easier for little ears
    u.pitch = 1.15
    synth.speak(u)
  } catch (_) {}
}

export function stopSpeaking() {
  try { window.speechSynthesis?.cancel() } catch (_) {}
}

export function nextPraise() {
  praiseIndex = (praiseIndex + 1) % PRAISE.length
  return PRAISE[praiseIndex]
}
