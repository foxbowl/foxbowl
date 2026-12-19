import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useUi } from '@/store/ui'
import kadai from '@/assets/story/kadai.webp'
import { POP_FRAME, SEQUENCE_FOCUS, STORY_COPY } from '../config'
import { useSceneNear } from '../sequence/registry'
import { useStory } from '../StoryContext'
import { fromToAll, useSceneTimeline } from '../useSceneTimeline'
import { Film, Still } from '../parts/Film'
import { StoryCopy } from '../parts/StoryCopy'
import { FILM } from '../sequence/frames'
import { scrubFrames, useFrameSequence } from '../sequence/useFrameSequence'
import { playPop } from '../lib/popSound'

/**
 * Scene 5: roast & POP. kadai-pop.mp4: dark seeds in an iron kadai over the fire burst into white
 * makhana. When scrolling forward past the first burst (POP_FRAME) the frame gives a short shake
 * and, if the visitor turned sound on, the pop plays.
 */
export function Scene5Pop() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  const near = useSceneNear('pop')
  const film = useFrameSequence(FILM.kadaiPop, 'pop', { focus: SEQUENCE_FOCUS.kadai, enabled: !reduced })

  useSceneTimeline('pop', ref, (tl, { scene, inFrac, outFrac }) => {
    const q = gsap.utils.selector(scene)
    const shake = gsap.timeline({ paused: true }).to(q('[data-shake]'), { keyframes: { x: [0, -8, 7, -5, 3, -1, 0], y: [0, 5, -6, 3, -2, 1, 0] }, duration: 0.32, ease: 'none' })
    let last = 0
    const onFrame = (i: number) => {
      if (last < POP_FRAME && i >= POP_FRAME) {
        shake.restart()
        if (useUi.getState().soundOn) playPop()
      }
      last = i
    }

    tl.fromTo(q('[data-film]'), { opacity: 0 }, { opacity: 1, duration: inFrac, ease: 'power1.inOut' }, 0)
    scrubFrames(tl, film, inFrac * 0.5, 1 - outFrac - inFrac * 0.5, onFrame)
    const popAt = inFrac * 0.5 + (POP_FRAME / FILM.kadaiPop.count) * (1 - outFrac - inFrac)
    tl.fromTo(q('[data-scrim]'), { opacity: 0 }, { opacity: 1, duration: 0.08 }, popAt + 0.12)
    fromToAll(tl, q('[data-title] [data-word]'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.08, stagger: 0.02, ease: 'power2.out' }, popAt + 0.15)
    tl.to(q('[data-copy]'), { opacity: 0, y: -24, duration: 0.08, ease: 'power1.in' }, 1 - outFrac - 0.1)
    tl.to(q('[data-scrim]'), { opacity: 0, duration: 0.08 }, 1 - outFrac - 0.06)
    return () => shake.kill()
  })

  return (
    <section ref={ref} aria-label="The dried seeds are roasted in an iron kadai until they pop into white makhana" className={`overflow-hidden ${reduced ? 'relative h-[100svh] bg-kadai-900' : 'pointer-events-none absolute inset-0'}`}>
      <div data-shake data-anim className="absolute -inset-3">
        {reduced ? <Still src={kadai} alt="Freshly popped white makhana in an iron kadai over a wood fire" /> : <Film canvasRef={film.canvasRef} poster={near ? kadai : undefined} layer="kadai" />}
      </div>
      <StoryCopy title={STORY_COPY.pop.title} />
    </section>
  )
}
