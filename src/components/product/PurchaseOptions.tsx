import { useText } from '@/lib/language'
import { formatPrice, type Product } from '@/data/products'
import { whatsappUrl } from '@/data/site'

export function ProductPrice({ product: p, large = false }: { product: Product; large?: boolean }) {
  const t = useText()
  const mrp = p.mrp
  const discount = mrp && p.price != null && mrp > p.price ? Math.floor(100 * (mrp - p.price) / mrp) : 0
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className={large ? 'font-display text-3xl' : 'font-semibold'}>{t(formatPrice(p.price))}</span>
      {discount > 0 && <s className="text-ink-soft">MRP {formatPrice(mrp)}</s>}
      {discount > 0 && <span className="rounded-full bg-green-100 px-2 py-1 font-bold text-green-900">{discount}% off</span>}
    </div>
  )
}

export function BuyLinks({ product: p }: { product: Product }) {
  const t = useText()
  const links = Object.entries(p.links).filter((entry): entry is [string, string] => !!entry[1])
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {links.map(([name, url]) => (
        <a key={name} href={url} target="_blank" rel="noopener noreferrer"
          className="rounded-full bg-ink px-4 py-3 text-sm font-semibold text-cream-50 hover:bg-fox-600">
          {t('Buy on')} {name[0].toUpperCase() + name.slice(1)} ↗
        </a>
      ))}
      {!links.length && p.price == null && (
        <a href={whatsappUrl(`Hi Foxbowl! What is the price of ${p.name}?`)} target="_blank" rel="noopener noreferrer"
          className="rounded-full px-4 py-3 text-sm font-semibold text-green-900 ring-1 ring-green-800/30 hover:bg-green-50">
          {t('Ask price on WhatsApp')} ↗
        </a>
      )}
    </div>
  )
}
