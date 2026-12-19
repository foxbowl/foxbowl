import { useRef } from 'react'
import { bootHeroShown } from '@/lib/boot'
import { gsap } from '@/lib/gsap'
import pond from '@/assets/story/pond.webp'
import leaves from '@/assets/cutouts/leaves.webp'
import { SEQUENCE_FOCUS, STORY_COPY } from '../config'
import { useStory } from '../StoryContext'
import { useSceneTimeline } from '../useSceneTimeline'
import { SceneText } from '../parts/SceneText'
import { Film, Still } from '../parts/Film'
import { TextScrim } from '../parts/Vignette'
import { FILM } from '../sequence/frames'
import { scrubFrames, useFrameSequence } from '../sequence/useFrameSequence'

/**
 * Scene 1: the pond at dawn (hero). pond-intro.mp4 scrubbed on scroll: the camera glides over the
 * still water to a single lotus bud, which Scene 2's bloom continues. pond.webp is the poster until
 * the first frames arrive; two cutout lotus leaves frame the shot and part as the camera moves in.
 */
export function Scene1Pond() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  const film = useFrameSequence(FILM.pondIntro, 'pond', { focus: SEQUENCE_FOCUS.centre, enabled: !reduced })

  useSceneTimeline('pond', ref, (tl, { isMobile, scene, outFrac }) => {
    const q = gsap.utils.selector(scene)

    // on load (time-based): headline words rise in, then the scroll cue
    // after the static boot hero the headline is already on screen: no intro, or it would blink
    if (!bootHeroShown) gsap.from(q('[data-hero-text] [data-word]'), { opacity: 0, y: 28, duration: 1.4, ease: 'power3.out', stagger: 0.07, delay: 0.25 })
    gsap.from(q('[data-cue]'), { opacity: 0, y: -8, duration: 1, delay: 1.6 })

    scrubFrames(tl, film, 0, 1 - outFrac)
    tl.to(q('[data-cue]'), { opacity: 0, y: 12, duration: 0.06 }, 0)
      .to(q('[data-hero-text]'), { opacity: 0, y: isMobile ? -30 : -50, duration: 0.22, ease: 'power1.in' }, 0.06)
      .to(q('[data-scrim]'), { opacity: 0, duration: 0.25 }, 0.1)
      .to(q('[data-leaf="left"]'), { xPercent: -30, yPercent: 30, scale: 1.6, duration: 0.5, ease: 'power1.in' }, 0)
      .to(q('[data-leaf="right"]'), { xPercent: 30, yPercent: 34, scale: 1.6, duration: 0.5, ease: 'power1.in' }, 0)
  })

  return (
    <section ref={ref} aria-label="A still lotus pond at dawn" className={`is-live overflow-hidden ${reduced ? 'relative h-[100svh]' : 'absolute inset-0'}`}>
      {reduced ? (
        <Still src={pond} alt="A still lotus pond at dawn, mist over the water" />
      ) : (
        <>
          <img src={pond} alt="" aria-hidden width={1184} height={666} fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <Film canvasRef={film.canvasRef} layer="pond" hidden={false} vignette={0.5} />
        </>
      )}

      {/* foreground lotus leaves (cutouts), closest to the camera */}
      {!reduced && (
        <>
          <div data-leaf="left" data-anim className="absolute bottom-[-18%] left-[-12%] w-[60vw] max-w-[560px] md:bottom-[-24%] md:left-[-5%] md:w-[30vw]" style={{ transformOrigin: '30% 100%' }}>
            <img src={leaves} alt="" width={854} height={964} decoding="async" className="w-full" />
          </div>
          <div data-leaf="right" data-anim className="absolute bottom-[-28%] right-[-7%] hidden w-[24vw] max-w-[420px] md:block" style={{ transformOrigin: '70% 100%' }}>
            <img src={leaves} alt="" width={854} height={964} decoding="async" className="w-full -scale-x-100" />
          </div>
        </>
      )}

      <div data-scrim className="pointer-events-none absolute inset-0">
        <TextScrim />
      </div>
      <div data-hero-text data-reveal className="absolute inset-x-0 bottom-[15svh] px-6 text-center md:bottom-[13svh]">
        <h2 className="mx-auto max-w-5xl text-[clamp(2.3rem,5.2vw,5rem)] leading-[1.03] text-cream-50">
          <SceneText as="span" text={STORY_COPY.pond.line1} className="block" />
          <SceneText as="span" text={STORY_COPY.pond.line2} className="block font-normal italic text-cream-200" />
        </h2>
      </div>

      {!reduced && (
        <div data-cue className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-3 text-cream-50" aria-hidden>
          <span className="eyebrow">Scroll</span>
          <span className="block h-10 w-px overflow-hidden bg-cream-50/25">
            <span className="story-loop block h-full w-full bg-cream-50" style={{ animationName: 'cue-line', animationDuration: '2.4s', animationTimingFunction: 'cubic-bezier(0.65,0,0.35,1)', animationIterationCount: 'infinite' }} />
          </span>
        </div>
      )}
    </section>
  )
}
