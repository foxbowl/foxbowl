import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter, Routes, Route } from 'react-router'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { ProductHero } from './components/home/ProductHero'
import HomeSections from './components/home/HomeSections'
import { ShopPage } from './pages/ShopPage'
import { ContactPage } from './pages/ContactPage'
import { PolicyPage } from './pages/PolicyPage'
import { RecipePage } from './pages/RecipePage'
import { ProductPage } from './pages/ProductPage'

export function render(path: string) {
  return renderToStaticMarkup(
    <StaticRouter location={path}>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<><ProductHero /><HomeSections /></>} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/recipes" element={<RecipePage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="*" element={<PolicyPage />} />
        </Routes>
      </main>
      <Footer />
    </StaticRouter>
  )
}
