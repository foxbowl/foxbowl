const id = import.meta.env.VITE_GA4_ID
export const enabled = /^G-[A-Z0-9]+$/.test(id)
const key = 'foxbowl-analytics'
export function allowed() {
  try { return localStorage.getItem(key) === 'yes' } catch { return false }
}
export function toggleAnalytics() {
  localStorage.setItem(key, allowed() ? 'no' : 'yes')
  location.reload()
}

type TagWindow = Window & { dataLayer?: unknown[] }
function tag(..._args: unknown[]) {
  const w = window as TagWindow
  w.dataLayer ??= []
  w.dataLayer.push(arguments)
}

let last = ''
export function recordPage(path: string) {
  if (!enabled || !allowed() || last === path) return
  if (!last) {
    tag('js', new Date())
    tag('config', id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.appendChild(script)
  }
  last = path
  tag('event', 'page_view', { page_location: location.origin + path })
}
