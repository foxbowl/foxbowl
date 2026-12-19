/**
 * True when index.html's static boot hero was on screen before React rendered (home page, motion
 * allowed). Read at module load, which happens before the first render replaces it, so the live
 * hero can skip its intro and take over without the headline blinking out and back in.
 */
export const bootHeroShown = typeof document !== 'undefined' && !!document.getElementById('boot-hero')

// Give the home illustration a single toss on entry. A slow route already
// spent this time loading, so it can open as soon as it is ready.
export function introDelay() {
  if (typeof window === 'undefined' || location.pathname !== '/' || location.hash ||
    !document.documentElement.hasAttribute('data-loading') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 0
  const start = performance.getEntriesByName('fox-start')[0]?.startTime ?? 0
  return Math.max(0, (start + 980 - performance.now()) / 1000)
}

let opened = false
export function finishIntro() {
  const intro = document.getElementById('fox-intro')
  if (!intro || opened) return
  opened = true
  function remove() {
    document.documentElement.removeAttribute('data-loading')
    intro?.remove()
  }
  const delay = introDelay() * 1000
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || performance.now() > 6000) {
    remove()
    return
  }
  const timer = window.setTimeout(() => {
    intro.classList.add('done')
    window.setTimeout(remove, 460)
  }, delay)
  const skip = () => { clearTimeout(timer); remove() }
  for (const event of ['pointerdown', 'keydown', 'wheel']) {
    window.addEventListener(event, skip, { once: true, passive: true })
    window.setTimeout(() => window.removeEventListener(event, skip), delay + 470)
  }
}
