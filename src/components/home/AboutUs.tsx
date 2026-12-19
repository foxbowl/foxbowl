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
            <SectionHeading id="about-title" eyebrow="About us" title={<>A family snack, <em className="text-fox-600">from Bihar’s ponds</em>.</>} />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-lg text-ink-soft">
              <p>
                Foxbowl is a <Link to="/contact" className="underline underline-offset-4">makhana seller in Surat</Link>, Gujarat, India. Our makhana comes from the ponds of Bihar.
                The seeds are gathered, dried and roasted until they pop into light, crunchy bites.
              </p>
              <p>
                At Foxbowl, you choose the finish. Open a pouch, sprinkle in a little seasoning
                from the sachet and give it a shake. Keep it mild or turn up the heat.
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
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-ink-soft">
          Divyesh Sojitra and Vaibhav Chovatiya are the co-founders of Foxbowl in Surat, Gujarat.
          Their range brings together whole makhana, flavoured pouches and seasoning jars for home kitchens.
        </p>
        <ul className="mx-auto mt-10 grid max-w-3xl gap-10 sm:grid-cols-2">
          {FOUNDERS.map((f, i) => (
            <Reveal as="li" key={f.name} delay={i * 0.08} className="text-center">
              <img src={f.photo} alt={f.name} width={640} height={640} loading="lazy"
                className="mx-auto aspect-square w-full max-w-xs rounded-[2rem] object-cover shadow-lg" />
              <h3 className="mt-5 text-3xl">{f.name}</h3>
              <p className="eyebrow mt-2 text-fox-600">Co-founder</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
