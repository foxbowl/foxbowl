import { FREE_DELIVERY_MIN } from '@/data/site'
import { formatPrice } from '@/data/products'
import { cartTotals } from '@/lib/cartLine'
import { useCart } from '@/store/cart'
import { useText } from '@/lib/language'

export function CartTotals() {
  const { mrp, savings, subtotal, deliveryFee, estimatedTotal } = cartTotals(useCart(s => s.lines))
  const free = deliveryFee === 0
  const t = useText()
  return (
    <dl className="space-y-2 text-sm">
      {mrp != null && mrp !== subtotal && <div className="flex justify-between"><dt>{t('Total MRP')}</dt><dd>{formatPrice(mrp)}</dd></div>}
      {!!savings && <div className="flex justify-between font-semibold text-green-800"><dt>{t('You save')}</dt><dd>{formatPrice(savings)}</dd></div>}
      <div className="flex flex-wrap justify-between gap-1 font-semibold">
        <dt>{t('Subtotal')}</dt><dd>{subtotal == null ? t('Confirm on WhatsApp') : formatPrice(subtotal)}</dd>
      </div>
      {deliveryFee != null && <div className="flex flex-wrap justify-between gap-1 text-ink-soft">
        <dt>{t(free ? 'Delivery in India' : 'Estimated delivery in India')}</dt>
        <dd className={free ? 'font-semibold text-green-800' : ''}>{free ? t('Free') : '≈ ' + formatPrice(deliveryFee)}</dd>
      </div>}
      {estimatedTotal != null && <div className="flex flex-wrap justify-between gap-1 border-t border-line pt-2 text-base font-bold">
        <dt>{t(free ? 'Total' : 'Estimated total')}</dt><dd>{!free && '≈ '}{formatPrice(estimatedTotal)}</dd>
      </div>}
      <div className="text-xs leading-relaxed text-ink-soft">
        <dt>{!free && t('Delivery fees vary by city.') + ' '}{t('Free delivery in India on orders of {min} or more.').replace('{min}', formatPrice(FREE_DELIVERY_MIN))}</dt>
        <dd>{t('4–5 days in India · No COD')}</dd>
      </div>
    </dl>
  )
}
