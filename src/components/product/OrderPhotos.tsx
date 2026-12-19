import { useEffect, useState } from 'react'
import { useText } from '@/lib/language'
import { CONTACT } from '@/data/site'
import type { cartTotals } from '@/lib/cartLine'

type Views = ReturnType<typeof cartTotals>['views']

export function OrderPhotos({ views }: { views: Views }) {
  const photos = views.flatMap(({ line, view }) => view.photo
    ? [{ url: view.photo, name: line.slug + (import.meta.env.DEV ? '.webp' : '.jpg'), title: view.title }]
    : [])
  if (!photos.length) return null
  return <PhotoActions key={photos.map(p => p.name).join(',')} photos={photos} />
}

function PhotoActions({ photos }: { photos: { url: string; name: string; title: string }[] }) {
  const t = useText()
  const [files, setFiles] = useState<File[]>([])
  useEffect(() => {
    if (!navigator.canShare || !navigator.share) return
    const controller = new AbortController()
    // Prepare files before the tap so the share sheet retains user activation.
    Promise.all(photos.map(async photo => {
      const response = await fetch(photo.url, { signal: controller.signal })
      const blob = await response.blob()
      if (!response.ok || !blob.type.startsWith('image/')) throw new Error('Photo unavailable')
      return new File([blob], photo.name, { type: blob.type })
    })).then(result => {
      if (!controller.signal.aborted && navigator.canShare({ files: result })) setFiles(result)
    }).catch(() => { /* Keep individual download links available. */ })
    return () => controller.abort()
  }, [photos])

  async function share() {
    try { await navigator.share({ files }) }
    catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) setFiles([])
    }
  }

  return <details className="mt-5 text-sm">
    <summary className="cursor-pointer font-semibold">{t('Product photos')} ({photos.length})</summary>
    {files.length > 0 && <>
      <p className="mt-3">{t('Choose WhatsApp, then Foxbowl')} · {CONTACT.phone}</p>
      <button type="button" className="btn btn-ghost mt-3" onClick={share}>{t('Share photos only')}</button>
    </>}
    {photos.map(photo => <a key={photo.name} href={photo.url} download={photo.name}
      className="mt-3 block underline underline-offset-4">↓ {photo.title}</a>)}
  </details>
}
