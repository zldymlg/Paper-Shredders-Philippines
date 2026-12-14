import { Check, Mail, MessageCircle, Phone, ShieldCheck, Truck, Wrench } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { Breadcrumbs, Button, Container, CtaBand } from '../components/ui'
import { particleSize, productSpecs, products, type ProductItem } from '../data/products'
import { breadcrumbLd, SITE, useSeo } from '../lib/seo'

export default function ProductDetail({ p }: { p: ProductItem }) {
  const specs = productSpecs(p)
  const related = products.filter((x) => x.slug !== p.slug && (x.brand === p.brand || x.duty === p.duty)).slice(0, 4)
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Paper Shredders', path: '/paper-shredders-list' },
    { name: `${p.brand} ${p.model}`, path: p.path },
  ]
  const subject = encodeURIComponent(`Quotation request: ${p.name}`)

  useSeo({
    title: `${p.name} (${p.cut}) – ${p.sheets} Sheets, ${p.bin}L`,
    description: `${p.name}: ${p.duty.toLowerCase()} ${p.cut.toLowerCase()} shredder. ${p.sheetsNote}, ${p.shredSize} shred size, ${p.bin} L bin. Request a quotation with FREE delivery in the Philippines.`,
    path: p.path,
    jsonLd: [
      breadcrumbLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: p.name,
        image: `${SITE.url}${p.image}`,
        brand: { '@type': 'Brand', name: p.brand },
        model: p.model,
        category: 'Paper Shredders',
        description: `${p.duty} ${p.cut.toLowerCase()} paper shredder. ${p.sheetsNote}.`,
        additionalProperty: specs.map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
      },
    ],
  })

  return (
    <>
      <section className="px-2 sm:px-4">
        <div className="grid-lines relative overflow-hidden rounded-b-[2rem] bg-ink-900 pb-8 pt-28 sm:rounded-b-[3rem] sm:pb-12 sm:pt-32">
          <div aria-hidden className="absolute -right-32 top-10 size-[30rem] rounded-full bg-brand-500/15 blur-3xl" />
          <Container className="relative">
            <Breadcrumbs items={crumbs} />
            <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
              <div className="flex min-h-80 flex-col overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-white via-white to-brand-200">
                <div className="flex flex-wrap gap-2 p-4 sm:p-5">
                  <span className="rounded-full bg-ink-900 px-3 py-1.5 text-xs font-semibold text-brand-400">{p.duty}</span>
                  <span className="rounded-full bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white">{p.cut}</span>
                  {p.security && <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 ring-1 ring-ink-900/10">{p.security}</span>}
                  {p.autofeed && <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink-700 ring-1 ring-ink-900/10">Auto-feed {p.autofeed}</span>}
                </div>
                <div className="relative flex flex-1 items-center justify-center px-8 pb-8 pt-2">
                  <div className="relative w-fit max-w-full">
                    <div aria-hidden className="absolute inset-x-[8%] -bottom-2 h-6 rounded-[50%] bg-ink-900/20 blur-md" />
                    <img src={p.image} alt={`${p.name} front view`} className="relative max-h-72 w-auto max-w-full object-contain sm:max-h-80 lg:max-h-[28rem]" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center py-2 lg:py-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-400">{p.brand}</p>
                <h1 className="mt-3 text-4xl font-semibold leading-[1.05] text-white sm:text-5xl">{p.model}</h1>
                <p className="mt-2 text-xl font-medium text-white/55">Paper shredder</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                  {p.duty} {p.cut.toLowerCase()} shredder. {p.sheetsNote}.
                </p>
                <dl className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    [p.autofeed ? `${p.autofeed}` : `${p.sheets}`, p.autofeed ? 'Auto-feed sheets' : 'Sheets per pass'],
                    [particleSize(p.shredSize), 'Shred size'],
                    [`${p.bin} L`, 'Waste bin'],
                  ].map(([v, l]) => (
                    <div key={l} className="flex flex-col-reverse rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                      <dt className="mt-1 text-xs text-white/55">{l}</dt>
                      <dd className="font-display text-xl font-semibold text-white sm:text-2xl">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-8 space-y-3">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-white/85">
                      <span className="grid size-6 place-items-center rounded-md bg-brand-500 text-white">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button to={`mailto:${SITE.salesEmail}?subject=${subject}`}>Request a quotation</Button>
                  <Button to="tel:+639164503614" variant="ghost-light">
                    Viber +63-916-450-3614
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 sm:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">Technical specifications</h2>
            <table className="mt-6 w-full text-left text-sm">
              <tbody className="divide-y divide-ink-900/5">
                {specs.map((s) => (
                  <tr key={s.label}>
                    <th scope="row" className="w-2/5 py-3.5 pr-4 font-medium text-ink-600">{s.label}</th>
                    <td className="py-3.5 font-semibold text-ink-900">{s.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <h3 className="mt-10 text-lg font-semibold">What it can shred</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.shreds.map((s) => (
                <li key={s} className="rounded-full bg-brand-500/15 px-4 py-2 text-sm font-semibold text-brand-800">{s}</li>
              ))}
            </ul>
          </div>
          <aside className="space-y-5">
            <div className="rounded-3xl bg-ink-900 p-7 text-white">
              <h2 className="text-xl font-semibold">Order in 3 easy steps</h2>
              <ol className="mt-5 space-y-4 text-sm text-white/70">
                {['Request a quotation by call, Viber or email', 'Send your purchase order', 'Delivered in 3–5 working days with a demo'].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500 font-display text-sm font-bold text-white">{i + 1}</span>
                    <span className="pt-1">{t}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6 space-y-2 border-t border-white/10 pt-6 text-sm">
                <a href="tel:+6323705065" className="flex items-center gap-3 hover:text-brand-400"><Phone className="size-4 text-brand-400" />(02) 370-5065</a>
                <a href="tel:+639164503614" className="flex items-center gap-3 hover:text-brand-400"><MessageCircle className="size-4 text-brand-400" />+63-916-450-3614 (Viber)</a>
                <a href={`mailto:${SITE.salesEmail}?subject=${subject}`} className="flex items-center gap-3 hover:text-brand-400"><Mail className="size-4 text-brand-400" />{SITE.salesEmail}</a>
              </div>
            </div>
            <ul className="grid gap-3 rounded-3xl bg-white p-6 text-sm ring-1 ring-ink-900/5">
              {[
                [Truck, 'FREE nationwide delivery'],
                [Wrench, 'Installation and after-sales support'],
                [ShieldCheck, 'Genuine products from leading brands'],
              ].map(([Icon, t]) => {
                const I = Icon as typeof Truck
                return (
                  <li key={t as string} className="flex items-center gap-3 font-medium">
                    <I className="size-5 text-brand-600" /> {t as string}
                  </li>
                )
              })}
            </ul>
          </aside>
        </Container>
      </section>

      <section>
        <Container>
          <h2 className="text-2xl font-semibold sm:text-3xl">Related paper shredders</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
