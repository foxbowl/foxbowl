import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { FLAVOUR_ACCENT, FLAVOUR_LABELS, FLAVOURS } from '@/data/products'
import { SEQUENCE_FOCUS, STORY_COPY } from '../config'
import { useStory } from '../StoryContext'
import { fromToAll, useSceneTimeline } from '../useSceneTimeline'
import { Film, Still } from '../parts/Film'
import { StoryCopy } from '../parts/StoryCopy'
import { FILM } from '../sequence/frames'
import { scrubFrames, useFrameSequence } from '../sequence/useFrameSequence'

/** Small colour mark per flavour (matches its spice). */

/**
 * Scene 6: masala. masala.mp4: makhana tumble through falling spices. The four flavour names come
 * in one after another under the title, then settle into one row. The last frames hand over to
 * Scene 7, where makhana fall into the packet.
 */
export function Scene6Masala() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  const film = useFrameSequence(FILM.masala, 'masala', { focus: SEQUENCE_FOCUS.centre, enabled: !reduced })

  useSceneTimeline('masala', ref, (tl, { scene, inFrac, outFrac }) => {
    const q = gsap.utils.selector(scene)
    tl.fromTo(q('[data-film]'), { opacity: 0 }, { opacity: 1, duration: inFrac, ease: 'power1.inOut' }, 0)
    scrubFrames(tl, film, inFrac * 0.5, 1 - inFrac * 0.5)
    tl.fromTo(q('[data-scrim]'), { opacity: 0 }, { opacity: 1, duration: 0.08 }, inFrac)
    fromToAll(tl, q('[data-title] [data-word]'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.07, stagger: 0.012, ease: 'power2.out' }, inFrac + 0.02)

    // flavour names one after another, then all four in a row
    const slot = 0.12
    const start = 0.22
    FLAVOURS.forEach((f, i) => {
      const at = start + i * slot
      const el = q(`[data-name="${f}"]`)
      tl.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.04, ease: 'power2.out' }, at)
      tl.to(el, { opacity: 0, y: -30, duration: 0.03, ease: 'power2.in' }, at + slot - 0.03)
    })
    fromToAll(tl, q('[data-row-item]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.05, stagger: 0.015, ease: 'power2.out' }, start + FLAVOURS.length * slot)
    tl.to(q('[data-copy]'), { opacity: 0, y: -24, duration: 0.07, ease: 'power1.in' }, 1 - outFrac - 0.08)
    tl.to(q('[data-scrim]'), { opacity: 0, duration: 0.07 }, 1 - outFrac - 0.05)
  })

  return (
    <section ref={ref} aria-label="Makhana seasoned with real spices, in four flavours" className={`overflow-hidden ${reduced ? 'relative h-[100svh] bg-kadai-900' : 'pointer-events-none absolute inset-0'}`}>
      {reduced ? <Still src={FILM.masala.last} alt="Roasted makhana tumbling through falling spices" /> : <Film canvasRef={film.canvasRef} layer="masala" />}
      <StoryCopy title={STORY_COPY.masala.title}>
        <div className="relative mt-5 grid min-h-[clamp(3rem,7vw,5.5rem)] place-items-center">
          {/* one at a time (hidden in the static state) */}
          {FLAVOURS.map(f => (
            <p key={f} data-name={f} data-anim aria-hidden className="col-start-1 row-start-1 font-display text-[clamp(2.4rem,6.5vw,5.5rem)] italic leading-none text-cream-50 opacity-0">
              {FLAVOUR_LABELS[f]}
            </p>
          ))}
          {/* all four (the static state) */}
          <ul className="col-start-1 row-start-1 flex flex-wrap justify-center gap-2.5 md:gap-3.5">
            {FLAVOURS.map(f => (
              <li key={f} data-row-item data-anim className="inline-flex items-center gap-2 rounded-full bg-cream-50/12 px-4 py-2 text-sm font-medium text-cream-50 ring-1 ring-cream-50/25 md:text-base">
                <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: FLAVOUR_ACCENT[f] }} />
                {FLAVOUR_LABELS[f]}
              </li>
            ))}
          </ul>
        </div>
      </StoryCopy>
    </section>
  )
}
