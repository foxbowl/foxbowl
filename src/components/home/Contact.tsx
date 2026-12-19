import { useText } from '@/lib/language'
import { useState, type FormEvent } from 'react'
import { CONTACT, whatsappUrl } from '@/data/site'
import { Reveal, SectionHeading } from './Reveal'
import { WhatsAppIcon } from '@/components/icons/SocialIcons'

const TOPICS = ['A question about an order', 'Bulk or gifting order', 'Stocking Foxbowl in my store', 'Feedback', 'Something else']

/** Opens a WhatsApp draft. The visitor sends it from WhatsApp. */
export function Contact() {
  const t = useText()
  const [sent, setSent] = useState(false)

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    const d = new FormData(form)
    const text = `Hi Foxbowl, I'm ${d.get('name')} (${d.get('reach')}).\nTopic: ${d.get('topic')}\n\n${d.get('message')}`
    window.open(whatsappUrl(text), '_blank', 'noopener')
    setSent(true)
  }

  const field = 'mt-2 w-full rounded-2xl bg-cream-50 px-4 py-3.5 text-ink ring-1 ring-line outline-none transition-shadow placeholder:text-ink-soft/50 focus:ring-2 focus:ring-fox-500'

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-cream-200/60 py-24 md:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading id="contact-title" eyebrow={t('Contact Us')} title={<>Let’s talk <em className="text-fox-600">makhana</em>.</>} intro="Orders, bulk and gifting, stocking Foxbowl in your store, or just a flavour you would love us to make." />
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25d366] text-[#0b3d1f] hover:bg-[#1fbe5b]">
              <WhatsAppIcon className="h-5 w-5" /> {t('Chat on WhatsApp')}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="btn btn-ghost">
              {CONTACT.email}
            </a>
          </Reveal>

          <Reveal delay={0.15} className="mt-8">
            <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="text-xl font-semibold hover:text-fox-600">
              {CONTACT.phone}
            </a>
            <p className="mt-1 text-sm text-ink-soft">{CONTACT.hours}</p>
            <address className="mt-5 max-w-md leading-relaxed not-italic">{CONTACT.location}</address>
            <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-semibold text-fox-600 hover:underline">
              Open in Google Maps <span aria-hidden>↗</span>
            </a>
            <iframe
              title="Foxbowl at Rise On Plaza, Surat"
              className="mt-5 h-60 w-full rounded-[1.75rem] ring-1 ring-line"
              src={`${CONTACT.mapsUrl}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form inert={import.meta.env.SSR} onSubmit={send} className="rounded-[1.75rem] bg-cream-50/70 p-6 ring-1 ring-line md:p-9" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                {t('Full name')}
                <input name="name" required autoComplete="name" className={field} placeholder={t('Full name')} />
              </label>
              <label className="block text-sm font-medium">
                {t('Phone or email')}
                <input name="reach" required autoComplete="email" className={field}  />
              </label>
            </div>
            <label className="mt-5 block text-sm font-medium">
              {t('What is it about?')}
              <select name="topic" className={field} defaultValue={TOPICS[0]}>
                {TOPICS.map(topic => (
                  <option key={topic} value={topic}>{t(topic)}</option>
                ))}
              </select>
            </label>
            <label className="mt-5 block text-sm font-medium">
              {t('Message')}
              <textarea name="message" required rows={5} className={`${field} resize-y`}  />
            </label>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" className="btn btn-primary">
                {t('Send message')}
              </button>
              <p className="text-sm text-ink-soft" aria-live="polite">
                {t(sent ? 'WhatsApp opened with your message. Just tap send.' : 'Opens WhatsApp with your message ready to send.')}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
