// Lenis smooth scroll on its own animation frame loop (no GSAP needed). When the home story loads
// GSAP, ScrollTrigger is kept in step through lib/scrollSync.ts.
import Lenis from 'lenis'
import { prefersReducedMotion } from './motion'
import { onSmoothScroll } from './scrollSync'

let lenis: Lenis | null = null

export function initLenis() {
  if (lenis || prefersReducedMotion()) return lenis
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, autoRaf: true })
  lenis.on('scroll', onSmoothScroll)
  return lenis
}

export function destroyLenis() {
  lenis?.destroy()
  lenis = null
}

export function getLenis() {
  return lenis
}

/** Glide to an in-page anchor like "#faq" (below the fixed header). */
export function scrollToHash(hash: string, immediate = false) {
  const el = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  if (!el) return false
  const offset = hash === '#our-story' ? 0 : -72
  if (lenis) lenis.scrollTo(el, { offset, immediate, duration: 1.4 })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset })
  return true
}

/** Jump to top instantly (route changes). Falls back to native scroll when Lenis is off. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
