/**
 * The "pop": synthesised with Web Audio (no audio file). A short filtered noise crack plus a sine
 * "thump" whose pitch drops fast. The AudioContext is created on the first unmute (a user gesture),
 * never before, so nothing plays or warns while sound is off.
 */
let ctx: AudioContext | null = null
let noise: AudioBuffer | null = null

export function unlockPopSound() {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return
    ctx = new AC()
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.12), ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3
  }
  if (ctx.state === 'suspended') void ctx.resume()
}

export function playPop() {
  if (!ctx || !noise || ctx.state !== 'running') return
  const t = ctx.currentTime
  const out = ctx.createGain()
  out.gain.value = 0.55
  out.connect(ctx.destination)

  // crack
  const src = ctx.createBufferSource()
  src.buffer = noise
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 1800 + Math.random() * 600
  band.Q.value = 0.9
  const ng = ctx.createGain()
  ng.gain.setValueAtTime(0.9, t)
  ng.gain.exponentialRampToValueAtTime(0.001, t + 0.09)
  src.connect(band).connect(ng).connect(out)
  src.start(t)

  // thump
  const osc = ctx.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(420, t)
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.12)
  const og = ctx.createGain()
  og.gain.setValueAtTime(0.0001, t)
  og.gain.exponentialRampToValueAtTime(0.8, t + 0.005)
  og.gain.exponentialRampToValueAtTime(0.001, t + 0.16)
  osc.connect(og).connect(out)
  osc.start(t)
  osc.stop(t + 0.2)
}
