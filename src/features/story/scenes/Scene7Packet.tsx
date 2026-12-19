import { useRef } from 'react'
import { Link } from 'react-router'
import { gsap } from '@/lib/gsap'
import front from '@/assets/packets/packet-front.webp'
import back from '@/assets/packets/packet-back.webp'
import m1 from '@/assets/cutouts/makhana-1.webp'
import m2 from '@/assets/cutouts/makhana-2.webp'
import m3 from '@/assets/cutouts/makhana-3.webp'
import m4 from '@/assets/cutouts/makhana-4.webp'
import { INTO_PACKET, PACKET_BADGES, STORY_COPY } from '../config'
import { useSceneNear } from '../sequence/registry'
import { useStory } from '../StoryContext'
import { fromToAll, useSceneTimeline } from '../useSceneTimeline'
import { SceneText } from '../parts/SceneText'
import { seeded } from '../lib/random'
import { packetImg } from '@/lib/responsive'

const PACK_SIZES = '(max-width: 767px) 32vh, 36vh'

const MAKHANA = [m1, m2, m3, m4]
const MAKHANA_SIZE: [number, number][] = [
  [812, 774],
  [795, 771],
  [730, 712],
  [647, 641],
]

/** Falling makhana: start spread across the top, end in the packet mouth. Seeded. */
const DROPS = (() => {
  const r = seeded(7)
  return Array.from({ length: INTO_PACKET.desktop }, (_, i) => ({
    img: MAKHANA[i % 4],
    x0: r.range(-38, 38), // vw from the centre
    size: r.range(6, 10), // vmin
    rot: r.range(-300, 300),
    delay: (i / INTO_PACKET.desktop) * 0.3 + r.range(0, 0.03),
  }))
})()

/** Badge spots around the packet (desktop | phone), as % of the packet box. */
const BADGE_SPOTS = [
  'right-[104%] top-[16%] max-md:right-[58%] max-md:top-[10%]',
  'left-[104%] top-[30%] max-md:left-[58%] max-md:top-[24%]',
  'right-[104%] top-[56%] max-md:right-[58%] max-md:top-[54%]',
  'left-[104%] top-[70%] max-md:left-[58%] max-md:top-[68%]',
]

/**
 * Scene 7: the packet arrives (code, not video). Masala's makhana keep falling, now as cutouts,
 * into the real Foxbowl packet rising from below as the frame warms to cream and orange. The packet
 * turns to show its back (two faces turned to 90° and swapped, never a mirrored image), the badges
 * pop in, it turns back to the front, and the headline and Shop Now arrive. Then the pin releases.
 * Reduced motion (static DOM): packet front, badges, headline and button.
 */
export function Scene7Packet() {
  const ref = useRef<HTMLElement>(null)
  const { reduced } = useStory()
  // the static (reduced-motion) layout is a normal section, where loading="lazy" works on its own
  const load = useSceneNear('packet') || reduced

  useSceneTimeline('packet', ref, (tl, { scene, isMobile }) => {
    const q = gsap.utils.selector(scene)
    const pack = q('[data-pack]')[0]
    const area = scene.getBoundingClientRect()

    tl.fromTo(q('[data-bg]'), { opacity: 0 }, { opacity: 1, duration: 0.14, ease: 'power1.inOut' }, 0.03)
    tl.fromTo(q('[data-glow]'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power1.out' }, 0.1)
    tl.fromTo(pack, { y: '100svh', scale: 0.8 }, { y: 0, scale: 1, duration: 0.26, ease: 'power2.out' }, 0.06)

    // makhana fall into the packet mouth (behind the packet, so they disappear inside it)
    const drops = q('[data-drop]').slice(0, isMobile ? INTO_PACKET.mobile : INTO_PACKET.desktop)
    drops.forEach((el, i) => {
      const d = DROPS[i]
      const start = 0.0 + d.delay
      const dx = (-d.x0 * area.width) / 100
      tl.fromTo(el, { x: 0, y: 0, rotation: 0, opacity: 0, scale: 1 }, { opacity: 1, duration: 0.02 }, start)
      tl.to(el, { x: dx, duration: 0.16, ease: 'power1.out' }, start)
      tl.to(el, { y: () => mouthY(scene, pack) + window.innerHeight * 0.14, rotation: d.rot, duration: 0.16, ease: 'power2.in' }, start)
      tl.to(el, { scale: 0.45, opacity: 0, duration: 0.03 }, start + 0.15)
    })

    // turn to the back, badges, turn to the front
    const flip = (from: string, to: string, at: number) => {
      tl.fromTo(q(`[data-face="${from}"]`), { rotationY: 0 }, { rotationY: 90, duration: 0.06, ease: 'power1.in', immediateRender: false }, at)
        .set(q(`[data-face="${from}"]`), { opacity: 0 }, at + 0.06)
        .set(q(`[data-face="${to}"]`), { opacity: 1 }, at + 0.06)
        .fromTo(q(`[data-face="${to}"]`), { rotationY: -90 }, { rotationY: 0, duration: 0.06, ease: 'power1.out', immediateRender: false }, at + 0.06)
    }
    gsap.set(q('[data-face="back"]'), { opacity: 0, rotationY: -90 })
    flip('front', 'back', 0.42)
    fromToAll(tl, q('[data-badge]'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.05, stagger: 0.03, ease: 'back.out(2.2)' }, 0.56)
    flip('back', 'front', 0.72)

    // headline + CTA
    fromToAll(tl, q('[data-title] [data-word]'), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.06, stagger: 0.012, ease: 'power2.out' }, 0.62)
    tl.fromTo(q('[data-brand]'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0.74)
    tl.fromTo(q('[data-cta]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.06, ease: 'power2.out' }, 0.8)
  })

  return (
    <section ref={ref} aria-label="Foxbowl roasted makhana" className={`overflow-hidden ${reduced ? 'relative min-h-[100svh] bg-cream-100 py-24' : 'pointer-events-none absolute inset-0'}`}>
      <div data-bg data-anim className="absolute inset-0 bg-cream-100" />
      <div
        data-glow
        data-anim
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 55% 50% at 50% 38%, rgba(229,122,31,0.38) 0%, rgba(229,122,31,0.12) 45%, rgba(229,122,31,0) 75%)' }}
      />

      {/* falling makhana (hidden in the static state) */}
      {!reduced &&
        DROPS.map((d, i) => (
          <img
            key={i}
            data-drop
            data-anim
            src={load ? d.img : undefined}
            alt=""
            aria-hidden
            width={MAKHANA_SIZE[i % 4][0]}
            height={MAKHANA_SIZE[i % 4][1]}
            loading="lazy"
            decoding="async"
            className={`absolute top-[-14svh] opacity-0 drop-shadow-[0_10px_14px_rgba(92,52,39,0.35)] ${i >= INTO_PACKET.mobile ? 'max-md:hidden' : ''}`}
            style={{ left: `${50 + d.x0}vw`, width: `${d.size}vmin`, translate: '-50% 0' }}
          />
        ))}

      {/* the packet */}
      <div className={`${reduced ? 'relative mx-auto' : 'absolute left-1/2 top-[11svh] -translate-x-1/2 md:top-[9svh]'} h-[44svh] md:h-[54svh]`} style={{ aspectRatio: '1538 / 2400', perspective: '1400px' }}>
        <div data-pack data-anim className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
          <img data-face="front" data-anim {...(load ? packetImg(front, PACK_SIZES) : {})} alt="Foxbowl roasted makhana packet, front" width={1538} height={2400} decoding="async" className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(92,52,39,0.35)]" style={{ backfaceVisibility: 'hidden' }} />
          {/* the static (reduced-motion) layout shows only the front */}
          {!reduced && (<img data-face="back" data-anim {...(load ? packetImg(back, PACK_SIZES) : {})} alt="" aria-hidden width={1538} height={2400} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(92,52,39,0.35)]" style={{ backfaceVisibility: 'hidden' }} />)}
        </div>
        <ul aria-label="Why Foxbowl">
          {PACKET_BADGES.map((b, i) => (
            <li
              key={b}
              data-badge
              data-anim
              className={`absolute whitespace-nowrap rounded-full bg-cream-50 px-3 py-1.5 text-xs font-semibold text-cocoa-700 shadow-[0_10px_24px_-10px_rgba(92,52,39,0.45)] ring-1 ring-fox-300/60 md:px-4 md:py-2 md:text-sm ${BADGE_SPOTS[i % BADGE_SPOTS.length]}`}
            >
              <span aria-hidden className="mr-1.5 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-fox-500 align-middle" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      {/* headline + CTA */}
      <div className={`${reduced ? 'relative mt-12' : 'absolute inset-x-0 bottom-[7svh] md:bottom-[6svh]'} px-6 text-center`}>
        <div data-title data-reveal>
          <SceneText text={STORY_COPY.packet.title} className="mx-auto max-w-3xl text-[clamp(1.8rem,4vw,3.4rem)] leading-[1.06] text-cocoa-900" />
        </div>
        <p data-brand data-reveal className="mt-1 font-display text-[clamp(1.6rem,3.4vw,2.8rem)] italic text-fox-600">
          {STORY_COPY.packet.brand}
        </p>
        <div data-cta data-reveal className="mt-5">
          <Link to="/shop" className="btn btn-primary pointer-events-auto">
            {STORY_COPY.packet.cta}
          </Link>
        </div>
      </div>
    </section>
  )
}

/** Packet mouth (top edge, a little inside) relative to the drops' start line, in px. */
function mouthY(scene: HTMLElement, pack: HTMLElement) {
  const s = scene.getBoundingClientRect()
  const box = pack.parentElement!.getBoundingClientRect()
  return box.top - s.top + box.height * 0.1
}
