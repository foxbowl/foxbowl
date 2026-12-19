import { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import pod from '@/assets/story/pod.webp'
import harvestPhoto from '@/assets/story/harvest.webp'
import { SEQUENCE_FOCUS, STORY_COPY } from '../config'
import { useSceneNear } from '../sequence/registry'
import { useStory } from '../StoryContext'
import { fromToAll, useSceneTimeline } from '../useSceneTimeline'
import { Film, Still } from '../parts/Film'
import { StoryCopy } from '../parts/StoryCopy'
import { Vignette } from '../parts/Vignette'
import { FILM } from '../sequence/frames'
import { coverPointPercent } from '../sequence/FramePlayer'
import { scrubFrames, useFrameSequence } from '../sequence/useFrameSequence'

/**
 * Scene 3: seed & harvest.
 * 1. lotus-bloom-falling.mp4: the petals fall and reveal the green seed pod.
 * 2. The camera pushes into the pod and the pod.webp photo (the ripened pod, heavy with seeds) dissolves in.
 * 3. harvest.mp4: hands come up out of the pond holding the black seeds. "Gathered by hand."
 */
export function Scene3Harvest() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  const near = useSceneNear('harvest')
  const falling = useFrameSequence(FILM.lotusFalling, 'harvest', { focus: SEQUENCE_FOCUS.falling, enabled: !reduced })
  const harvest = useFrameSequence(FILM.harvest, 'harvest', { focus: SEQUENCE_FOCUS.harvest, enabled: !reduced })

  useSceneTimeline('harvest', ref, (tl, { scene, inFrac, outFrac }) => {
    const q = gsap.utils.selector(scene)
    const podOrigin = () => {
      const { u, v } = SEQUENCE_FOCUS.podInLastFallingFrame
      const p = coverPointPercent(scene.clientWidth, scene.clientHeight, FILM.lotusFalling.aspect, SEQUENCE_FOCUS.falling, u, v)
      return `${p.x}% ${p.y}%`
    }

    // 1. petals fall (cross-fades in over the open bloom)
    tl.fromTo(q('[data-film="falling"]'), { opacity: 0, scale: 1 }, { opacity: 1, duration: inFrac, ease: 'power1.inOut' }, 0)
    scrubFrames(tl, falling, inFrac * 0.5, 0.34 - inFrac * 0.5)

    // 2. into the pod
    tl.fromTo(q('[data-film="falling"]'), { scale: 1, transformOrigin: podOrigin }, { scale: 1.6, duration: 0.1, ease: 'power2.in', immediateRender: false }, 0.33)
    tl.fromTo(q('[data-pod]'), { opacity: 0, scale: 1.18 }, { opacity: 1, scale: 1, duration: 0.09, ease: 'power2.out' }, 0.37)
    tl.fromTo(q('[data-pod] img'), { scale: 1 }, { scale: 1.06, duration: 0.14, ease: 'none' }, 0.42)

    // 3. hands rise from the water with the seeds
    tl.fromTo(q('[data-film="harvest"]'), { opacity: 0 }, { opacity: 1, duration: 0.07, ease: 'power1.inOut' }, 0.5)
    scrubFrames(tl, harvest, 0.52, 1 - outFrac - 0.52)
    tl.fromTo(q('[data-scrim]'), { opacity: 0 }, { opacity: 1, duration: 0.07 }, 0.62)
    fromToAll(tl, q('[data-title] [data-word]'), { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.07, stagger: 0.015, ease: 'power2.out' }, 0.64)
    tl.fromTo(q('[data-body]'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0.71)
    tl.to(q('[data-copy]'), { opacity: 0, y: -24, duration: 0.06, ease: 'power1.in' }, 1 - outFrac - 0.07)
    tl.to(q('[data-scrim]'), { opacity: 0, duration: 0.06 }, 1 - outFrac - 0.04)
  })

  return (
    <section
      ref={ref}
      aria-label="The petals fall, the seed pod ripens, and the seeds are gathered by hand from the pond"
      className={`overflow-hidden ${reduced ? 'relative h-[100svh] bg-dawn-900' : 'pointer-events-none absolute inset-0'}`}
    >
      {reduced ? (
        <Still src={harvestPhoto} alt="A farmer's hands holding freshly harvested black makhana seeds above the pond" position="55% 45%" />
      ) : (
        <>
          <Film canvasRef={falling.canvasRef} layer="falling" />
          <div data-pod data-anim className="absolute inset-0 overflow-hidden opacity-0">
            <img src={near ? pod : undefined} alt="" aria-hidden width={1184} height={666} decoding="async" className="absolute inset-0 h-full w-full object-cover" data-anim />
            <Vignette strength={0.85} />
          </div>
          <Film canvasRef={harvest.canvasRef} poster={near ? harvestPhoto : undefined} layer="harvest" />
        </>
      )}
      <StoryCopy title={STORY_COPY.harvest.title} body={STORY_COPY.harvest.body} />
    </section>
  )
}
