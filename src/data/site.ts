import divyesh from '../../assets/owner_image/divyesh.jpeg'
import vaibhav from '../../assets/owner_image/vaibhav.jpeg'

/**
 * Home page content that is not product data. Everything marked TODO(client) is a placeholder
 * waiting for real details from Foxbowl.
 */

/* ------------------------------------------------------------------ contact */
export const CONTACT = {
  phone: '+91 6356364600',
  whatsappMessage: 'Hi Foxbowl! I have a question about your products.',
  email: 'foxbowlexport@gmail.com',
  location: 'Shop No. 308, 3rd Floor, Rise On Plaza, Sham Nagar, Sarthana Jakat Naka, Nana Varachha, Surat, Gujarat 395013',
  hours: 'Monday to Friday, 8 am – 5 pm IST',
  mapsUrl: 'https://www.google.com/maps?cid=2462933558977722427',
}

export const whatsappUrl = (text = CONTACT.whatsappMessage) => `https://wa.me/${CONTACT.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`

export const SOCIALS: { name: 'Instagram' | 'Facebook' | 'YouTube' | 'WhatsApp'; url: string }[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/foxbowlfood/' },
  { name: 'Facebook', url: 'https://www.facebook.com/Foxbowlfood' },
  { name: 'YouTube', url: 'https://youtube.com/@foxbowlfood' },
  { name: 'WhatsApp', url: whatsappUrl() },
]

/* ------------------------------------------------------------------ makhana vs chips */
/**
 * Per 100g. Foxbowl values are from the pack's nutrition table (old site data).
 * Chips: typical salted potato chips (USDA FoodData Central, "potato chips, plain, salted",
 * rounded). TODO(client): confirm, or swap in values from a specific chips label.
 */
export const COMPARISON = {
  rows: [
    { label: 'Protein', unit: 'g', foxbowl: 14.2, chips: 6.6, better: 'higher' as const },
    { label: 'Fibre', unit: 'g', foxbowl: 8.8, chips: 3.1, better: 'higher' as const },
    { label: 'Energy', unit: 'kcal', foxbowl: 396, chips: 536, better: 'lower' as const },
  ],
  facts: [
    { label: 'How it is cooked', foxbowl: 'Slow-roasted in a kadai', chips: 'Deep-fried in oil' },
    { label: 'Palm oil', foxbowl: 'None', chips: 'Often used for frying' },
    { label: 'Gluten', foxbowl: 'Gluten free', chips: 'Depends on the brand' },
  ],
  note: 'Per 100g. Chips: typical salted potato chips. Foxbowl: from our pack.',
}

/* ------------------------------------------------------------------ about */
export const INDIA_DELIVERY_ESTIMATE = 80
export const FREE_DELIVERY_MIN = 500
export const INDIA_SHIPPING = `Delivery across India takes about 4–5 days. Delivery is free on orders of ₹${FREE_DELIVERY_MIN} or more. Below ₹${FREE_DELIVERY_MIN}, delivery costs around ₹${INDIA_DELIVERY_ESTIMATE} and varies by city.`

export const REGISTRATIONS = {
  fssai: '10726997000074',
  gstin: '24BBIPC9845H2ZI',
  udyam: 'UDYAM-GJ-22-0019116',
}

export const FOUNDERS = [
  { name: 'Mr. Divyesh Sojitra', photo: divyesh,
    role: 'Business growth & product development',
    description: 'Mr. Divyesh looks for new ways to grow Foxbowl and leads the development of new foods, from the first idea to the finished product.' },
  { name: 'Mr. Vaibhav Chovatiya', photo: vaibhav,
    role: 'Finance & operations',
    description: 'Mr. Vaibhav manages the accounts and finances, coordinates the team’s daily work and oversees business operations.' },
]

/* ------------------------------------------------------------------ FAQ */
export const FAQ: { q: string; a: string }[] = [
  {
    q: 'What is makhana?',
    a: 'Makhana (fox nut, or lotus seed) is the seed of the Euryale ferox water lily. It grows in the still ponds of Bihar, where farmers gather the seeds by hand from the pond bed. The seeds are sun-dried and roasted until they pop into the light, crunchy puffs you know.',
  },
  {
    q: 'Is Foxbowl makhana fried?',
    a: 'Never. Every batch is slow-roasted in a kadai, not deep-fried, and we use no palm oil. That is why it stays light and crunchy without feeling oily.',
  },
  {
    q: 'How healthy is it? How much protein does it have?',
    a: 'Per 100g, Foxbowl makhana has 14.2g of protein, 8.8g of fibre and 396 kcal (from our pack’s nutrition table). It is a filling snack that keeps you going between meals. For specific dietary needs, check the full label and talk to your doctor or nutritionist.',
  },
  {
    q: 'Is it gluten free?',
    a: 'Yes. Makhana is naturally gluten free. Please read the ingredients on each flavour’s pack, especially the masala, if you are avoiding other allergens.',
  },
  {
    q: 'Which makhana flavours do you make?',
    a: 'Our pouches come in Cheese, Peri Peri, Cream & Onion and Pudina (Mint). The 60 g Ready to Eat jars also come in Himalayan Salt & Pepper and Tangy Tomato.',
  },
  {
    q: 'How should I store an opened pack?',
    a: 'Close the zip tightly, or move the makhana into an airtight jar, and keep it in a cool, dry place away from sunlight. Makhana absorbs moisture from the air, so an open pack can lose its crunch. Best enjoyed within a few days of opening.',
  },
  {
    q: 'How long does a pack stay fresh?',
    a: 'Unopened, it stays fresh until the best-before date printed on the pack. If makhana ever turns a little soft, warm it in a dry pan for a minute or two and it crisps right back up.',
  },
  {
    q: 'Where do you ship, and how long does delivery take?',
    a: `${INDIA_SHIPPING} We also ship internationally. Message us with your country and postal code for a quote and delivery time.`,
  },
  {
    q: 'Can I pay on delivery?',
    a: 'Cash on delivery is unavailable. Our team will confirm your order total and payment details on WhatsApp.',
  },
  {
    q: 'What if my order arrives damaged?',
    a: 'Record a video of the damage and send it with your order details on WhatsApp within 7 days of delivery. We will guide you through the return and replacement. Approved refunds are processed within 48 hours.',
  },
]

export const TESTIMONIALS = [
  { quote: 'Finally a crunchy evening snack I don’t feel guilty about. The cheese masala is addictive.', name: 'Riya Patel', place: 'Surat' },
  { quote: 'Light, crisp and not oily at all. My kids ask for it with their milk after school.', name: 'Dhruv Shah', place: 'Surat' },
  { quote: 'I keep a pack at my desk. 14g protein per 100g and it actually tastes good.', name: 'Nidhi Joshi', place: 'Rajkot' },
  { quote: 'Perfect with chai. You can tell it is roasted, not fried.', name: 'Manan Desai', place: 'Surat' },
  { quote: 'Fresh, big makhana and the masala sachet means I can choose how spicy.', name: 'Krupa Vekariya', place: 'Surat' },
  { quote: 'My go-to snack on fasting days. Simple and filling.', name: 'Kunal Mehta', place: 'Bhavnagar' },
  { quote: 'Tastes homemade. Love that it comes straight from Bihar.', name: 'Aarohi Shah', place: 'Surat' },
]

export const PRODUCT_REVIEWS = [
  { name: 'Parth Savani', place: 'Surat', rating: 5, title: 'Crunchy till the last piece', body: 'Big makhana, properly crisp and not oily. The pouch closes well so it stays fresh.' },
  { name: 'Isha Trivedi', place: 'Jamnagar', rating: 5, title: 'My evening snack now', body: 'Light enough to have with chai and filling enough that I skip the biscuits.' },
  { name: 'Neel Patel', place: 'Surat', rating: 4, title: 'Great flavour', body: 'Seasoning is just right. I would love an even bigger pack.' },
]
