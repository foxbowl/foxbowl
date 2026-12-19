import { defaults } from '@/lib/pageInfo'
import { useLanguage } from '@/lib/language'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { cheeseMania, languages, languageCodes, type Language } from '@/data/recipeLanguages'
import { getProduct } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { Reveal } from '@/components/home/Reveal'
import { usePageMeta } from '@/lib/meta'
import stepsPhoto from '@/assets/story/cheese-steps.webp'
import cheesePhoto from '@/assets/story/square/lifestyle-cheese.webp'

const storeKey = 'foxbowl-recipe-cheese-mania-makhana'
const product = getProduct('roasted-makhana-100g')

export function RecipePage() {
  const [params, setParams] = useSearchParams()
  const { language: preferred, select } = useLanguage()
  const language = languageCodes.find(code => code === params.get('lang'))
    ?? preferred
  const copy = cheeseMania[language]
  function selectLanguage(code: Language) {
    const next = new URLSearchParams(params)
    next.delete('category')
    next.set('lang', code)
    setParams(next, { replace: true, preventScrollReset: true })
    select(code)
  }

  const [checked, setChecked] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(storeKey) ?? '[]')
    } catch {
      return []
    }
  })
  useEffect(() => {
    try { localStorage.setItem(storeKey, JSON.stringify(checked)) } catch { /* In-memory checklist */ }
  }, [checked])
  usePageMeta(language === 'en' ? defaults['/recipes'][0] : copy.title, language === 'en' ? defaults['/recipes'][1] : copy.summary)

  const toggle = (i: number) => setChecked(c => (c.includes(i) ? c.filter(x => x !== i) : [...c, i]))

  return (
    <article lang={language} className="[overflow-wrap:anywhere]">
      <header className="container-site grid items-center gap-10 pt-28 pb-14 md:pt-36 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Recipe language">
            {languageCodes.map(code => (
              <button key={code} type="button" lang={code} aria-pressed={language === code}
                className="min-h-11 rounded-full bg-cream-50 px-4 py-2 text-sm font-medium ring-1 ring-line hover:ring-fox-500 aria-pressed:bg-ink aria-pressed:text-cream-50"
                onClick={() => selectLanguage(code)}>
                {languages[code]}
              </button>
            ))}
          </div>
          <h1 aria-live="polite" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-snug tracking-normal">{copy.title}</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft">{copy.summary}</p>
          <p className="mt-6 inline-flex rounded-2xl bg-cream-50 px-4 py-3 font-medium ring-1 ring-line">{copy.time}</p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-45px_rgba(92,52,39,0.6)] lg:aspect-square">
          <img src={cheesePhoto} alt="" fetchPriority="high" className="h-full w-full object-cover" />
        </div>
      </header>

      <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-14 pb-24 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-20">
        {/* ingredients */}
        <section aria-labelledby="ing-title" className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.75rem] bg-cream-50 p-6 ring-1 ring-line md:p-8">
            <h2 id="ing-title" className="text-2xl">{copy.ingredientsTitle}</h2>

            <ul className="mt-6 space-y-1">
              {copy.ingredients.map((item, i) => {
                const on = checked.includes(i)
                return (
                  <li key={i}>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-cream-100">
                      <input type="checkbox" checked={on} onChange={() => toggle(i)} className="peer sr-only" />
                      <span aria-hidden className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md ring-1 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-fox-500 ${on ? 'bg-fox-500 text-ink ring-fox-500' : 'bg-cream-50 ring-line'}`}>
                        {on && (
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3}>
                            <path d="M5 12l5 5 9-11" />
                          </svg>
                        )}
                      </span>
                      <span className={`flex-1 transition-colors ${on ? 'text-ink-soft line-through' : ''}`}>{item}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
            <div className="mt-5 flex items-center justify-between text-sm text-ink-soft">
              <span>{checked.length} / {copy.ingredients.length}</span>
              {checked.length > 0 && (
                <button
                  type="button"
                  onClick={() => setChecked([])}
                  className="font-medium text-fox-600 hover:underline"
                >
                  {copy.reset}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* method */}
        <section aria-labelledby="method-title">
          <h2 id="method-title" className="text-3xl">
            {copy.method}
          </h2>
          <ol className="mt-8 space-y-8">
            {copy.steps.map((s, i) => (
              <Reveal as="li" key={i} delay={i * 0.05} className="grid grid-cols-[minmax(5rem,28%)_1fr] items-center gap-5 sm:gap-7">
                <div className="relative aspect-square overflow-hidden rounded-2xl shadow-sm">
                  <img src={stepsPhoto} alt="" loading="lazy" decoding="async"
                    className="absolute w-[202%] max-w-none"
                    style={{ left: i % 2 ? '-101%' : '-1%', top: i >= 2 ? '-101%' : '-1%' }} />
                </div>
                <div>
                  <span className="font-display text-3xl leading-none text-fox-600">{i + 1}</span>
                  <p className="mt-2 leading-relaxed sm:text-lg">{s}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          {product && (
            <Reveal className="mt-14">
              <p className="text-sm font-semibold text-ink-soft">{copy.related}</p>
              <div className="mt-5 max-w-xs" lang="en">
                <ProductCard product={product} />
              </div>
            </Reveal>
          )}
        </section>
      </div>
    </article>
  )
}
