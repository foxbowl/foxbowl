import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { pageInfo, paths } from './pageInfo'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/$/, '') || '/'
    const canonicalPath = path === '/recipes/cheese-mania-makhana' ? '/recipes' : path
    const info = pageInfo(canonicalPath, title, description)
    setMeta('name', 'robots', paths.includes(canonicalPath) ? 'index,follow,max-image-preview:large' : 'noindex')
    document.title = info.title
    setMeta('name', 'description', info.description)
    setMeta('property', 'og:title', info.title)
    setMeta('property', 'og:description', info.description)
    setMeta('property', 'og:url', info.url)
    setMeta('property', 'og:image', import.meta.env.DEV ? new URL(info.img, location.origin).href : info.image)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel=canonical]') ?? document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = info.url
    document.head.appendChild(canonical)
    document.getElementById('page-schema')?.remove()
    if (info.schema) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = 'page-schema'
      script.textContent = JSON.stringify(info.schema)
      document.head.appendChild(script)
    }
  }, [pathname, title, description])
}
