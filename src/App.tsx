import type { JSX } from 'react'
import { useRef } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import { products } from './data/products'
import { RouterProvider, useRouter } from './lib/router'
import { useScrollReveal } from './lib/useScrollReveal'
import About from './pages/About'
import AllAbout from './pages/AllAbout'
import Blog from './pages/Blog'
import BuyersGuide from './pages/BuyersGuide'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import Home from './pages/Home'
import HowToOrder from './pages/HowToOrder'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import ProductList from './pages/ProductList'
import Sitemap from './pages/Sitemap'

const routes: Record<string, () => JSX.Element> = {
  '/': Home,
  '/paper-shredders-list': ProductList,
  '/list_of_all_paper_shredders': ProductList,
  '/order-paper-shredders': HowToOrder,
  '/paper-shredders-buying-guide': BuyersGuide,
  '/about-paper-shredders-ph': About,
  '/contact-paper-shredders': Contact,
  '/frequently-asked-questions-paper-shredder': Faq,
  '/all-about-paper-shredders': AllAbout,
  '/blog': Blog,
  '/paper-shredder-sitemap': Sitemap,
}

function Main() {
  const { path } = useRouter()
  const ref = useRef<HTMLElement>(null)
  useScrollReveal(ref, path)
  return (
    <main id="main" ref={ref} tabIndex={-1} className="outline-none">
      <Page key={path} />
    </main>
  )
}

function Page() {
  const { path } = useRouter()
  const product = products.find((p) => p.path === path)
  if (product) return <ProductDetail key={product.slug} p={product} />
  const Component = routes[path] ?? NotFound
  return <Component />
}

export default function App() {
  return (
    <RouterProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-900"
      >
        Skip to content
      </a>
      <Header />
      <Main />
      <Footer />
    </RouterProvider>
  )
}
