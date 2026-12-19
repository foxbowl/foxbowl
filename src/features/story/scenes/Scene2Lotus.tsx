import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { SEQUENCE_FOCUS, STORY_COPY } from '../config'
import { useStory } from '../StoryContext'
import { fromToAll, useSceneTimeline } from '../useSceneTimeline'
import { Film, Still } from '../parts/Film'
import { StoryCopy } from '../parts/StoryCopy'
import { FILM } from '../sequence/frames'
import { scrubFrames, useFrameSequence } from '../sequence/useFrameSequence'

/** Scene 2: the bud opens into full bloom (lotus-bloom.mp4). Scrolling up closes it again. */
export function Scene2Lotus() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  const film = useFrameSequence(FILM.lotusBloom, 'lotus', { focus: SEQUENCE_FOCUS.bloom, enabled: !reduced })

  useSceneTimeline('lotus', ref, (tl, { scene, inFrac, outFrac }) => {
    const q = gsap.utils.selector(scene)
    // cross-fade in over the pond's last frame (the bud), then bloom
    tl.fromTo(q('[data-film]'), { opacity: 0 }, { opacity: 1, duration: inFrac, ease: 'power1.inOut' }, 0)
    scrubFrames(tl, film, inFrac * 0.6, 1 - outFrac - inFrac * 0.6)
    tl.fromTo(q('[data-scrim]'), { opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.36)
    fromToAll(tl, q('[data-title] [data-word]'), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.1, stagger: 0.02, ease: 'power2.out' }, 0.4)
    tl.fromTo(q('[data-body]'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.08, ease: 'power2.out' }, 0.5)
    tl.to(q('[data-copy]'), { opacity: 0, y: -24, duration: 0.08, ease: 'power1.in' }, 1 - outFrac - 0.1)
    tl.to(q('[data-scrim]'), { opacity: 0, duration: 0.08 }, 1 - outFrac - 0.06)
  })

  return (
    <section ref={ref} aria-label="A lotus bud opens into full bloom" className={`overflow-hidden ${reduced ? 'relative h-[100svh] bg-dawn-900' : 'pointer-events-none absolute inset-0'}`}>
      {reduced ? <Still src={FILM.lotusBloom.last} alt="A pink lotus in full bloom" /> : <Film canvasRef={film.canvasRef} layer="bloom" />}
      <StoryCopy title={STORY_COPY.lotus.title} body={STORY_COPY.lotus.body} />
    </section>
  )
}
