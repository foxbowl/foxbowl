import { useText } from '@/lib/language'
import { Link } from 'react-router'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { getLenis } from '@/lib/lenis'
import { animateRange, flavours } from './animateRange'
import leaf from '@/assets/hero/mint-leaf.webp'
import dust from '@/assets/hero/chilli-dust.webp'
import onion from '../../../assets/product-photos/Roasted Fox Nuts Snack - Cream & Onion Fanti Masala.jpg'
import peri from '../../../assets/product-photos/100g Roasted Fox Nuts Peri Peri Masala.jpg'
import cheese from '../../../assets/product-photos/100g with Cheese Masala Sachet Fox Nuts.jpg'
import mint from '../../../assets/product-photos/100g Pudina Makhana Crunchy Roasted Fox Nuts.jpg'
import cheddarJar from '../../../assets/product-photos/Cheddar Cheese Powder 100g.jpg'
import periJar from '../../../assets/product-photos/Peri Peri Powder Seasoning 100g .jpg'
import mintJar from '../../../assets/product-photos/Pudina Powder 100g.jpg'
import garnish from '@/assets/hero/garnish.webp'
import puff from '@/assets/cutouts/makhana-1.webp'
import puff2 from '@/assets/cutouts/makhana-2.webp'
import './ProductHero.css'

const mobile = import.meta.glob<string>('/src/assets/hero/mobile/{garnish,chilli-dust}.webp', { eager: true, import: 'default' })
const lineup = [onion, peri, cheese, mint, cheddarJar, periJar, mintJar]

const ingredients = {
  cheese: ['cheddar', 'cubes'],
  chilli: ['pepper', 'slices'],
  mint: ['leaf', 'leaf'],
  onion: ['rings', 'wedge'],
  assorted: ['cheddar', 'leaf', 'pepper', 'rings'],
} as const

function FloatingIngredients({ flavour }: { flavour: keyof typeof ingredients }) {
  const pair = ingredients[flavour]
  const pieces = flavour === 'assorted'
    ? ['leaf', 'cheddar', 'puff', 'pepper', 'rings', 'puff', 'leaf', 'cubes']
    : [pair[0], 'puff', pair[1], 'foxnut', pair[0], 'puff', pair[1], 'foxnut', pair[0], 'puff', pair[1], 'foxnut']
  return (
    <div className={`scatter scatter-${flavour}`} aria-hidden="true">
      {pieces.map((piece, i) => <span key={i} className={`bit bit-${piece}`} />)}
    </div>
  )
}

export function ProductHero() {
  const t = useText()
  const hero = useRef<HTMLElement>(null)
  useGSAP(() => animateRange(hero.current!), { scope: hero })

  function advance() {
    const track = hero.current!
    const distance = track.offsetHeight - track.firstElementChild!.clientHeight
    const step = distance / (flavours.length + 1)
    const next = step ? Math.round(-track.getBoundingClientRect().top / step) + 1 : 0
    const target = step && next <= flavours.length + 1
      ? track.offsetTop + step * next
      : track.offsetTop + track.offsetHeight - 72
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(target, { duration: 1.1 })
    else window.scrollTo(0, target)
  }

  return (
    <section ref={hero} className="range-track" aria-labelledby="range-title">
      <div className="range-hero">
        <FloatingIngredients flavour="assorted" />
        {flavours.map(({ ingredient, name, color, glow, tint, tagline, slug }, i) => (
          <div key={name} className="range-scene" style={{ color, background: `radial-gradient(ellipse at center, ${glow}, ${tint} 76%)` }}>
            <FloatingIngredients flavour={ingredient} />
            <div className="flavour-heading">
              <h2>{name}</h2>
              <p>{tagline}</p>
              <Link to={`/product/${slug}`} aria-label={`Shop now for ${name}`}>{t('Shop Now')} ↗</Link>
            </div>
            <div className="flavour-shadow" />
            {i === 1 && <img src={dust} srcSet={`${mobile['/src/assets/hero/mobile/chilli-dust.webp']} 380w, ${dust} 740w`} sizes="(max-width: 767px) 48vw, 740px" alt="" className="range-dust" fetchPriority="low" />}
            {i === 2 && Array.from({ length: 8 }, (_, n) => <img key={n} src={leaf} className="range-leaf" alt="" fetchPriority="low" />)}
          </div>
        ))}
        <div className="range-inner">
          <div className="range-copy">
            <h1 id="range-title">One crunch.<br /><span>Endless <br />flavours.</span></h1>
            <svg viewBox="0 0 280 30" aria-hidden="true">
              <path d="M5 24Q118 -5 226 8Q166 9 98 26Q194 5 275 20" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p>{t('Roasted makhana & bold seasonings')}</p>
            <Link to="/shop">{t('Explore products')} <span aria-hidden="true">→</span></Link>
          </div>
          <div className="range-art" role="img" aria-label="Cream and Onion, Peri Peri, Cheese and Pudina makhana with Cheddar Cheese, Peri Peri and Pudina seasoning jars">
            {lineup.map(src =>
              <div className="range-item" key={src}><div className="range-depth">
                <img src={src} width="1254" height="1254" alt="" />
              </div></div>
            )}
            <div className="range-shadow" />
            <img className="range-garnish" src={garnish} srcSet={`${mobile['/src/assets/hero/mobile/garnish.webp']} 780w, ${garnish} 1550w`} sizes="(max-width: 767px) 85vw, 55vw" alt="" />
            {[puff, puff2, puff, puff2].map((src, i) => <img className="range-puff" key={i} src={src} alt="" />)}
          </div>
        </div>
        <button type="button" className="range-scroll" onClick={advance}>
          <span aria-hidden="true">↓</span><span className="range-label">{t('Scroll to explore')}</span>
        </button>
      </div>
    </section>
  )
}

