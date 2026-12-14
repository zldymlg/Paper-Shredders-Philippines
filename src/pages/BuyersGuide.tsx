import { Check, X } from 'lucide-react'
import { Accent, Container, CtaBand, PageHero, SectionHeading } from '../components/ui'
import { budgetTiers, buyingMistakes, comparison, cutTypes, guideFactors } from '../data/content'
import { breadcrumbLd, useSeo } from '../lib/seo'

const path = '/paper-shredders-buying-guide'

const toc = [
  ['features', 'Features to look for'],
  ['comparison', 'Personal vs heavy-duty'],
  ['mistakes', 'Top buying mistakes'],
  ['budget', 'How much to spend'],
]

export default function BuyersGuide() {
  useSeo({
    title: "Buyer's Guide to Paper Shredders – Features, Comparison & Prices",
    description: 'How to choose the best paper shredder in the Philippines: cut types, sheet capacity, run time, personal vs heavy-duty comparison, top mistakes to avoid and budget price ranges.',
    path,
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: "Buyer's Guide", path }]),
      { '@context': 'https://schema.org', '@type': 'Article', headline: "Buyer's Guide to Paper Shredders", author: { '@type': 'Organization', name: 'Paper Shredders Philippines' } },
    ],
  })

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: "Buyer's Guide", path }]}
        title={<>Buyer's Guide to <strong className="font-bold text-brand-400">Paper Shredders</strong></>}
        intro="Everything you need to choose the right shredder for your home office or business, from security levels to budget."
      >
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
          {toc.map(([id, l]) => (
            <a key={id} href={`#${id}`} className="rounded-full px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-brand-500 hover:text-white hover:ring-brand-500">
              {l}
            </a>
          ))}
        </nav>
      </PageHero>

      <article>
        <section id="features" className="scroll-mt-24 py-16 sm:py-24">
          <Container>
            <SectionHeading eyebrow="Best paper shredders for home offices" title={<>Features to look for <Accent>before buying</Accent></>} />
            <h3 className="mt-12 text-xl font-semibold">1. Choose the right cut type</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {cutTypes.map((c) => (
                <div key={c.name} className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold">{c.name}</h4>
                    <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold text-brand-800">{c.level}</span>
                  </div>
                  <div className="mt-4 flex gap-1" aria-hidden>
                    {[1, 2, 3].map((n) => (
                      <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= c.score ? 'bg-brand-500' : 'bg-surface'}`} />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-ink-600">{c.note}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {guideFactors.map((g, gi) => (
                <div key={g.title} className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5">
                  <h3 className="text-xl font-semibold">{gi + 2}. {g.title}</h3>
                  <dl className="mt-4 divide-y divide-ink-900/5">
                    {g.rows.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-3 text-sm">
                        <dt className="font-semibold">{k}</dt>
                        <dd className="text-right text-ink-600">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {[
                ['5. Anti-jam features', 'Auto-reverse, jam prevention and overload protection reduce frustration and extend lifespan.'],
                ['6. Noise level', 'For video calls and home offices, choose a quieter model around 55–60 dB.'],
                ['7. Additional features', 'Credit card, staple and clip shredding, safety lock or auto-stop sensor, and a pull-out bin.'],
              ].map(([t, b]) => (
                <div key={t} className="rounded-3xl bg-ink-900 p-6 text-white">
                  <h3 className="text-xl font-semibold text-brand-400">{t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{b}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section id="comparison" className="scroll-mt-24 pb-16 sm:pb-24">
          <Container>
            <SectionHeading eyebrow="Comparison" title={<>Heavy-duty vs personal: <Accent>which is right?</Accent></>} />
            <div className="mt-10 overflow-x-auto rounded-3xl bg-white ring-1 ring-ink-900/5">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="font-display text-base">
                    <th scope="col" className="p-5">Feature</th>
                    <th scope="col" className="p-5">Personal shredder</th>
                    <th scope="col" className="bg-ink-900 p-5 text-brand-400">Heavy-duty shredder</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-900/5">
                  {comparison.map(([f, a, b]) => (
                    <tr key={f}>
                      <th scope="row" className="p-5 font-semibold">{f}</th>
                      <td className="p-5 text-ink-600">{a}</td>
                      <td className="bg-brand-500/10 p-5 font-medium">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { t: 'Personal paper shredder', pros: ['Affordable', 'Compact and easy to store', 'Quiet operation', 'Energy-efficient'], cons: ['Lower sheet capacity', 'Smaller waste bin', 'Needs cooling periods'] },
                { t: 'Heavy-duty paper shredder', pros: ['High sheet capacity', 'Longer continuous operation', 'Larger waste bin', 'Built for demanding use'], cons: ['More expensive', 'Larger footprint', 'Higher power consumption'] },
              ].map((c) => (
                <div key={c.t} className="rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
                  <h3 className="text-xl font-semibold">{c.t}</h3>
                  <div className="mt-5 grid gap-6 sm:grid-cols-2">
                    <ul className="space-y-2 text-sm">
                      {c.pros.map((x) => <li key={x} className="flex gap-2"><Check className="size-4 shrink-0 text-brand-600" strokeWidth={3} />{x}</li>)}
                    </ul>
                    <ul className="space-y-2 text-sm text-ink-600">
                      {c.cons.map((x) => <li key={x} className="flex gap-2"><X className="size-4 shrink-0 text-red-500" strokeWidth={3} />{x}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section id="mistakes" className="scroll-mt-24 pb-16 sm:pb-24">
          <Container>
            <SectionHeading eyebrow="Avoid these" title={<>Top mistakes when <Accent>buying a shredder</Accent></>} />
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {buyingMistakes.map((m, i) => (
                <li key={m.title} className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5">
                  <span className="font-display text-3xl font-bold text-brand-500">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-semibold leading-snug">{m.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{m.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section id="budget" className="scroll-mt-24">
          <Container>
            <SectionHeading eyebrow="Pricing in the Philippines" title={<>How much should you <Accent>spend?</Accent></>} intro="For most Filipino households and home offices, ₱3,000–₱8,000 offers the best value: a reliable cross-cut shredder with anti-jam features and enough capacity for regular use." />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {budgetTiers.map((t) => (
                <div key={t.name} className={`flex flex-col rounded-3xl p-7 ${t.featured ? 'bg-brand-500 text-white' : 'bg-white ring-1 ring-ink-900/5'}`}>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${t.featured ? 'text-white' : 'text-brand-700'}`}>{t.name}{t.featured && ' · Recommended'}</p>
                  <p className="mt-3 font-display text-2xl font-bold">{t.range}</p>
                  <p className={`mt-1 text-sm ${t.featured ? 'text-white/85' : 'text-ink-600'}`}>{t.for}</p>
                  <ul className="mt-6 space-y-2 text-sm">
                    {t.points.map((p) => <li key={p} className="flex gap-2"><Check className={`size-4 shrink-0 ${t.featured ? 'text-white' : 'text-brand-600'}`} strokeWidth={3} />{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </article>
      <CtaBand />
    </>
  )
}
