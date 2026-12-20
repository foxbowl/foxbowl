import { FREE_DELIVERY_MIN } from '@/data/site'
import { useText } from '@/lib/language'
import { useSearchParams } from 'react-router'
import { CATEGORIES, products, familyOf, formatPrice } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { PageIntro } from '@/components/PageIntro'
import { defaults } from '@/lib/pageInfo'
import { usePageMeta } from '@/lib/meta'

export function ShopPage() {
  const t = useText()
  const [params, setParams] = useSearchParams()
  usePageMeta(...defaults['/shop'])

  const category = CATEGORIES.find(c => c.id === params.get('category'))?.id
  const available = products.filter(p => (!category || p.category === category) && familyOf(p)[0] === p)
  const groups = CATEGORIES.map(c => ({
    ...c,
    items: available.filter(p => p.category === c.id),
  })).filter(group => group.items.length > 0)

  const chip = (on: boolean) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors ${on ? 'bg-ink text-cream-50 ring-ink' : 'bg-cream-50 text-ink ring-line hover:ring-ink/40'}`

  return (
    <>
      <PageIntro eyebrow={t('Shop')} title={<>{t('Makhana')} <em className="text-fox-600">{t('& powders')}</em></>}>
        {t('Choose roasted makhana, a seasoning to sprinkle on top or ground makhana for cooking.')}
        <p className="mt-3 text-sm font-semibold text-green-800">{t('Free delivery in India on orders of {min} or more.').replace('{min}', formatPrice(FREE_DELIVERY_MIN))}</p>
      </PageIntro>

      <section className="container-site pb-24 md:pb-32" aria-label="Products">
        <div className="mb-10 flex flex-wrap items-center gap-3 border-b border-line pb-7" role="group" aria-label="Product category">
          {[{ id: '', label: 'All products' }, ...CATEGORIES].map(({ id, label }) => {
            const selected = (category ?? '') === id
            return (
              <button type="button" key={id} aria-pressed={selected} className={chip(selected)}
                onClick={() => setParams(id ? { category: id } : {}, { preventScrollReset: true })}>
                {t(label)}
              </button>
            )
          })}
          <p className="text-sm text-ink-soft sm:ml-auto" aria-live="polite">
            {available.length} {available.length === 1 && t('products') === 'products' ? 'product' : t('products')}
          </p>
        </div>

        {groups.map(({ id, label, items }, groupIndex) => (
          <div key={id} className="mt-10">
            <h2 className={category ? 'sr-only' : 'mb-6 text-3xl'}>{t(label)}</h2>
            <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <li key={p.slug}>
                  <ProductCard product={p} chooseSize priority={groupIndex === 0 && i < 3} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
