/**
 * "From Pond to Bowl": every tunable number and text of the story lives here.
 * Lengths are in vh of scroll. Scenes share ONE pinned stage and their scroll ranges overlap by
 * HANDOFF_OVERLAP_VH, so a hand-off is one continuous move (no un-pinned gaps).
 */

export type SceneId = 'pond' | 'lotus' | 'harvest' | 'sun' | 'pop' | 'masala' | 'packet'
export type StoryMode = 'desktop' | 'mobile'

export const SCENE_ORDER: SceneId[] = ['pond', 'lotus', 'harvest', 'sun', 'pop', 'masala', 'packet']

/** Built so far. Phases 3–5 add the rest. */
export const BUILT_SCENES: SceneId[] = ['pond', 'lotus', 'harvest', 'sun', 'pop', 'masala', 'packet']

/** Is the scene's backdrop light or dark? Drives the transparent header's text colour. */
export const SCENE_TONE: Record<SceneId, 'light' | 'dark'> = {
  pond: 'light', // bright dawn sky under the header
  lotus: 'dark',
  harvest: 'dark',
  sun: 'dark',
  pop: 'dark',
  masala: 'dark',
  packet: 'light',
}

/** Film framing: cover-fit focal points (0..1 of the frame) and where the pod sits in the last falling frame. */
export const SEQUENCE_FOCUS = {
  centre: { x: 0.5, y: 0.5 },
  bloom: { x: 0.5, y: 0.5 },
  falling: { x: 0.52, y: 0.46 },
  podInLastFallingFrame: { u: 0.52, v: 0.45 },
  harvest: { x: 0.62, y: 0.5 },
  kadai: { x: 0.5, y: 0.55 },
}

/** kadai-pop.mp4: the frame where the first seed bursts (the optional pop sound plays here). */
export const POP_FRAME = 36

export const MQ = {
  desktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const

/**
 * Scroll length of each scene. The film scenes follow their videos (~4–5 s each); harvest carries two
 * clips plus the pod photo beat. Desktop: 1290vh − 6×20vh overlap = 1170vh ≈ 12.7 screens.
 */
export const SCENE_LENGTH_VH: Record<StoryMode, Record<SceneId, number>> = {
  desktop: { pond: 150, lotus: 160, harvest: 240, sun: 150, pop: 180, masala: 190, packet: 220 },
  mobile: { pond: 90, lotus: 95, harvest: 145, sun: 90, pop: 110, masala: 115, packet: 135 },
}
export const HANDOFF_OVERLAP_VH: Record<StoryMode, number> = { desktop: 20, mobile: 12 }

/** Lenis already smooths the wheel, so scrub only needs a light catch-up. */
export const SCRUB: Record<StoryMode, number | true> = { desktop: 0.5, mobile: true }

export interface SceneRange {
  start: number
  length: number
}

export function sceneRanges(scenes: SceneId[], mode: StoryMode) {
  const ranges = {} as Record<SceneId, SceneRange>
  let cursor = 0
  scenes.forEach((id, i) => {
    const length = SCENE_LENGTH_VH[mode][id]
    ranges[id] = { start: cursor, length }
    cursor += length - (i < scenes.length - 1 ? HANDOFF_OVERLAP_VH[mode] : 0)
  })
  return { ranges, totalVh: cursor }
}

export const vhToPx = (vh: number) => (window.innerHeight * vh) / 100

/** Scene 7: makhana cutouts falling into the packet. */
export const INTO_PACKET: Record<StoryMode, number> = { desktop: 16, mobile: 8 }

/* ----------------------------------------------------------------- copy */
export const STORY_COPY = {
  pond: { line1: 'Some snacks are made in factories.', line2: 'Ours begins in still water.' },
  lotus: {
    title: 'It starts with a lotus.',
    body: 'Grown in the clean ponds of Bihar, where makhana has been harvested for centuries.',
  },
  harvest: { title: 'Gathered by hand.', body: 'Farmers dive into the pond bed to collect every seed. No machines, no shortcuts.' },
  sun: { title: 'Dried by the sun.', counter: '2–3 days under the sun' },
  pop: { title: 'Roasted. Never fried.' },
  masala: { title: 'Seasoned with real spices. Just enough.' },
  packet: { title: 'From still water to your bowl.', brand: 'Foxbowl.', cta: 'Shop Now' },
}

/** Scene 7 badges. Edit freely. */
export const PACKET_BADGES: string[] = ['14g Protein per 100g', 'Roasted, not fried', 'Gluten free', 'No palm oil']

