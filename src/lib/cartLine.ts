import { formatPrice, getProduct } from '@/data/products'
import type { CartLine } from '@/store/cart'
import { whatsappUrl } from '@/data/site'
import { packetThumb } from './responsive'

export function viewLine(line: CartLine) {
  const p = getProduct(line.slug)
  if (!p) return null
  const photo = p.images.placeholder ? null : import.meta.env.DEV ? p.images.front : '/share/' + p.slug + '.jpg'
  return { photo, title: p.name, subtitle: p.weight, image: packetThumb(p.images.front), href: `/product/${p.slug}`, price: p.price, mrp: p.mrp }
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
  return { views, subtotal, mrp, savings }
}

export type Delivery = Record<'name' | 'phone' | 'address' | 'city' | 'state' | 'pin', string>

export function whatsappOrderUrl(lines: CartLine[], d: Delivery) {
  const { views, subtotal, mrp, savings } = cartTotals(lines)
  const rows = views.flatMap(({ line, view }) => {
    const price = view.price == null ? '' : ' — ' + formatPrice(view.price * line.qty)
    const item = '• ' + line.qty + ' × ' + view.title + price
    return view.photo && import.meta.env.PROD && location.protocol === 'https:'
      ? [item, 'Photo: ' + new URL(view.photo, location.origin).href]
      : [item]
  })
  return whatsappUrl([
    "Hi Foxbowl! I'd like to place an order.",
    '', '*Order details*', ...rows,
    ...(mrp == null ? [] : ['MRP: ' + formatPrice(mrp)]),
    ...(savings ? ['Savings: ' + formatPrice(savings)] : []),
    ...(subtotal == null ? [] : ['Subtotal: ' + formatPrice(subtotal)]),
    '', '*Customer details*',
    'Name: ' + d.name.trim(),
    'Mobile: ' + d.phone.trim(),
    '', '*Delivery address*',
    'Address: ' + d.address.trim(),
    'City: ' + d.city.trim(),
    'State: ' + d.state.trim(),
    'PIN code: ' + d.pin.trim(),
    '', 'Please confirm availability, total including delivery, payment options and delivery date.',
  ].join('\n'))
}
