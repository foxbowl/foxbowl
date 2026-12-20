import packetFront from '@/assets/packets/packet-front.webp'
import packetBack from '@/assets/packets/packet-back.webp'
import lifestyleCheeseSq from '@/assets/story/square/lifestyle-cheese.webp'
import lifestyleClassicSq from '@/assets/story/square/lifestyle-classic.webp'

export const CATEGORIES = [
  { id: 'makhana', label: 'Makhana' },
  { id: 'ready-to-eat', label: 'Ready to Eat' },
  { id: 'seasoning', label: 'Seasoning Powders' },
  { id: 'makhana-powder', label: 'Makhana Powder' },
] as const
export type Category = typeof CATEGORIES[number]['id']
export type Flavour = 'cheese' | 'peri-peri' | 'cream-onion' | 'pudina'

export interface NutritionRow {
  label: string
  /** per 100g */
  value: string
}

/** 0–5 per axis, shown as the taste meter. TODO(client): confirm. */
export interface Taste {
  heat: number
  tang: number
  savoury: number
  freshness: number
}

export interface Product {
  /** URL slug: /product/:slug (kept identical to the old site's ids) */
  slug: string
  /** Size variants must share both category and flavour. */
  family: Flavour | null
  category: Category
  name: string
  /** short line shown on cards */
  highlight: string
  description: string
  fullDescription: string
  weight: string
  grams: 60 | 100 | 200
  price: number | null
  mrp: number | null
  stock: number | null
  badge?: string
  images: {
    catalogue?: boolean
    front: string
    /** shown on hover in the shop and in the front/back toggle */
    back?: string
    gallery: string[]
    /** true when this flavour has no packet photo of its own yet */
    placeholder?: boolean
  }
  ingredients?: string
  storage: string
  nutrition?: NutritionRow[]
}

/* Existing Cheese Mania pouch details only. */
const NUTRITION: NutritionRow[] = [
  { label: 'Energy', value: '396 kcal' },
  { label: 'Protein', value: '14.2 g' },
  { label: 'Fibre', value: '8.8 g' },
  { label: 'Calcium', value: '58.2 mg' },
  { label: 'Iron', value: '1.4 mg' },
  { label: 'Magnesium', value: '210 mg' },
]

const CHEESE_DETAILS = {
  ingredients: '100% organic makhana (fox nuts), Himalayan pink salt', // TODO(client): add Cheese Mania Masala sachet ingredients
  storage: 'Store in a cool, dry place away from direct sunlight. Once opened, best consumed within 30 days.',
  nutrition: NUTRITION,
}

const FULL_DESC =
  'Delicious roasted makhana that is perfectly crunchy and full of flavour, a healthy snack for any time of day. 100% organic and handpicked premium quality. Each batch is carefully selected, roasted and packed with care so you receive only the finest makhana.'

/** Display order is the order used in the story (Scene 6) and in shop filters. */
export const FLAVOUR_LABELS: Record<Flavour, string> = {
  cheese: 'Cheese',
  'peri-peri': 'Peri Peri',
  'cream-onion': 'Cream & Onion',
  pudina: 'Pudina (Mint)',
}
export const FLAVOURS = Object.keys(FLAVOUR_LABELS) as Flavour[]

export const stockFor = (slug: string) => getProduct(slug)?.stock ?? 0
export const getProduct = (slug: string) => products.find(p => p.slug === slug)

/** Packet colour accents (also used for the story's flavour chips). */
export const FLAVOUR_ACCENT: Record<Flavour, string> = { cheese: '#f5b335', 'peri-peri': '#d23a22', 'cream-onion': '#983f93', pudina: '#3fae7a' }

/** TODO(client): confirm the taste profile of each flavour. */
export const FLAVOUR_TASTE: Record<Flavour, Taste> = {
  cheese: { heat: 1, tang: 1, savoury: 5, freshness: 1 },
  'peri-peri': { heat: 5, tang: 4, savoury: 3, freshness: 1 },
  'cream-onion': { heat: 1, tang: 2, savoury: 4, freshness: 3 },
  pudina: { heat: 2, tang: 3, savoury: 2, freshness: 5 },
}
export const TASTE_LABELS: Record<keyof Taste, string> = { heat: 'Heat', tang: 'Tang', savoury: 'Savoury', freshness: 'Freshness' }


const photos = import.meta.glob<string>('/src/assets/catalogue/*/*.webp', { eager: true, import: 'default' })

function catalogueImages(slug: string): Product['images'] {
  const dir = '/src/assets/catalogue/' + slug + '/'
  const front = photos[dir + 'front.webp']
  if (!front) throw new Error('Missing front photo for ' + slug)
  const back = photos[dir + 'back.webp']
  const details = Object.keys(photos).filter(k => k.startsWith(dir + 'detail-') && !k.endsWith('-sm.webp')).sort()
  return { catalogue: true, front, back, gallery: [front, ...(back ? [back] : []), ...details.map(k => photos[k])] }
}

function packDetails(grams: Product['grams']) {
  const price = grams === 200 ? 290 : 150
  return { grams, weight: grams + ' g', price, mrp: price, stock: 100 }
}

type Listing = Pick<Product, 'slug' | 'name' | 'category' | 'family' | 'grams' | 'highlight' | 'description' | 'fullDescription'>

function listing(data: Listing): Product {
  return {
    ...data,
    ...packDetails(data.grams),
    storage: 'Store in a cool, dry place and close tightly after use.',
    images: catalogueImages(data.slug),
  }
}

const pouches = ([
  ['peri-peri', 'Spicy and tangy'],
  ['pudina', 'Cool mint'],
  ['cream-onion', 'Creamy and savoury'],
] as const).flatMap(([family, highlight]) =>
  ([100, 200] as const).map(grams => listing({
    slug: `${family}-makhana${grams === 100 ? '' : '-200g'}`,
    family, category: 'makhana', grams, highlight,
    name: `${FLAVOUR_LABELS[family]} Makhana, ${grams}g`,
    description: `Roasted makhana with a sachet of ${FLAVOUR_LABELS[family]} seasoning.`,
    fullDescription: 'Open the pouch, sprinkle in as much of the seasoning as you like and shake to coat the makhana.',
  })),
)

const jars = ([
  ['cheese', 'Cheddar Cheese', 'A rich cheddar finish for makhana, popcorn and fries.'],
  ['peri-peri', 'Peri Peri', 'Add a spicy, tangy kick to makhana, fries or grilled vegetables.'],
  ['pudina', 'Pudina', 'A cool mint seasoning for makhana, chaat and raita.'],
] as const).map(([family, label, description]) => listing({
  slug: `${family}-seasoning-100g`, family, category: 'seasoning', grams: 100,
  name: `${label} Powder, 100g`, highlight: 'Seasoning jar', description,
  fullDescription: 'This jar contains seasoning only. Sprinkle a little over your snack, toss and adjust to taste.',
}))

export const products: Product[] = [
  {
    slug: 'roasted-makhana-200g',
    family: 'cheese',
    category: 'makhana',
    name: 'Cheese Mania Makhana, 200g',
    highlight: 'Premium roasted snacking',
    description:
      'Slow-roasted makhana seasoned with a pinch of Himalayan pink salt, plus a Cheese Mania Masala sachet to toss in when you want more.',
    fullDescription: FULL_DESC,
    ...packDetails(200),
    badge: 'Bestseller',
    images: { front: packetFront, back: packetBack, gallery: [packetFront, packetBack, lifestyleCheeseSq, lifestyleClassicSq] },
    ...CHEESE_DETAILS,
  },
  {
    slug: 'roasted-makhana-100g',
    family: 'cheese',
    category: 'makhana',
    name: 'Cheese Mania Makhana, 100g',
    highlight: 'Healthy organic bites',
    description:
      'Our everyday pouch: slow-roasted makhana with Himalayan pink salt and a Cheese Mania Masala sachet. Just right for one or two.',
    fullDescription: FULL_DESC,
    ...packDetails(100),
    images: catalogueImages('roasted-makhana-100g'),
    ...CHEESE_DETAILS,
  },
  ...pouches.filter(p => p.grams === 100),
  ...([
    ['cheese', 'Cheese'],
    ['cream-onion', 'Cream & Onion'],
    ['pudina', 'Pudina'],
    ['himalayan-salt-pepper', 'Himalayan Salt & Pepper'],
    ['peri-peri', 'Peri Peri'],
    ['tangy-tomato', 'Tangy Tomato'],
  ] as const).map(([id, flavour]) => listing({
    slug: 'ready-to-eat-' + id + '-60g', category: 'ready-to-eat', family: null, grams: 60,
    name: flavour + ' Makhana Jar, 60g', highlight: 'Ready to Eat',
    description: 'Ready-to-eat ' + flavour + ' makhana in a 60 g jar.',
    fullDescription: 'Enjoy as a snack straight from the jar. Close the lid after serving to keep the makhana crisp.',
  })),
  ...jars,
  ...pouches.filter(p => p.grams === 200),
  ...([100, 200] as const).map(grams => listing({
    slug: `makhana-powder-${grams}g`, name: `Makhana Powder, ${grams}g`,
    category: 'makhana-powder', family: null, grams, highlight: 'Fox nut flour',
    description: 'Finely ground makhana for cooking and baking.',
    fullDescription: 'Stir this fox nut flour into porridge or use it to thicken soups and gravies.',
  })),
]

export const categoryLabel = (p: Product) => CATEGORIES.find(c => c.id === p.category)!.label
export const productAccent = (p: Product) => p.family ? FLAVOUR_ACCENT[p.family] : '#da933f'
export const familyOf = (p: Product) =>
  p.category === 'ready-to-eat' ? [p] : products.filter(x => x.category === p.category && x.family === p.family).sort((a, b) => a.grams - b.grams)
export const sizeLabel = (p: Product) => p.weight

export const formatPrice = (p: number | null) =>
  p === null ? 'Price coming soon' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(p)

export const formatWeight = sizeLabel
