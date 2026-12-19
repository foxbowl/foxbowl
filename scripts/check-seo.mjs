import { readFileSync, existsSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = file => readFileSync('dist/' + file, 'utf8')
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]))
assert(urls.length && read('robots.txt').includes(urls[0].origin + '/sitemap.xml'))
const titles = new Set()
const descriptions = new Set()
const linked = new Set(['/'])
for (const { pathname, href } of urls) {
  const html = read(pathname.replace(/^\//, '') + (pathname === '/' ? '' : '/') + 'index.html')
  assert(html.includes('rel="canonical" href="' + href + '"'), pathname)
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, pathname)
  assert(!html.includes('noindex') && !html.includes('/src/assets/'), pathname)
  const title = html.match(/<title>(.+?)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
  assert(title?.includes('Foxbowl') && !titles.has(title), pathname)
  assert(description && !descriptions.has(description), pathname)
  titles.add(title)
  descriptions.add(description)
  for (const [,link] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) linked.add(new URL(link, href).pathname)
  for (const [,asset] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) assert(existsSync('dist' + asset), asset)
  const data = html.match(/<script id="page-schema" type="application\/ld\+json">(.+?)<\/script>/)?.[1]
  if (data) {
    const graph = JSON.parse(data)['@graph']
    assert(!data.includes('aggregateRating') && !data.includes('"review"'))
    if (pathname.startsWith('/product/')) assert(graph.some(item => item['@type'] === 'Product' && item.url === href))
    if (pathname === '/') assert(graph.some(item => item['@type'] === 'WebSite') && graph.some(item => item.address?.addressLocality === 'Surat'))
  } else assert(['/privacy','/terms','/shipping'].includes(pathname), pathname)
}
for (const url of urls) assert(linked.has(url.pathname), 'Missing internal link ' + url.pathname)
for (const file of ['checkout/index.html','404.html']) assert(read(file).includes('content="noindex"'))
console.log(urls.length + ' public pages verified')
