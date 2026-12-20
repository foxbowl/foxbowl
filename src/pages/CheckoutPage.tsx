import { OrderPhotos } from '@/components/product/OrderPhotos'
import { scrollToTop } from '@/lib/lenis'
import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { CartTotals } from '@/components/layout/CartTotals'
import { WhatsAppIcon } from '@/components/icons/SocialIcons'
import { cartTotals, whatsappOrderUrl, type Delivery } from '@/lib/cartLine'
import { formatPrice } from '@/data/products'
import { useCart, type CartLine } from '@/store/cart'
import { usePageMeta } from '@/lib/meta'
import { useText } from '@/lib/language'

const fields = [
  ['name', 'Full name', 'name', 80],
  ['phone', 'Mobile number', 'tel', 18],
  ['address', 'House, street and area', 'street-address', 220],
  ['city', 'City', 'address-level2', 70],
  ['state', 'State', 'address-level1', 70],
  ['pin', 'PIN code', 'postal-code', 6],
] as const

export function CheckoutPage() {
  const t = useText()
  const { lines, open, removeSent } = useCart()
  const confirmRef = useRef<HTMLDialogElement>(null)
  const [sentItems, setSentItems] = useState<CartLine[]>([])
  const [draft, setDraft] = useState<CartLine[]>([])
  const { views } = cartTotals(lines)
  const [delivery, setDelivery] = useState<Delivery>({ name: '', phone: '', address: '', city: '', state: '', pin: '' })
  const [review, setReview] = useState(false)
  usePageMeta('Checkout', 'Review your Foxbowl items and confirm delivery on WhatsApp.')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const phone = delivery.phone.replace(/[\s-]/g, '').replace(/^(?:\+?91|0)(?=\d{10}$)/, '')
    if (!/^[6-9]\d{9}$/.test(phone)) {
      const input = event.currentTarget.elements.namedItem('phone') as HTMLInputElement
      input.setCustomValidity(t('Enter a valid Indian mobile number'))
      input.reportValidity()
      return
    }
    setReview(true)
    document.getElementById('order-title')?.focus({ preventScroll: true })
    scrollToTop()
  }

  function openWhatsApp() {
    setDraft(lines)
    confirmRef.current?.showModal()
    window.open(whatsappOrderUrl(lines, delivery), '_blank', 'noopener,noreferrer')
  }

  function finishOrder() {
    confirmRef.current?.close()
    setSentItems(draft)
    // Include changes made in another tab while WhatsApp was open.
    useCart.persist.rehydrate()
    removeSent(draft)
    scrollToTop()
  }

  if (sentItems.length) return (
    <section role="status" className="container-site min-h-[65svh] py-36 text-center">
      <span aria-hidden className="mx-auto grid size-14 place-items-center rounded-full bg-green-100 text-3xl text-green-800">✓</span>
      <h1 className="mt-5 text-4xl">{t('Thanks for your message!')}</h1>
      <p className="mt-4">{!views.length && t('Your bowl is empty.')} {t('Check WhatsApp for order confirmation.')}</p>
      <OrderPhotos views={cartTotals(sentItems).views} />
      <Link className="btn btn-primary mt-8" to="/shop" replace>{t('Continue shopping')}</Link>
    </section>
  )

  if (!views.length) return (
    <div className="container-site min-h-[60svh] py-40 text-center">
      <h1 className="mb-6 text-4xl">{t('Your bowl is empty.')}</h1>
      <Link className="btn btn-primary" to="/shop">{t('Browse the shop')}</Link>
    </div>
  )
  return (
    <section className="container-site pt-28 pb-24 md:pt-36">
      <p className="eyebrow text-fox-600">{review ? '02 / 02' : '01 / 02'} · {t('Checkout')}</p>
      <h1 id="order-title" tabIndex={-1} className="mt-3 mb-9 text-4xl outline-none md:text-6xl">{t(review ? 'Review your order' : 'Delivery details')}</h1>
      {!review && <a href={whatsappOrderUrl(lines, undefined, true)} target="_blank" rel="noopener noreferrer"
        className="mb-6 inline-block text-sm font-semibold text-green-900 underline underline-offset-4">
        {t('Outside India? Get a shipping quote on WhatsApp')} ↗
      </a>}
      <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
        {review ? (
          <div className="rounded-3xl bg-cream-50 p-6 ring-1 ring-line sm:p-9">
            <h2 className="text-2xl">{t('Delivery details')}</h2>
            <address className="my-5 leading-7 wrap-anywhere not-italic">
              <strong>{delivery.name}</strong><br />{delivery.phone}<br />{delivery.address}<br />
              {delivery.city}, {delivery.state} – {delivery.pin}
            </address>
            <button onClick={() => setReview(false)} className="font-semibold underline">{t('Edit address')}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-5 rounded-3xl bg-cream-50 p-6 ring-1 ring-line sm:grid-cols-2 sm:p-9">
            {fields.map(([key, label, autoComplete, max]) => (
              <label key={key} className={`text-sm font-medium ${key === 'name' || key === 'address' ? 'sm:col-span-2' : ''}`}>
                {t(label)}
                <input name={key} autoComplete={autoComplete} required maxLength={max} value={delivery[key]}
                  type={key === 'phone' ? 'tel' : 'text'} inputMode={key === 'pin' ? 'numeric' : undefined}
                  pattern={key === 'pin' ? '[1-9][0-9]{5}' : '.*\\S.*'}
                  placeholder={key === 'pin' ? '395013' : undefined}
                  className="mt-2 block w-full min-w-0 rounded-xl bg-white px-4 py-3 text-base ring-1 ring-line"
                  onChange={e => { e.target.setCustomValidity(''); setDelivery({ ...delivery, [key]: e.target.value }) }} />
              </label>
            ))}
            <button className="btn btn-primary justify-center sm:col-span-2">{t('Review your order')} →</button>
          </form>
        )}
        <div className="rounded-3xl bg-cream-200/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl">{t('Order summary')}</h2>
            <button onClick={open} className="text-sm font-semibold underline">{t('Edit bowl')}</button>
          </div>
          <ul className="my-5 divide-y divide-line border-y border-line">
            {views.map(({ line, view }) => (
              <li key={line.id} className="flex items-center gap-3 py-4 text-sm">
                <img src={view.image} className="h-14 w-14 object-contain mix-blend-multiply" alt="" />
                <span className="flex-1">{line.qty} × {view.title}</span>
                {view.price != null && <strong>{formatPrice(view.price * line.qty)}</strong>}
              </li>
            ))}
          </ul>
          <CartTotals />
          {review && <>
            <p className="mt-6 text-sm leading-relaxed">{t('WhatsApp opens a draft with your address. Send it to request confirmation.')}</p>
            <button type="button" onClick={openWhatsApp}
              className="btn mt-4 w-full justify-center bg-[#087b47] text-white">
              <WhatsAppIcon className="h-5 w-5 shrink-0" />{t('Confirm on WhatsApp')}
            </button>
            <dialog ref={confirmRef} aria-labelledby="sent-title" data-lenis-prevent
              className="fixed inset-0 m-auto w-[90vw] max-w-sm rounded-3xl bg-cream-50 p-7 text-center text-ink shadow-xl backdrop:bg-black/50">
              <WhatsAppIcon className="mx-auto mb-4 size-10 text-green-800" />
              <h2 id="sent-title" className="text-2xl">{t('Did you send the order on WhatsApp?')}</h2>
              <button type="button" className="btn btn-primary mt-6 w-full justify-center" onClick={finishOrder}>
                {t('Yes, clear my bowl')}
              </button>
              <button type="button" className="mt-2 w-full py-3 font-medium underline" onClick={() => confirmRef.current?.close()}>
                {t('Not yet, keep my items')}
              </button>
            </dialog>
            <OrderPhotos views={views} />
          </>}
          <p className="mt-5 flex flex-wrap gap-4 text-sm underline">
            <Link to="/privacy" target="_blank">{t('Privacy')}</Link>
            <Link to="/shipping" target="_blank">{t('Shipping')}</Link>
            <Link to="/terms" target="_blank">{t('Terms')}</Link>
          </p>
        </div>
      </div>
    </section>
  )
}
