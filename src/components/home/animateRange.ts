import { introDelay } from '@/lib/boot'
import { gsap } from '@/lib/gsap'

// Indices follow the back row of pouches, then the three jars in ProductHero.
export const flavours = [
  { name: 'Cheese Mania', slug: 'roasted-makhana-100g', tagline: 'Rich cheese in every crunch.', ingredient: 'cheese', pack: 2, jar: 4, color: '#853809', glow: '#fff9dc', tint: '#ffc452' },
  { name: 'Peri Peri', slug: 'peri-peri-makhana', tagline: 'A tangy kick of chilli.', ingredient: 'chilli', pack: 1, jar: 5, color: '#9d1609', glow: '#fff1d9', tint: '#ff9880' },
  { name: 'Tangy Pudina', slug: 'pudina-makhana', tagline: 'Cool mint with a tangy twist.', ingredient: 'mint', pack: 3, jar: 6, color: '#164c29', glow: '#ffffdc', tint: '#abe093' },
  { name: 'Cream & Onion', slug: 'cream-onion-makhana', tagline: 'Creamy, savoury and mellow.', ingredient: 'onion', pack: 0, jar: null, color: '#632261', glow: '#fff4dd', tint: '#e3b3e5' },
] as const

export function animateRange(track: HTMLElement) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const stage = track.querySelector<HTMLElement>('.range-hero')!
    const art = stage.querySelector<HTMLElement>('.range-art')!
    const items = Array.from(art.querySelectorAll<HTMLElement>('.range-item'))
    const scenes = stage.querySelectorAll<HTMLElement>('.range-scene')
    const label = stage.querySelector('.range-label')!
    const unit = () => Math.max(110, Math.min(stage.clientWidth * .86, stage.clientHeight * .52, stage.clientHeight < 540 ? stage.clientHeight - 190 : stage.clientHeight - 246))
    const center = (el: HTMLElement, axis: 'x' | 'y') => {
      const horizontal = axis === 'x'
      let pos = (horizontal ? el.offsetWidth : el.offsetHeight) / 2
      for (let node: HTMLElement | null = el; node && node !== stage; node = node.offsetParent as HTMLElement | null)
        pos += horizontal ? node.offsetLeft : node.offsetTop
      return pos
    }

    gsap.from('.range-depth img', {
      yPercent: 45, rotation: i => i % 2 ? 15 : -15, scale: .68, opacity: 0,
      delay: introDelay(), stagger: .075, duration: 1, ease: 'back.out(1.35)',
    })
    gsap.to('.range-puff', { yPercent: 32, rotation: 24, stagger: .45, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    const tl = gsap.timeline({
      defaults: { duration: .76, ease: 'power2.inOut' },
      scrollTrigger: {
        trigger: track, start: 'top top', end: () => '+=' + (track.offsetHeight - stage.offsetHeight),
        invalidateOnRefresh: true, scrub: .28,
      },
      onUpdate() {
        const step = Math.round(tl.time())
        const text = step === 0 ? 'Scroll to explore' : step === 5 ? 'Best sellers' : step === 4 ? 'All products' : 'Next flavour'
        if (label.textContent !== text) label.textContent = text
      },
    })
    const extras = '.scatter-assorted, .range-copy, .range-garnish, .range-puff, .range-shadow'
    tl.to(extras, { autoAlpha: 0, duration: .44 }, 0)
    flavours.forEach((scene, index) => {
      const panel = scenes[index]
      tl.to(panel, { autoAlpha: 1, duration: .55 }, index + .16)
        .from(panel.querySelector('.flavour-heading'), { yPercent: 45, scale: .82 }, index + .12)
        .to(panel, { autoAlpha: 0, duration: .52 }, index + 1.12)
      tl.fromTo(panel.querySelectorAll('.bit'), {
        xPercent: i => i % 2 ? 45 : -45, yPercent: 72, rotation: -42, scale: .4,
      }, { xPercent: 0, yPercent: -35, rotation: 15, scale: 1, stagger: .019, duration: 1.15, ease: 'power2.out' }, index + .2)
      items.forEach((el, i) => {
        const jar = i === scene.jar
        const visible = jar || i === scene.pack
        // Leave room for the separate cheese sachet and the bowl beside the mint jar.
        const dx = jar ? (i === 4 ? .34 : i === 6 ? .26 : .22) : scene.jar === null ? -.02 : -.16
        const size = jar ? (i === 5 ? .76 : .66) : i === 2 ? .85 : i === 3 ? .95 : 1.04
        tl.to(el, {
          x: () => stage.clientWidth / 2 - center(el, 'x') + unit() * (visible ? dx : i % 2 ? .78 : -.78),
          y: () => Math.max(stage.clientHeight * .60, stage.clientHeight / 2 + 58) - center(el, 'y') + unit() * (jar ? .15 : 0),
          scale: () => visible ? unit() * size / el.offsetWidth : .55,
          rotation: visible ? (jar ? 5 : i === 0 ? 4 : i === 1 ? -2 : -6) : i % 2 ? 24 : -24,
          autoAlpha: visible ? 1 : 0,
        }, index + .08)
      })
    })
    tl.to(items, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, stagger: .023 }, 4.04)
      .to(extras, { autoAlpha: 1, duration: .6 }, 4.4)

    tl.fromTo('.range-dust', { scale: .1, rotation: -18 }, {
      scale: 1.15, rotation: 6, duration: 1.35, ease: 'power2.out',
    }, 1.28)
    tl.fromTo('.range-leaf', { scale: .1, rotation: -90 }, {
      x: i => unit() * (i % 2 ? 1 : -1) * (.43 + (i % 3) * .16),
      y: i => unit() * (Math.floor(i / 2) - 1.45) * .26,
      rotation: i => i * 77, scale: i => .65 + (i % 4) * .2,
      stagger: .025, duration: 1.05, ease: 'power2.out',
    }, 2.27)
    return () => { label.textContent = 'Scroll to explore' }
  })

  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const stage = track.querySelector<HTMLElement>('.range-hero')!
    const layers = Array.from(stage.querySelectorAll('.range-depth'), (layer, i) => {
      const quick = (key: string) => gsap.quickTo(layer, key, { duration: .5 })
      const x = quick('x'), y = quick('y'), yaw = quick('rotationY'), pitch = quick('rotationX')
      const depth = i < 4 ? 10 : 23
      return (u: number, v: number) => { x(u * depth); y(v * depth); yaw(10 * u); pitch(-8 * v) }
    })
    function move(event: PointerEvent) {
      const box = stage.getBoundingClientRect()
      layers.forEach(update => update(2 * (event.clientX - box.left) / box.width - 1, 2 * (event.clientY - box.top) / box.height - 1))
    }
    const reset = () => layers.forEach(update => update(0, 0))
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerleave', reset)
    return () => {
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', reset)
    }
  })
  return () => media.revert()
}

