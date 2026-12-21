import { Link } from 'react-router'
import pond from '@/assets/story/pond.webp'
import { FOUNDERS } from '@/data/site'
import { Reveal, SectionHeading } from './Reveal'

export function AboutUs() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <div className="container-site">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="about-title" eyebrow="About us" title={<>The vision behind <em className="text-fox-600">Foxbowl</em></>} />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                {FOUNDERS[0].name} and {FOUNDERS[1].name} launched the Foxbowl brand on 1 January 2026 in <Link to="/contact" className="underline underline-offset-4">Surat, Gujarat</Link> to make healthier food choices part of everyday life across India.
              </p>
              <p>
                They began with makhana from the ponds of Bihar. Each pouch comes with a separate seasoning sachet, so you can choose how much flavour to add. The founders plan to bring that same attention to taste and quality to a wider range of foods.
              </p>
              <p className="font-display text-2xl italic text-cocoa-700">हर दाने में माँ का प्यार</p>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative">
            <img src={pond} alt="A still lotus pond at dawn in Bihar, where makhana grows" loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-[0_40px_80px_-45px_rgba(92,52,39,0.6)]" />
            <p className="absolute -bottom-5 left-6 rounded-full bg-cream-50 px-4 py-2 text-sm font-medium text-cocoa-700 shadow-[0_10px_30px_-12px_rgba(92,52,39,0.45)]">Grown in the ponds of Bihar</p>
          </Reveal>
        </div>

        <h2 id="founders" className="mt-20 text-center text-4xl md:text-5xl">Meet our <em className="text-fox-600">founders</em></h2>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <Reveal as="li" key={f.name} delay={i * 0.08} className="text-center">
              <img src={f.photo} alt={f.name} width={640} height={640} loading="lazy"
                className="mx-auto aspect-square w-full max-w-xs rounded-[2rem] object-cover shadow-lg" />
              <h3 className="mt-5 text-3xl">{f.name}</h3>
              <p className="eyebrow mt-2 text-fox-600">Co-founder</p>
              <p className="mt-4 font-semibold">{f.role}</p>
              <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ink-soft">{f.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
