import { useSyncExternalStore } from 'react'
import { BUILT_SCENES, type SceneId } from '../config'
import type { FramePlayer } from './FramePlayer'
import type { FrameSet } from './frames'

/**
 * Lazy loading for the film: only the scene on screen and the next one are fetched (current first,
 * then next). The scene just behind stays in memory so scrolling back is instant; anything further
 * away is released (the browser's HTTP cache still has it).
 *
 * Nothing loads until the page has finished loading and gone idle, or the visitor first scrolls
 * or presses a key, so the frames never compete with the hero (LCP) for bandwidth.
 */
interface Entry {
  scene: SceneId
  frames: FrameSet
  player: FramePlayer
}

const entries = new Set<Entry>()
let active: SceneId = BUILT_SCENES[0]
let pending: SceneId = active
let run = 0
let settle: ReturnType<typeof setTimeout> | undefined
const mobileQuery = () => window.matchMedia('(max-width: 767px)').matches

/* ---------------------------------------------------------------- start gate */
let started = false
const INTENT = ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'] as const

function begin() {
  if (started) return
  started = true
  INTENT.forEach(e => window.removeEventListener(e, begin))
  emit()
  schedule()
}

if (typeof window !== 'undefined') {
  INTENT.forEach(e => window.addEventListener(e, begin, { passive: true, once: true }))
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => setTimeout(begin, 600), { timeout: 3000 }) : setTimeout(begin, 1500))
  if (document.readyState === 'complete') idle()
  else window.addEventListener('load', idle, { once: true })
}

/* ------------------------------------------------- "is this scene close yet?" */
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}
/** -1 until the start gate opens, then the index of the scene on screen. */
const snapshot = () => (started ? Math.max(0, BUILT_SCENES.indexOf(active)) : -1)

/**
 * True once the scene is the current one or the next (and stays true). Story scenes use it to
 * hold back their poster photos and other heavy images: every scene sits on the same pinned stage,
 * so the browser's own loading="lazy" would treat them all as on screen.
 */
export function useSceneNear(scene: SceneId) {
  const index = useSyncExternalStore(subscribe, snapshot, () => -1)
  const target = BUILT_SCENES.indexOf(scene)
  return index >= 0 && index >= target - 1
}

export function registerSequence(entry: Entry) {
  entries.add(entry)
  schedule()
  return () => {
    entries.delete(entry)
    entry.player.unload()
  }
}

/**
 * Debounced: a fast scrub or the Skip button passes through scenes without loading each of them;
 * frames load once the scroll rests in a scene for a moment.
 */
export function setActiveScene(scene: SceneId) {
  if (scene === pending) return
  pending = scene
  clearTimeout(settle)
  settle = setTimeout(() => {
    if (pending === active) return
    active = pending
    emit()
    schedule()
  }, 140)
}

/** Re-pick frame sets after a breakpoint change. */
export function refreshSequences() {
  entries.forEach(e => e.player.unload())
  schedule()
}

function schedule() {
  const token = ++run
  queueMicrotask(() => apply(token))
}

async function apply(token: number) {
  if (!started) return
  const i = Math.max(0, BUILT_SCENES.indexOf(active))
  const want = [BUILT_SCENES[i], BUILT_SCENES[i + 1]].filter(Boolean)
  const keep = new Set([BUILT_SCENES[i - 1], ...want])
  const mobile = mobileQuery()

  entries.forEach(e => {
    if (!keep.has(e.scene)) e.player.unload()
  })
  // current scene's sequences first (in mount order), then the next scene's
  for (const scene of want) {
    for (const e of entries) {
      if (e.scene !== scene) continue
      if (token !== run) return
      e.player.load(mobile ? e.frames.mobile : e.frames.desktop)
      await e.player.ready()
    }
  }
}
