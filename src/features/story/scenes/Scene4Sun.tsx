import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import drying from '@/assets/story/drying.webp'
import { SEQUENCE_FOCUS, STORY_COPY } from '../config'
import { useSceneNear } from '../sequence/registry'
import { useStory } from '../StoryContext'
import { fromToAll, useSceneTimeline } from '../useSceneTimeline'
import { Film, Still } from '../parts/Film'
import { StoryCopy } from '../parts/StoryCopy'
import { Odometer, rollOdometer } from '../parts/Odometer'
import { FILM } from '../sequence/frames'
import { scrubFrames, useFrameSequence } from '../sequence/useFrameSequence'

/** Scene 4: sun-dried. drying-timelapse.mp4: light moves across the seeds on a bamboo basket. */
export function Scene4Sun() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  const near = useSceneNear('sun')
  const film = useFrameSequence(FILM.drying, 'sun', { focus: SEQUENCE_FOCUS.centre, enabled: !reduced })

  useSceneTimeline('sun', ref, (tl, { scene, inFrac, outFrac }) => {
    const q = gsap.utils.selector(scene)
    tl.fromTo(q('[data-film]'), { opacity: 0 }, { opacity: 1, duration: inFrac, ease: 'power1.inOut' }, 0)
    scrubFrames(tl, film, inFrac * 0.5, 1 - outFrac - inFrac * 0.5)
    tl.fromTo(q('[data-scrim]'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.22)
    fromToAll(tl, q('[data-title] [data-word]'), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.02, ease: 'power2.out' }, 0.26)
    tl.fromTo(q('[data-odometer]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.38)
    rollOdometer(tl, scene, 0.4, 0.22)
    tl.to(q('[data-copy]'), { opacity: 0, y: -24, duration: 0.08, ease: 'power1.in' }, 1 - outFrac - 0.1)
    tl.to(q('[data-scrim]'), { opacity: 0, duration: 0.08 }, 1 - outFrac - 0.06)
  })

  return (
    <section ref={ref} aria-label="The seeds dry under the sun for two to three days" className={`overflow-hidden ${reduced ? 'relative h-[100svh] bg-kadai-900' : 'pointer-events-none absolute inset-0'}`}>
      {reduced ? <Still src={drying} alt="Black makhana seeds spread on a woven bamboo mat, drying in golden sunlight" /> : <Film canvasRef={film.canvasRef} poster={near ? drying : undefined} layer="drying" />}
      <StoryCopy title={STORY_COPY.sun.title}>
        <div data-reveal>
          <Odometer text={STORY_COPY.sun.counter} className="mt-4 font-display text-[clamp(1.3rem,2.4vw,2rem)] text-sun-200" />
        </div>
      </StoryCopy>
    </section>
  )
}
