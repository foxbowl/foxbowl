import { Link } from 'react-router'
import { Contact } from '@/components/home/Contact'
import { PageIntro } from '@/components/PageIntro'
import { usePageMeta } from '@/lib/meta'
import { defaults } from '@/lib/pageInfo'

export function ContactPage() {
  usePageMeta(...defaults['/contact'])
  return <>
    <PageIntro eyebrow="Foxbowl · Surat, Gujarat, India" title={<>Where to buy <em className="text-fox-600">makhana in Surat</em></>}>
      <p>Contact Foxbowl in Nana Varachha for roasted makhana, makhana powder and seasoning powders. Send your PIN code and pack size to check availability, delivery charges and timing before you order.</p>
      <p className="mt-4">For a snack, choose a <Link className="underline" to="/shop?category=makhana">makhana pouch</Link> with a seasoning sachet. For a 60 g snack, try our <Link className="underline" to="/shop?category=ready-to-eat">Ready to Eat jars</Link>. To flavour your own makhana, choose a <Link className="underline" to="/shop?category=seasoning">seasoning jar</Link>. For cooking, try <Link className="underline" to="/product/makhana-powder-100g">makhana powder</Link>.</p>
      <Link to="/shop" className="btn btn-primary mt-6">Shop Foxbowl makhana →</Link>
    </PageIntro>
    <Contact />
  </>
}
