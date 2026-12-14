import { SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { Container, CtaBand, PageHero } from '../components/ui'
import { brands, products } from '../data/products'
import { breadcrumbLd, SITE, useSeo } from '../lib/seo'

const path = '/paper-shredders-list'
const filters = ['All', 'Heavy Duty', 'Light Duty', 'Micro Cut', 'Auto-feed', 'Shreds CDs & cards'] as const

export default function ProductList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [brand, setBrand] = useState('All brands')
  const [sort, setSort] = useState('featured')

  useSeo({
    title: 'List of Paper Shredders – Office, Heavy-Duty & Auto-Feed Models',
    description: 'Compare 18 paper shredders from GBC, TPPS, OMI Tech, Comix, Filux and Acura. Cross-cut, micro-cut and auto-feed models with full specifications and FREE delivery in the Philippines.',
    path,
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Paper Shredders', path }]),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}${p.path}`, name: p.name })),
      },
    ],
  })

  const list = useMemo(() => {
    let r = products.filter((p) => {
      if (brand !== 'All brands' && p.brand !== brand) return false
      if (filter === 'Heavy Duty' || filter === 'Light Duty') return p.duty === filter
      if (filter === 'Micro Cut') return p.cut === 'Micro Cut'
      if (filter === 'Auto-feed') return !!p.autofeed
      if (filter === 'Shreds CDs & cards') return p.shreds.some((s) => /CD|card/i.test(s))
      return true
    })
    if (sort === 'sheets') r = [...r].sort((a, b) => (b.autofeed ?? b.sheets) - (a.autofeed ?? a.sheets))
    if (sort === 'bin') r = [...r].sort((a, b) => b.bin - a.bin)
    return r
  }, [filter, brand, sort])

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Paper Shredders', path }]}
        title={
          <>
            List of <strong className="font-bold text-brand-400">Paper Shredders</strong>
          </>
        }
        intro="Office, commercial, heavy-duty and auto-feed paper shredders from trusted brands. Compare capacity, shred size and bin volume, then request a quotation."
      />
      <section className="py-12 sm:py-16">
        <Container>
          <div className="flex flex-col gap-4 rounded-3xl bg-white p-3 ring-1 ring-ink-900/5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-1.5 overflow-x-auto" role="group" aria-label="Filter shredders">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`min-w-max rounded-xl px-4 py-2.5 text-sm font-semibold transition ${filter === f ? 'bg-ink-900 text-brand-400' : 'text-ink-600 hover:bg-surface'}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 px-1">
              <SlidersHorizontal className="size-4 text-ink-600" />
              <label className="sr-only" htmlFor="brand">Brand</label>
              <select id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} className="rounded-xl bg-surface px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-brand-500">
                <option>All brands</option>
                {brands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
              <label className="sr-only" htmlFor="sort">Sort</label>
              <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-xl bg-surface px-3 py-2.5 text-sm font-medium outline-none focus:ring-2 focus:ring-brand-500">
                <option value="featured">Featured</option>
                <option value="sheets">Most sheets</option>
                <option value="bin">Largest bin</option>
              </select>
            </div>
          </div>
          <p className="mt-6 text-sm text-ink-600" aria-live="polite">
            Showing <strong className="text-ink-900">{list.length}</strong> of {products.length} paper shredders
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          {list.length === 0 && <p className="rounded-3xl bg-white p-10 text-center text-ink-600">No shredders match these filters. Try another brand or category.</p>}
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
