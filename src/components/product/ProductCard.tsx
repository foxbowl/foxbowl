import { useText } from '@/lib/language'
import { useState } from 'react'
import { ProductPrice, BuyLinks } from './PurchaseOptions'
import { Link } from 'react-router'
import { categoryLabel, productAccent, familyOf, sizeLabel, type Product } from '@/data/products'
import { useCart } from '@/store/cart'
import { packetImg } from '@/lib/responsive'

const CARD_SIZES = '(max-width: 639px) 80vw, (max-width: 1279px) 40vw, 380px'

/** Shop card: hover shows the pack's back side (brief, section 3). The quick-add sits outside the link. */
/** `priority`: the card is above the fold, so its front image loads at once (it is often the LCP). */
export function ProductCard({ product, priority = false, chooseSize = false }: { product: Product; priority?: boolean; chooseSize?: boolean }) {
  const t = useText()
  const variants = chooseSize ? familyOf(product) : [product]
  const [selected, setSelected] = useState(product.slug)
  const p = variants.find(v => v.slug === selected) ?? product
  const add = useCart(s => s.add)
  const ready = p.category === 'ready-to-eat'
  const open = useCart(s => s.open)
  return (
    <article className="relative">
      <Link to={`/product/${p.slug}`} className="group block">
        <div className={`relative ${ready ? 'aspect-square' : 'aspect-[4/5]'} overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-40px_rgba(92,52,39,0.6)] ${p.images.catalogue ? 'bg-white' : 'bg-gradient-to-b from-cream-200 to-cream-300/60'}`}>
          {!p.images.catalogue && <>
            <div aria-hidden className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(circle at 50% 35%, ${productAccent(p)}33, transparent 60%)` }} />
            <div aria-hidden className="absolute inset-x-[14%] bottom-[7%] h-[9%] rounded-[50%] bg-cocoa-900/15 blur-xl" />
          </>}
          {p.badge && <span className="absolute left-4 top-4 z-10 rounded-full bg-cream-50 px-3 py-1 text-xs font-semibold text-cocoa-700">{p.badge}</span>}
          <img {...packetImg(p.images.front, CARD_SIZES)} alt={p.name} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" className={`absolute inset-0 h-full w-full object-contain ${ready ? '' : p.images.catalogue ? 'p-2' : 'p-9'} transition-[opacity,transform] duration-700 ease-soft ${p.images.back ? 'group-hover:opacity-0' : 'mix-blend-multiply'} ${p.images.placeholder ? 'scale-50 opacity-60' : 'group-hover:scale-[1.04]'}`} />
          {p.images.back && <img {...packetImg(p.images.back, CARD_SIZES)} alt="" aria-hidden loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-[1.03] object-contain p-2 opacity-0 transition-[opacity,transform] duration-700 ease-soft group-hover:scale-100 group-hover:opacity-100" />}
          {p.images.placeholder && <span className="absolute inset-x-0 bottom-4 text-center text-[11px] font-medium text-cocoa-700/70">{t('Photo coming soon')}</span>}
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
              <span aria-hidden className="h-2 w-2 rounded-full" style={{ background: productAccent(p) }} />
              {t(categoryLabel(p))} · {sizeLabel(p)}
            </p>
            <h3 className="mt-1.5 text-xl leading-snug transition-colors group-hover:text-fox-600">{p.name}</h3>
          </div>
        </div>
      </Link>
      {p.price != null && <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
        {variants.length > 1 && variants.map(v => (
          <button key={v.slug} type="button" aria-pressed={v.slug === p.slug}
            onClick={() => setSelected(v.slug)}
            className="rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-line aria-pressed:bg-ink aria-pressed:text-cream-50">
            {v.weight}
          </button>
        ))}
        <ProductPrice product={p} />
      </div>}
      {(chooseSize || p.price == null) && <BuyLinks product={p} />}
      {p.price != null && <button
        type="button"
        onClick={() => {
          add(p.slug)
          open()
        }}
        aria-label={`Add ${p.name} to bowl`}
        className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink text-cream-50 transition-[background-color,transform] duration-300 hover:scale-105 hover:bg-fox-500"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>}
    </article>
  )
}
