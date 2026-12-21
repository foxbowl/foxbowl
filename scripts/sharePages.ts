import { createServer, type Plugin } from 'vite'
import { resolve } from 'node:path'
import sharp from 'sharp'

const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

// Produce route HTML for social crawlers that don't execute the React app.
export function sharePages(root: string): Plugin {
  let verification: string | undefined
  return {
    name: 'foxbowl-share-pages',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      verification = config.env.VITE_GOOGLE_SITE_VERIFICATION
    },
    async generateBundle(_, bundle) {
      const entry = bundle['index.html']
      if (entry?.type !== 'asset') throw new Error('Missing HTML entry')
      const template = String(entry.source)
      // Read the same catalogue (including its Vite image imports) without starting a listener.
      const server = await createServer({
        root, configFile: false, appType: 'custom', server: { middlewareMode: true, hmr: false, watch: null },
        resolve: { alias: { '@': resolve(root, 'src') } }, optimizeDeps: { noDiscovery: true },
      })
      try {
        const { staticPages } = await server.ssrLoadModule('/src/lib/pageInfo.ts') as typeof import('../src/lib/pageInfo')
        const { render } = await server.ssrLoadModule('/src/prerender.tsx') as { render: (path: string) => string }
        const pages = staticPages()
        const assets = new Map<string, string>()
        for (const asset of Object.values(bundle)) {
          if (asset.type !== 'asset') continue
          for (const name of asset.originalFileNames) assets.set('/' + name, '/' + asset.fileName)
        }
        const homeStyle = Object.keys(bundle).find(key => /^assets\/HomePage-.*\.css$/.test(key))
        const privatePage = template.replace('</head>', '<meta name="robots" content="noindex" /></head>')
        for (const fileName of ['checkout/index.html', '404.html']) {
          this.emitFile({ type: 'asset', fileName, source: privatePage })
        }
        const images = new Set<string>()
        for (const page of pages) {
          const fileName = new URL(page.image).pathname.slice(1)
          if (!images.has(fileName)) {
            const source = await sharp(resolve(root, '.' + page.img)).resize(960, 960, { fit: 'contain', background: '#fff1df' })
              .flatten({ background: '#fff1df' }).jpeg({ quality: 87 }).toBuffer()
            this.emitFile({ type: 'asset', fileName, source })
            images.add(fileName)
          }
          const content = render(page.path)
            .replace(/<link rel="preload" as="image"[^>]*>/g, '')
            .replace(/\/(?:src\/)?assets\/(?:[a-zA-Z0-9_.\/%-]|&amp;)+\.(?:webp|png|jpe?g|svg)/g, url => {
              const built = assets.get(decodeURI(url.replaceAll('&amp;', '&')))
              if (!built) throw new Error('Unresolved prerender asset ' + url)
              return built
            })
          const html = template
            .replace('<div id="root"></div>', () => '<div id="root"><div class="prerender">' + content + '</div></div>')
            .replace(/<title>.*?<\/title>/, '<title>' + escape(page.title) + '</title>')
            .replace(/(<meta (?:name|property)="(?:description|og:description)" content=")[^"]*/g, (_, prefix) => prefix + escape(page.description))
            .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix) => prefix + escape(page.title))
            .replace(/(<meta property="og:image" content=")[^"]*/, (_, prefix) => prefix + page.image)
            .replace('</head>', () => `<link rel="canonical" href="${page.url}" />
    ${page.path === '/' && verification ? '<meta name="google-site-verification" content="' + escape(verification) + '" />' : ''}
    <meta name="robots" content="index,follow,max-image-preview:large" />
    ${page.path === '/' && homeStyle ? '<link rel="stylesheet" href="/' + homeStyle + '" />' : ''}
    <style>.prerender [style*="opacity:0"]{opacity:1!important;transform:none!important}.prerender .range-track{height:auto!important}</style>
    <meta property="og:url" content="${page.url}" />
    <meta name="twitter:card" content="summary_large_image" />
    ${page.schema ? '<script id="page-schema" type="application/ld+json">' + JSON.stringify(page.schema).replaceAll('<', '\\u003c') + '</script>' : ''}
  </head>`)
          if (page.path === '/') entry.source = html
          else this.emitFile({ type: 'asset', fileName: page.path.slice(1) + '/index.html', source: html })
          if (page.path === '/recipes') this.emitFile({ type: 'asset', fileName: 'recipes/cheese-mania-makhana/index.html', source: html })
        }
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source:
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          pages.map(page => '<url><loc>' + page.url + '</loc></url>').join('') + '</urlset>' })
      } finally {
        await server.close()
      }
    },
  }
}
