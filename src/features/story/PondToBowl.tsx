import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { BUILT_SCENES, HANDOFF_OVERLAP_VH, MQ, SCENE_TONE, sceneRanges, vhToPx } from './config'
import { StoryContext } from './StoryContext'
import { Scene1Pond } from './scenes/Scene1Pond'
import { Scene2Lotus } from './scenes/Scene2Lotus'
import { Scene3Harvest } from './scenes/Scene3Harvest'
import { Scene4Sun } from './scenes/Scene4Sun'
import { Scene5Pop } from './scenes/Scene5Pop'
import { Scene6Masala } from './scenes/Scene6Masala'
import { Scene7Packet } from './scenes/Scene7Packet'
import { setActiveScene } from './sequence/registry'
import { useSequenceBreakpoint } from './sequence/useFrameSequence'
import { SoundToggle } from './parts/SoundToggle'
import { SkipStory } from './parts/SkipStory'
import { useUi } from '@/store/ui'

/**
 * "From Pond to Bowl": one stage, pinned once for the whole story. Each scene is a full-bleed
 * layer inside it with its own scrubbed master timeline over an overlapping slice of the pin, so
 * hand-offs are one continuous move. With reduced motion there is no pin: scenes stack as
 * normal sections in their composed state.
 */
export function PondToBowl({ skipTargetId }: { skipTargetId: string }) {
  const stageRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion() ?? false
  const [storyOnScreen, setStoryOnScreen] = useState(false)
  const setStoryActive = useUi(s => s.setStoryActive)
  const setStoryTone = useUi(s => s.setStoryTone)
  useSequenceBreakpoint()
  const ctx = useMemo(() => ({ scenes: BUILT_SCENES, reduced }), [reduced])

  useGSAP(
    () => {
      const stage = stageRef.current!
      const mm = gsap.matchMedia()
      mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, c => {
        const mode = c.conditions!.desktop ? 'desktop' : 'mobile'
        const { ranges, totalVh } = sceneRanges(BUILT_SCENES, mode)
        ScrollTrigger.create({
          trigger: stage,
          start: 'top top',
          end: () => `+=${vhToPx(totalVh)}`,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          // header text colour follows the scene on screen, flipping halfway through each hand-off
          onUpdate: self => {
            const scrolledVh = ((self.scroll() - self.start) / window.innerHeight) * 100
            let current = BUILT_SCENES[0]
            for (const id of BUILT_SCENES) if (scrolledVh >= ranges[id].start + HANDOFF_OVERLAP_VH[mode] / 2) current = id
            setStoryTone(SCENE_TONE[current])
            if (self.isActive || self.progress === 1) setActiveScene(current) // lazy film loading: this scene + the next
          },
        })
      })

      const wrapper = stage.closest('#our-story')!
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top 30%',
        end: 'bottom 70%',
        onToggle: self => setStoryOnScreen(self.isActive),
        onRefresh: self => setStoryOnScreen(self.isActive),
      })
    },
    { scope: stageRef, dependencies: [reduced, skipTargetId] },
  )

  // Reduced motion: the story is a stack of ordinary sections, so the header behaves as on any page
  // (solid once scrolled) instead of floating transparent over the photos.
  useEffect(() => {
    setStoryActive(storyOnScreen && !reduced)
  }, [storyOnScreen, reduced, setStoryActive])
  useEffect(
    () => () => {
      setStoryActive(false)
      setStoryTone('light')
    },
    [setStoryActive, setStoryTone],
  )

  // Re-measure once fonts and the story images are ready (they change text and layout sizes).
  useEffect(() => {
    let cancelled = false
    const imgs = [...(stageRef.current?.querySelectorAll<HTMLImageElement>('img:not([loading="lazy"])') ?? [])]
    Promise.all([document.fonts.ready, ...imgs.map(i => i.decode().catch(() => undefined))]).then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <StoryContext.Provider value={ctx}>
      {/* React owns this wrapper; GSAP inserts its pin-spacer between it and the stage. Without it,
          React tries to remove the stage from a parent it no longer has ("removeChild" error). */}
      <div id="our-story">
        <section
          ref={stageRef}
          data-story-stage
          aria-label="Our story: from pond to bowl"
          className={reduced ? 'relative' : 'relative h-[100svh] overflow-hidden bg-dawn-200'}
        >
          <Scene1Pond />
          <Scene2Lotus />
          <Scene3Harvest />
          <Scene4Sun />
          <Scene5Pop />
          <Scene6Masala />
          <Scene7Packet />
        </section>
      </div>
      <SkipStory visible={storyOnScreen} targetId={skipTargetId} />
      <SoundToggle visible={storyOnScreen && !reduced} />
    </StoryContext.Provider>
  )
}
