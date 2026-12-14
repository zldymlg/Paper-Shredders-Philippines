import { ArrowUpRight, Clock } from 'lucide-react'
import officeImg from '../assets/photos/office-shredding.webp'
import { Container, CtaBand, PageHero } from '../components/ui'
import { blogCategories } from '../data/content'
import { breadcrumbLd, useSeo } from '../lib/seo'

const path = '/blog'

export default function Blog() {
  useSeo({
    title: 'Blog – Document Security & Paper Shredder Guides',
    description: 'Guides on document security, identity theft prevention, the Data Privacy Act, and choosing the best paper shredder for your home or business in the Philippines.',
    path,
    jsonLd: breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path }]),
  })
  const [featured, ...rest] = blogCategories[0].posts

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Blog', path }]}
        title={<>Insights on <strong className="font-bold text-brand-400">document security</strong></>}
        intro="Practical guides on shredding, privacy compliance, and choosing the right machine."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <article className="grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink-900/5 lg:grid-cols-2">
            <img src={officeImg} alt="" loading="lazy" className="aspect-[16/10] size-full object-cover" />
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="w-max rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">Featured</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight">{featured}</h2>
              <p className="mt-4 text-ink-600">Why secure document destruction is a basic safeguard for every office, from small businesses to government agencies.</p>
              <p className="mt-6 flex items-center gap-2 text-sm text-ink-600"><Clock className="size-4" /> Coming soon</p>
            </div>
          </article>
          {blogCategories.map((c, ci) => (
            <div key={c.name} className="mt-16">
              <h2 className="text-2xl font-semibold sm:text-3xl">{c.name}</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(ci === 0 ? rest : c.posts).map((t) => (
                  <li key={t} className="group flex flex-col justify-between rounded-3xl bg-white p-6 ring-1 ring-ink-900/5 transition hover:ring-brand-500">
                    <h3 className="font-display text-lg font-semibold leading-snug">{t}</h3>
                    <div className="mt-6 flex items-center justify-between text-sm text-ink-600">
                      <span className="text-brand-700">{c.name}</span>
                      <span className="grid size-8 place-items-center rounded-full bg-surface transition group-hover:bg-brand-500 group-hover:text-white"><ArrowUpRight className="size-4" /></span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
