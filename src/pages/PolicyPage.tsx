import { Link, useLocation } from 'react-router'
import { CONTACT, INDIA_SHIPPING, whatsappUrl } from '@/data/site'
import { defaults } from '@/lib/pageInfo'
import { usePageMeta } from '@/lib/meta'
import { allowed, enabled, toggleAnalytics } from '@/lib/analytics'
import { useText } from '@/lib/language'

const sections = {
  '/privacy': [
    ['On this device', 'Your browser remembers your bowl, language choice and recipe checklist. Clear site data to remove them. The checkout form keeps your address in memory while the page is open.'],
    ['WhatsApp orders', 'Opening the order draft passes your name, phone, address and items to WhatsApp in a link that may appear in browser history. Send the message to share these details with Foxbowl for order confirmation and delivery.'],
    ['Other services', 'The contact map loads from Google. WhatsApp and Google Maps handle your visits under their own privacy settings.'],
  ],
  '/terms': [
    ['Before you order', 'Check the flavour, pack size and quantity in your bowl. A seasoning jar and a makhana packet are separate products.'],
    ['Confirmation', 'Sending a WhatsApp request starts a conversation. Check availability, final price, delivery charges and payment method with Foxbowl before confirming. Cash on delivery is unavailable. Confirm payment arrangements with Foxbowl on WhatsApp.'],
    ['Product information', 'Read the label on your pack for ingredients, allergens, storage instructions and expiry dates. Contact us if you need clarification before buying.'],
  ],
  '/shipping': [
    ['Delivery in India', `${INDIA_SHIPPING} Send your PIN code on WhatsApp to confirm the exact charge. Cash on delivery is unavailable.`],
    ['International delivery', 'We ship outside India too. Send us your country, postal code and product quantities on WhatsApp for delivery charges and an estimated arrival date.'],
    ['Changes and cancellations', 'To change your address, update quantities or cancel a request, contact Foxbowl with your order details as soon as possible. Ask which changes are still possible.'],
    ['Replacements', 'Report a problem on WhatsApp within 7 days of delivery. For a damaged item, record a video showing the damage and send it with your order details. Contact us for return instructions so we can arrange a replacement.'],
    ['Refunds', 'If a refund is approved, Foxbowl processes it within 48 hours.'],
  ],
}

export function PolicyPage() {
  const path = useLocation().pathname.replace(/\/$/, '') as keyof typeof sections
  const [title, description] = defaults[path]
  usePageMeta(title, description)
  const t = useText()
  return <article className="mx-auto min-h-[70svh] max-w-3xl px-6 pt-32 pb-24">
    <Link to="/#contact" className="eyebrow text-fox-600">Foxbowl · {t('Help')}</Link>
    <h1 className="mt-4 mb-10 text-4xl md:text-6xl">{title}</h1>
    {sections[path].map(([heading, body]) => <section key={heading} className="mb-7">
      <h2 className="mb-2 text-2xl">{heading}</h2><p className="leading-7 text-ink-soft">{body}</p>
    </section>)}
    {path === '/privacy' && enabled && <section className="mb-7">
      <h2 className="text-2xl">Google Analytics</h2>
      <p>Optional page visit measurement uses Google Analytics and cookies. You can change your choice here.</p>
      <button className="mt-3 underline" onClick={toggleAnalytics}>{allowed() ? 'Disable analytics' : 'Allow analytics'}</button>
    </section>}
    <div className="flex flex-wrap items-center gap-5 border-t border-line pt-6">
      <a href={whatsappUrl()} className="btn btn-primary" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
      <a href={'mailto:'+CONTACT.email} className="underline">{CONTACT.email}</a>
    </div>
  </article>
}
