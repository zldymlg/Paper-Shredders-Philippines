import { Mail, MessageCircle, Phone } from 'lucide-react'
import { Accent, Container, CtaBand, FaqList, PageHero, SectionHeading } from '../components/ui'
import { orderFaqs, orderSteps } from '../data/content'
import { breadcrumbLd, SITE, useSeo } from '../lib/seo'

const path = '/order-paper-shredders'

export default function HowToOrder() {
  useSeo({
    title: 'How to Order Your Paper Shredder in 3 Easy Steps',
    description: 'Order a paper shredder in the Philippines in 3 easy steps: request a quotation by phone, Viber or email, send your purchase order, and get delivery in 3–5 working days.',
    path,
    jsonLd: [
      breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'How to Order', path }]),
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'How to order your paper shredder',
        step: orderSteps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.body })),
      },
    ],
  })

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'How to Order', path }]}
        title={<>How to Order Your <strong className="font-bold text-brand-400">Paper Shredder</strong></>}
        intro="Three easy steps to purchase your paper shredder. Our trained product specialists will help you choose the model that fits your business and budget."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <ol className="grid gap-5 lg:grid-cols-3">
            {orderSteps.map((s, i) => (
              <li key={s.title} className={`relative flex flex-col rounded-3xl p-8 ${i === 1 ? 'bg-ink-900 text-white' : 'bg-white ring-1 ring-ink-900/5'}`}>
                <span className={`font-display text-7xl font-bold leading-none ${i === 1 ? 'text-brand-400' : 'text-brand-500'}`}>0{i + 1}</span>
                <h2 className="mt-8 text-2xl font-semibold">{s.title}</h2>
                <p className={`mt-3 leading-relaxed ${i === 1 ? 'text-white/65' : 'text-ink-600'}`}>{s.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Include in your request" title={<>What we need for your <Accent>quotation</Accent></>} />
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {['Name / company name', 'Company address', 'Item model and description', 'Quantity needed'].map((t, i) => (
                  <li key={t} className="flex items-center gap-4 rounded-2xl bg-white p-5 font-medium ring-1 ring-ink-900/5">
                    <span className="grid size-9 place-items-center rounded-xl bg-brand-500 font-display font-bold text-white">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-brand-500 p-8 sm:p-10">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">Ready to order? Reach our sales team.</h2>
              <div className="mt-8 grid gap-3">
                {[
                  [Phone, 'Telephone', '(+63-2) 370-5065', 'tel:+6323705065'],
                  [MessageCircle, 'Mobile / Viber', '+63-916-450-3614', 'tel:+639164503614'],
                  [Mail, 'Email', SITE.salesEmail, `mailto:${SITE.salesEmail}`],
                ].map(([Icon, l, v, h]) => {
                  const I = Icon as typeof Phone
                  return (
                    <a key={l as string} href={h as string} className="flex items-center gap-4 rounded-2xl bg-ink-950 p-4 text-white transition hover:bg-ink-800">
                      <span className="grid size-11 place-items-center rounded-xl bg-brand-500 text-white"><I className="size-5" /></span>
                      <span>
                        <span className="block text-xs text-white/55">{l as string}</span>
                        <span className="font-display text-lg font-semibold">{v as string}</span>
                      </span>
                    </a>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading eyebrow="Ordering FAQ" title={<>Ordering &amp; <Accent>delivery</Accent></>} />
            <div className="mt-8">
              <FaqList faqs={orderFaqs} />
            </div>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
