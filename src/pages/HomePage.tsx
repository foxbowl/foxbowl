import { ProductHero } from '@/components/home/ProductHero'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useLocation } from 'react-router'
// import { PondToBowl } from '@/features/story/PondToBowl'
import { defaults } from '@/lib/pageInfo'
import { usePageMeta } from '@/lib/meta'

const HomeSections = lazy(() => import('@/components/home/HomeSections'))

/**
 * The hero renders first; the sections below it mount once the browser is idle (or at once when a
 * link points into them, like /#faq), so they never compete with the hero on a slow phone.
 */
export function HomePage() {
  const { hash } = useLocation()
  const [below, setBelow] = useState(Boolean(hash))

  useEffect(() => {
    if (below) return
    const show = () => setBelow(true)
    const intent = ['scroll', 'wheel', 'touchstart', 'keydown'] as const
    intent.forEach(e => window.addEventListener(e, show, { passive: true, once: true }))
    const id = 'requestIdleCallback' in window ? requestIdleCallback(show, { timeout: 2500 }) : setTimeout(show, 1200)
    return () => {
      intent.forEach(e => window.removeEventListener(e, show))
      if ('cancelIdleCallback' in window) cancelIdleCallback(id as number)
      else clearTimeout(id)
    }
  }, [below])

  usePageMeta(...defaults['/'])

  return (
    <>
      <ProductHero />
      {/* <PondToBowl skipTargetId="best-sellers" /> */}
      {/* the Best sellers target exists from the start, so the button always has somewhere to go */}
      <div id={below ? undefined : 'best-sellers'} className={below ? undefined : 'min-h-screen'}>
        {below && (
          <Suspense fallback={<div className="min-h-screen" />}>
            <HomeSections />
          </Suspense>
        )}
      </div>
    </>
  )
}
