import { Container, PageHero } from '../components/ui'
import { blogCategories, navLinks } from '../data/content'
import { products } from '../data/products'
import { Link } from '../lib/router'
import { breadcrumbLd, useSeo } from '../lib/seo'

const path = '/paper-shredder-sitemap'

export default function Sitemap() {
  useSeo({
    title: 'Sitemap',
    description: 'Sitemap of Paper Shredders Philippines: all pages, paper shredder products, buying guides and blog articles.',
    path,
    jsonLd: breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Sitemap', path }]),
  })
  const pages = [...navLinks, { label: 'All About Paper Shredders', to: '/all-about-paper-shredders' }, { label: 'Blog', to: '/blog' }, { label: 'Contact Us', to: '/contact-paper-shredders' }]
  const col = 'rounded-3xl bg-white p-7 ring-1 ring-ink-900/5'
  return (
    <>
      <PageHero crumbs={[{ name: 'Home', path: '/' }, { name: 'Sitemap', path }]} title={<>Site<strong className="font-bold text-brand-400">map</strong></>} />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className={col}>
            <h2 className="text-xl font-semibold">Pages</h2>
            <ul className="mt-4 space-y-2 text-sm">{pages.map((p) => <li key={p.to}><Link to={p.to} className="text-ink-700 hover:text-brand-700">{p.label}</Link></li>)}</ul>
          </div>
          <div className={col}>
            <h2 className="text-xl font-semibold">Paper shredders</h2>
            <ul className="mt-4 space-y-2 text-sm">{products.map((p) => <li key={p.slug}><Link to={p.path} className="text-ink-700 hover:text-brand-700">{p.name}</Link></li>)}</ul>
          </div>
          <div className={col}>
            <h2 className="text-xl font-semibold">Blog</h2>
            {blogCategories.map((c) => (
              <div key={c.name} className="mt-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-brand-700">{c.name}</h3>
                <ul className="mt-2 space-y-2 text-sm text-ink-700">{c.posts.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
