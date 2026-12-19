import { finishIntro } from '@/lib/boot'
import { useText } from '@/lib/language'
import { recordPage } from '@/lib/analytics'
import { WhatsAppIcon } from '@/components/icons/SocialIcons'
import { whatsappUrl } from '@/data/site'
import { useEffect, useState } from 'react'
import { useNavigation, Outlet, useLocation } from 'react-router'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { destroyLenis, initLenis, scrollToHash, scrollToTop } from '@/lib/lenis'
import { refreshTriggers } from '@/lib/scrollSync'

export function RootLayout() {
  const { pathname, hash, state } = useLocation()
  const navigation = useNavigation()
  useEffect(() => { recordPage(pathname) }, [pathname])
  const keepScroll = (state as { keepScroll?: boolean } | null)?.keepScroll

  useEffect(() => {
    finishIntro()
    initLenis()
    return destroyLenis
  }, [])

  // New page: jump to top and let ScrollTrigger re-measure once the new DOM has painted.
  useEffect(() => {
    if (!keepScroll && !hash) scrollToTop()
    const id = requestAnimationFrame(() => refreshTriggers())
    return () => cancelAnimationFrame(id)
  }, [pathname, hash])

  // "/#faq" links: scroll to the section once the page (and its pinned story spacer) has laid out.
  useEffect(() => {
    if (!hash) return
    // first pass once the page has rendered, then a correction after the story pin and images settle
    const go = (immediate: boolean) => {
      refreshTriggers()
      scrollToHash(hash, immediate)
    }
    const t1 = setTimeout(() => go(false), 150)
    const t2 = setTimeout(() => go(true), 1600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream-50">
        Skip to content
      </a>
      <Header />
      {navigation.state === 'loading' && (
        <div role="status" aria-label="Loading" className="fox-route-loader pointer-events-none fixed top-20 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-cream-50 p-2 shadow-lg">
          <img src="/foxbowl-pop.svg" alt="" width="60" height="53" />
        </div>
      )}
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      {pathname !== '/checkout' && <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Foxbowl on WhatsApp"
        className={`fixed right-4 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#087b47] text-white shadow-lg ring-2 ring-white transition-colors hover:bg-[#09633c] lg:right-6 lg:bottom-6 lg:h-14 lg:w-14 ${pathname.startsWith('/product/') ? 'bottom-24' : 'bottom-5'}`}>
        <WhatsAppIcon className="h-7 w-7" />
      </a>}
      <BackToTop product={pathname.startsWith('/product/')} />
      <CartDrawer />
    </>
  )
}

function BackToTop({ product }: { product: boolean }) {
  const [visible, setVisible] = useState(false)
  const t = useText()
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  if (!visible) return null
  return <button aria-label={t('Back to top')} onClick={scrollToTop}
    className={`fixed right-4 z-30 grid size-11 place-items-center rounded-full bg-ink text-xl text-white shadow-lg lg:right-7 lg:bottom-24 ${product ? 'bottom-40' : 'bottom-20'}`}>↑</button>
}
