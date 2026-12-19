import { formatPrice } from '@/data/products'
import { cartTotals } from '@/lib/cartLine'
import { useCart } from '@/store/cart'
import { useText } from '@/lib/language'

export function CartTotals() {
  const { mrp, savings, subtotal } = cartTotals(useCart(s => s.lines))
  const t = useText()
  return (
    <dl className="space-y-2 text-sm">
      {mrp != null && <div className="flex justify-between"><dt>{t('Total MRP')}</dt><dd>{formatPrice(mrp)}</dd></div>}
      {!!savings && <div className="flex justify-between font-semibold text-green-800"><dt>{t('You save')}</dt><dd>{formatPrice(savings)}</dd></div>}
      <div className="flex flex-wrap justify-between gap-1 font-semibold">
        <dt>{t('Subtotal')}</dt><dd>{subtotal == null ? t('Confirm on WhatsApp') : formatPrice(subtotal)}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-1 text-ink-soft"><dt>{t('Delivery')}</dt><dd>{t('Confirm on WhatsApp')}</dd></div>
    </dl>
  )
}
