import { formatPrice, getProduct } from '@/data/products'
import type { CartLine } from '@/store/cart'
import { whatsappUrl, INDIA_DELIVERY_ESTIMATE, FREE_DELIVERY_MIN } from '@/data/site'
import { origin } from './pageInfo'
import { packetThumb } from './responsive'

export function viewLine(line: CartLine) {
  const p = getProduct(line.slug)
  if (!p) return null
  const photo = p.images.placeholder ? null : import.meta.env.DEV ? p.images.front : '/share/' + p.slug + '.jpg'
  return { photo, title: p.name, subtitle: p.weight, image: packetThumb(p.images.front), href: `/product/${p.slug}`, price: p.price, mrp: p.mrp }
}

export function indiaDeliveryFee(subtotal: number) {
  return subtotal >= FREE_DELIVERY_MIN ? 0 : INDIA_DELIVERY_ESTIMATE
}

export function cartTotals(lines: CartLine[]) {
  const views = lines.flatMap(line => {
    const view = viewLine(line)
    return view ? [{ line, view }] : []
  })
  function total(key: 'price' | 'mrp') {
    let sum = 0
    for (const { line, view } of views) {
      const value = view[key]
      if (value == null) return null
      sum += Math.round(value * 100) * line.qty
    }
    return sum / 100
  }
  const subtotal = total('price')
  const mrp = total('mrp')
  const savings = mrp != null && subtotal != null ? Math.max(0, Math.round((mrp - subtotal) * 100) / 100) : null
  const deliveryFee = subtotal == null || !views.length ? null : indiaDeliveryFee(subtotal)
  const estimatedTotal = subtotal == null || deliveryFee == null ? null : subtotal + deliveryFee
  return { views, subtotal, mrp, savings, deliveryFee, estimatedTotal }
}

export type Delivery = Record<'name' | 'phone' | 'address' | 'city' | 'state' | 'pin', string>

export function whatsappOrderUrl(lines: CartLine[], d?: Delivery, international = false) {
  const { views, subtotal, mrp, savings, deliveryFee, estimatedTotal } = cartTotals(lines)
  const rows = views.flatMap(({ line, view }) => {
    const price = view.price == null ? '' : ' — ' + formatPrice(view.price * line.qty)
    const item = '• ' + line.qty + ' × ' + view.title + price
    return view.photo && import.meta.env.PROD
      ? [item, 'Photo: ' + new URL(view.photo, origin).href]
      : [item]
  })
  return whatsappUrl([
    international ? "Hi Foxbowl! I'd like an international shipping quote." : "Hi Foxbowl! I'd like to place an order.",
    '', '*Order details*', ...rows,
    ...(mrp == null ? [] : ['MRP: ' + formatPrice(mrp)]),
    ...(savings ? ['Savings: ' + formatPrice(savings)] : []),
    ...(subtotal == null ? [] : ['Subtotal: ' + formatPrice(subtotal)]),
    ...(!international && deliveryFee != null && estimatedTotal != null ? [
      deliveryFee === 0 ? 'Delivery in India: Free' : 'Estimated delivery in India: ' + formatPrice(deliveryFee) + ' (varies by city)',
      (deliveryFee === 0 ? 'Total: ' : 'Estimated total: ') + formatPrice(estimatedTotal),
    ] : []),
    ...(d ? [
      '', '*Customer details*',
      'Name: ' + d.name.trim(),
      'Mobile: ' + d.phone.trim(),
      '', '*Delivery address*',
      'Address: ' + d.address.trim(),
      'City: ' + d.city.trim(),
      'State: ' + d.state.trim(),
      'PIN code: ' + d.pin.trim(),
    ] : []),
    '', international ? 'Country and postal code: ' : 'Please confirm availability, total including delivery, payment options and delivery date.',
  ].join('\n'))
}
