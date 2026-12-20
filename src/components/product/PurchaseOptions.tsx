import { whatsappUrl } from '@/data/site'
import { useText } from '@/lib/language'
import { formatPrice, type Product } from '@/data/products'
import { whatsappOrderUrl } from '@/lib/cartLine'

export function ProductPrice({ product: p, large = false }: { product: Product; large?: boolean }) {
  const t = useText()
  if (p.price == null) return null
  const mrp = p.mrp
  const discount = mrp && p.price != null && mrp > p.price ? Math.floor(100 * (mrp - p.price) / mrp) : 0
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className={large ? 'font-display text-3xl' : 'font-semibold'}>{t(formatPrice(p.price))}</span>
      {mrp === p.price && <span className="text-xs text-ink-soft">MRP</span>}
      {discount > 0 && <s className="text-ink-soft">MRP {formatPrice(mrp)}</s>}
      {discount > 0 && <span className="rounded-full bg-green-100 px-2 py-1 font-bold text-green-900">{discount}% off</span>}
    </div>
  )
}

export function BuyLinks({ product: p, qty = 1 }: { product: Product; qty?: number }) {
  const t = useText()
  const ask = p.price == null
  const href = ask
    ? whatsappUrl(`Hi Foxbowl! What is the price and availability of the Ready to Eat ${p.name}?`)
    : whatsappOrderUrl([{ id: p.slug, slug: p.slug, qty }])
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <a href={href} target="_blank" rel="noopener noreferrer"
        className="rounded-full px-4 py-3 text-sm font-semibold text-green-900 ring-1 ring-green-800/30 hover:bg-green-50">
        {t(ask ? 'Ask price on WhatsApp' : 'Order on WhatsApp')} ↗
      </a>
      {p.stock != null && <span className="text-sm text-green-900">{p.stock} {t('in stock')}</span>}
    </div>
  )
}
