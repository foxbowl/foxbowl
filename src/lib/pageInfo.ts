import { CONTACT, SOCIALS, FOUNDERS } from '@/data/site'
import { getProduct, products, familyOf, categoryLabel } from '@/data/products'
import { cheeseMania, languageCodes } from '@/data/recipeLanguages'
import lifestyle from '@/assets/story/square/lifestyle-cheese.webp'

export const origin = 'https://www.foxbowl.in'
export const defaults = {
  '/': ['Foxbowl | Roasted Makhana & Seasonings in Surat, India', 'Explore Foxbowl roasted makhana, makhana powder and seasoning jars. Choose Cheese, Peri Peri, Pudina or Cream & Onion and order from Surat, Gujarat.'],
  '/contact': ['Makhana Seller in Surat, Gujarat | Foxbowl', 'Contact Foxbowl in Nana Varachha, Surat for makhana and seasonings. Find our address, phone, map and WhatsApp ordering details.'],
  '/privacy': ['Privacy Policy', 'How Foxbowl handles your cart, preferences and delivery details.'],
  '/terms': ['Terms & Conditions', 'How to request and confirm an order with Foxbowl.'],
  '/shipping': ['Shipping, replacements & refunds', 'Check delivery options and contact Foxbowl for help with an order.'],
  '/shop': ['Buy Makhana Online in India | Foxbowl', 'Compare Foxbowl roasted makhana flavours, ready-to-eat 60g jars, seasoning powders and makhana flour. Choose a pack size and check delivery to your PIN code.'],
  '/recipes': ['Cheese Mania Makhana Recipe', 'Make crunchy cheese makhana in four steps. Read the recipe in Gujarati, Marathi, Tamil, Bangla, Telugu or English.'],
} as const

export const paths = [...Object.keys(defaults), ...products.map(p => '/product/' + p.slug)]
const business = {
  '@id': origin + '/#business', '@type': 'LocalBusiness', name: 'Foxbowl', url: origin + '/',
  logo: origin + '/web-app-manifest-512x512.png', image: origin + '/share/foxbowl.jpg',
  telephone: CONTACT.phone.replace(/\s/g, ''), email: CONTACT.email, hasMap: CONTACT.mapsUrl,
  address: {
    '@type': 'PostalAddress', streetAddress: CONTACT.location.split(', Surat,')[0],
    addressLocality: 'Surat', addressRegion: 'Gujarat', postalCode: '395013', addressCountry: 'IN',
  },
  founder: FOUNDERS.map(({name}) => ({ '@type': 'Person', name })),
  sameAs: SOCIALS.filter(s => s.name !== 'WhatsApp').map(s => s.url),
}

export function pageInfo(path: string, title: string, description: string) {
  const product = path.startsWith('/product/') ? getProduct(path.slice(9)) : undefined
  const url = origin + path
  const img = product?.images.front ?? lifestyle
  const image = origin + '/share/' + (product?.slug ?? 'foxbowl') + '.jpg'
  const graph: object[] = []
  if (path === '/' || path === '/contact') graph.push(business)
  if (path === '/') graph.push({
    '@type': 'WebSite', name: 'Foxbowl', alternateName: 'Foxbowl Makhana', url,
    publisher: { '@id': business['@id'] },
  })
  if (path === '/contact') graph.push({ '@type': 'ContactPage', url, mainEntity: { '@id': business['@id'] } })
  if (path === '/shop') graph.push({
    '@type': 'ItemList', name: 'Foxbowl products', itemListElement: products.filter(p => familyOf(p)[0] === p)
      .map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: origin + '/product/' + p.slug })),
  })
  if (path === '/recipes') {
    const recipe = cheeseMania.en
    graph.push({
      '@type': 'Recipe', name: recipe.title, description: recipe.summary, image, url,
      author: { '@type': 'Organization', name: 'Foxbowl' }, inLanguage: languageCodes,
      recipeIngredient: recipe.ingredients, recipeInstructions: recipe.steps.map(text => ({ '@type': 'HowToStep', text })),
    })
  }
  if (product) {
    description = product.name + ' from Foxbowl. ' + product.description
    graph.push({
      '@type': 'Product', name: product.name, category: categoryLabel(product), description, url,
      brand: { '@type': 'Brand', name: 'Foxbowl' },
      image: product.images.placeholder ? undefined : image,
      offers: product.price == null || product.stock == null ? undefined : {
        '@type': 'Offer', price: product.price, priceCurrency: 'INR', url,
        availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      },
    })
    graph.push({
      '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Shop', item: origin + '/shop' },
        { '@type': 'ListItem', position: 2, name: product.name, item: url },
      ],
    })
  }
  const schema = graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null
  return { title: title.includes('Foxbowl') ? title : title + ' | Foxbowl', description, url, image, img, schema }
}

export function staticPages() {
  return paths.map(path => {
    const product = getProduct(path.slice(9))
    const [title, description] = product ? [product.name, product.description] : defaults[path as keyof typeof defaults]
    return { path, ...pageInfo(path, title, description) }
  })
}
