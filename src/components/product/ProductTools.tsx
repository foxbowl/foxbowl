import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { useText } from '@/lib/language'

// Both the lens and the enlarged image use the same square as the gallery.
const lensFraction = 0.4
const desktop = '(min-width: 64rem) and (any-hover: hover)'

export function ProductTools({ src, name, cover }: { src?: string; name: string; cover: boolean }) {
  const lens = useRef<HTMLSpanElement>(null)
  const detail = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!hovering) return
    const hide = () => setHovering(false)
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') hide() }
    window.addEventListener('blur', hide)
    window.addEventListener('resize', hide)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('blur', hide)
      window.removeEventListener('resize', hide)
      window.removeEventListener('keydown', escape)
    }
  }, [hovering])

  function track(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia(desktop).matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const start = (point: number) => Math.max(0, Math.min(1 - lensFraction, point / rect.width - lensFraction / 2))
    const x = start(event.clientX - rect.left)
    const y = start(event.clientY - rect.top)
    if (!lens.current || !detail.current) return
    lens.current.style.transform = `translate(${x * 100 / lensFraction}%, ${y * 100 / lensFraction}%)`
    detail.current.style.transform = `translate(${-x * 100}%, ${-y * 100}%)`
    if (!hovering) setHovering(true)
  }

  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(1)
  const [status, setStatus] = useState('')
  const t = useText()

  async function share() {
    const url = location.origin + location.pathname
    if (navigator.share) {
      try { await navigator.share({ title: name, url }); return }
      catch (error) { if (error instanceof Error && error.name === 'AbortError') return }
    }
    try {
      await navigator.clipboard.writeText(url)
      setStatus('Link copied')
      setTimeout(() => setStatus(''), 2400)
    } catch { window.prompt(t('Copy link'), url) }
  }

  function resize(scale: number) {
    setZoom(scale)
    requestAnimationFrame(() => {
      const el = dialog.current?.querySelector('div')
      if (el) el.scrollTo((el.scrollWidth - el.clientWidth) / 2, (el.scrollHeight - el.clientHeight) / 2)
    })
  }

  return <>
    {src && <>
      <button type="button" className="absolute inset-0 overflow-hidden rounded-[2rem] cursor-zoom-in lg:cursor-crosshair" aria-label={t('Zoom')}
        onPointerEnter={track} onPointerMove={track}
        onPointerLeave={() => setHovering(false)} onPointerCancel={() => setHovering(false)}
        onClick={event => {
          if (event.detail && window.matchMedia(desktop).matches && (event.nativeEvent as PointerEvent).pointerType === 'mouse') return
          setHovering(false)
          dialog.current?.showModal()
          resize(1.5)
        }}>
        <span ref={lens} aria-hidden hidden={!hovering}
          className="pointer-events-none absolute top-0 left-0 rounded-xl border border-sky-700/40 bg-sky-300/20"
          style={{ width: lensFraction * 100 + '%', aspectRatio: '1', backgroundImage: 'radial-gradient(#0369a133 0.7px, transparent 1px)', backgroundSize: '4px 4px' }} />

        <span className="absolute bottom-5 left-5 grid lg:[@media(hover:hover)]:hidden size-11 place-items-center rounded-full bg-white shadow-sm">
          <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6M10 7v6"/></svg>
        </span>
      </button>
      <div hidden={!hovering} aria-hidden className="pointer-events-none absolute top-0 left-[calc(100%+2rem)] z-20 aspect-square w-[min(95%,calc(100dvh-10rem))] overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-line">
        <div ref={detail} className="absolute top-0 left-0 aspect-square" style={{ width: 100 / lensFraction + '%' }}>
          {hovering && <img src={src} alt="" className={cover ? 'size-full object-contain' : 'size-full object-contain p-[9%]'} />}
        </div>
      </div>
      <dialog data-lenis-prevent ref={dialog} aria-label={name} className="fixed inset-0 m-auto overflow-hidden rounded-3xl bg-white backdrop:bg-black/70" onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <div className="size-[min(92vw,76dvh)] overflow-auto overscroll-contain" tabIndex={0}>
          <img src={src} alt={name} className="max-w-none object-contain" style={{ width: zoom*100+'%', height: zoom*100+'%' }} />
        </div>
        <footer className="flex items-center justify-center gap-4 bg-cream-100 p-3">
          <button className="size-11 rounded-full bg-white text-xl disabled:opacity-40" disabled={zoom<=1} onClick={()=>resize(zoom-.5)}>−</button>
          <output>{zoom*100}%</output>
          <button className="size-11 rounded-full bg-white text-xl disabled:opacity-40" disabled={zoom>=3} onClick={()=>resize(zoom+.5)}>+</button>
          <button aria-label={t('Close')} className="size-11 rounded-full bg-ink text-xl text-white" onClick={()=>dialog.current?.close()}>×</button>
        </footer>
      </dialog>
    </>}
    <button onClick={share} aria-label={t('Share')} title={t('Share')} className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white shadow-sm">
      <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" aria-hidden><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-4M9 14l6 4"/></svg>
    </button>
    <span role="status" className="absolute top-18 right-5 rounded-full bg-ink px-3 py-1 text-sm text-white empty:hidden">{t(status)}</span>
  </>
}
