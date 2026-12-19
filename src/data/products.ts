import peri from '@/assets/hero/peri.webp'
import mint from '@/assets/hero/mint.webp'
import onion from '@/assets/hero/onion.webp'
import cheddarJar from '@/assets/hero/cheddar-jar.webp'
import periJar from '@/assets/hero/peri-jar.webp'
import mintJar from '@/assets/hero/mint-jar.webp'
import logo from '@/assets/brand/logo.webp'
import packetFront from '@/assets/packets/packet-front.webp'
import packetBack from '@/assets/packets/packet-back.webp'
import packet100g from '@/assets/packets/packet-100g.webp'
import lifestyleCheeseSq from '@/assets/story/square/lifestyle-cheese.webp'
import lifestyleClassicSq from '@/assets/story/square/lifestyle-classic.webp'

export const CATEGORIES = [
  { id: 'makhana', label: 'Makhana' },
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
  grams: number
  /** INR. null until the client confirms pricing. */
  price: number | null
  mrp: number | null
  badge?: string
  images: {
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
  links: {
    amazon: string | null
    flipkart: string | null
    meesho: string | null
  }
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


type Listing = Pick<Product, 'slug' | 'name' | 'category' | 'family' | 'grams' | 'highlight' | 'description' | 'fullDescription'>

function listing(data: Listing, photo?: string): Product {
  const front = photo ?? logo
  return {
    ...data,
    weight: `${data.grams} g`,
    price: null,
    mrp: null,
    storage: 'Store in a cool, dry place and close tightly after use.',
    images: { front, gallery: [front], placeholder: !photo },
    links: { amazon: null, meesho: null, flipkart: null },
  }
}

const pouches = ([
  ['peri-peri', peri, 'Spicy and tangy'],
  ['pudina', mint, 'Cool mint'],
  ['cream-onion', onion, 'Creamy and savoury'],
] as const).flatMap(([family, photo, highlight]) =>
  [100, 200].map(grams => listing({
    slug: `${family}-makhana${grams === 100 ? '' : '-200g'}`,
    family, category: 'makhana', grams, highlight,
    name: `${FLAVOUR_LABELS[family]} Makhana, ${grams}g`,
    description: `Roasted makhana with a sachet of ${FLAVOUR_LABELS[family]} seasoning.`,
    fullDescription: 'Open the pouch, sprinkle in as much of the seasoning as you like and shake to coat the makhana.',
  }, grams === 100 ? photo : undefined)),
)

const jars = ([
  ['cheese', 'Cheddar Cheese', cheddarJar, 'A rich cheddar finish for makhana, popcorn and fries.'],
  ['peri-peri', 'Peri Peri', periJar, 'Add a spicy, tangy kick to makhana, fries or grilled vegetables.'],
  ['pudina', 'Pudina', mintJar, 'A cool mint seasoning for makhana, chaat and raita.'],
] as const).map(([family, label, photo, description]) => listing({
  slug: `${family}-seasoning-100g`, family, category: 'seasoning', grams: 100,
  name: `${label} Powder, 100g`, highlight: 'Seasoning jar', description,
  fullDescription: 'This jar contains seasoning only. Sprinkle a little over your snack, toss and adjust to taste.',
}, photo))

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
    weight: '200 g',
    grams: 200,
    price: null,
    mrp: null,
    badge: 'Bestseller',
    images: { front: packetFront, back: packetBack, gallery: [packetFront, packetBack, lifestyleCheeseSq, lifestyleClassicSq] },
    ...CHEESE_DETAILS,
    links: {
      amazon: 'https://amzn.in/d/08kLacBV',
      flipkart: null,
      meesho:
        'https://www.meesho.com/foxbowl-cheese-masala-makhana-lotus-pops-healthy-snacks-naturally-fat-free-quality-trust-jumbo-size-200gm/p/dzwnca?ms=2&source=Meri+Shop',
    },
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
    weight: '100 g',
    grams: 100,
    price: null,
    mrp: null,
    images: { front: packet100g, gallery: [packet100g, lifestyleClassicSq, lifestyleCheeseSq] },
    ...CHEESE_DETAILS,
    links: {
      amazon: 'https://www.amazon.in/dp/B0GPX65PTT',
      flipkart: null,
      meesho:
        'https://www.meesho.com/foxbowl-high-protein-rosted-makhana-100g-healthy-snack-roasted-crunchy-with-cheese-masala-pouch/p/cwvzdi?ms=2&source=Meri+Shop',
    },
  },
  ...pouches.filter(p => p.grams === 100),
  ...jars,
  ...pouches.filter(p => p.grams === 200),
  listing({
    slug: 'jumbo-phool-makhana-500g', name: 'Jumbo Phool Makhana, 500g',
    category: 'makhana', family: null, grams: 500, highlight: 'Plain fox nuts',
    description: 'Whole, unseasoned makhana for roasting or cooking.',
    fullDescription: 'Roast in a pan and season to taste, or add to curries and kheer.',
  }),
  ...[100, 200].map(grams => listing({
    slug: `makhana-powder-${grams}g`, name: `Makhana Powder, ${grams}g`,
    category: 'makhana-powder', family: null, grams, highlight: 'Fox nut flour',
    description: 'Finely ground makhana for cooking and baking.',
    fullDescription: 'Stir this fox nut flour into porridge or use it to thicken soups and gravies.',
  })),
]

export const categoryLabel = (p: Product) => CATEGORIES.find(c => c.id === p.category)!.label
export const productAccent = (p: Product) => p.family ? FLAVOUR_ACCENT[p.family] : '#da933f'
export const familyOf = (p: Product) =>
  products.filter(x => x.category === p.category && x.family === p.family).sort((a, b) => a.grams - b.grams)
export const sizeLabel = (p: Product) => p.weight

export const formatPrice = (p: number | null) =>
  p === null ? 'Price coming soon' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(p)

export const formatWeight = sizeLabel
