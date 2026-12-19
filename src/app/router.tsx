import { createBrowserRouter } from 'react-router'
import { RootLayout } from './RootLayout'

// Every page is its own chunk, so Shop, Product and Recipes never download the home story (or GSAP).
// The router keeps the current page on screen until the next one has loaded, and index.html starts
// downloading the current page's chunk in parallel with the main bundle (routePreload in vite.config.ts).
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    hydrateFallbackElement: <></>,
    children: [
      { path: 'contact', lazy: () => import('@/pages/ContactPage').then(m => ({ Component: m.ContactPage })) },
      { path: 'checkout', lazy: () => import('@/pages/CheckoutPage').then(m => ({ Component: m.CheckoutPage })) },
      ...['privacy', 'terms', 'shipping'].map(path => ({ path, lazy: () => import('@/pages/PolicyPage').then(m => ({ Component: m.PolicyPage })) })),
      { index: true, lazy: () => import('@/pages/HomePage').then(m => ({ Component: m.HomePage })) },
      { path: 'shop', lazy: () => import('@/pages/ShopPage').then(m => ({ Component: m.ShopPage })) },
      { path: 'product/:slug', lazy: () => import('@/pages/ProductPage').then(m => ({ Component: m.ProductPage })) },
      { path: 'recipes/cheese-mania-makhana?', lazy: () => import('@/pages/RecipePage').then(m => ({ Component: m.RecipePage })) },
      { path: '*', lazy: () => import('@/pages/NotFoundPage').then(m => ({ Component: m.NotFoundPage })) },
    ],
  },
])
