/**
 * Tiny bridge between smooth scrolling (every page) and GSAP ScrollTrigger (home story only), so
 * pages without the story never download GSAP. lib/gsap.ts registers ScrollTrigger here on load.
 */
type Triggers = { refresh: () => void; update: () => void }
let triggers: Triggers | null = null
const scrollListeners = new Set<() => void>()

export function registerScrollTrigger(st: Triggers) {
  triggers = st
  scrollListeners.add(st.update)
}

/** Re-measure ScrollTriggers if the story code is loaded; no-op otherwise. */
export const refreshTriggers = () => triggers?.refresh()

export const onSmoothScroll = () => scrollListeners.forEach(l => l())
