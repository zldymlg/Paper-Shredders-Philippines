import { AlertTriangle, Check, Droplet, Recycle } from 'lucide-react'
import { Accent, Container, CtaBand, FaqList, PageHero, SectionHeading } from '../components/ui'
import { benefits, cutTypes, shredderFaqs } from '../data/content'
import { breadcrumbLd, faqLd, useSeo } from '../lib/seo'

const path = '/all-about-paper-shredders'

const levels = [
  { range: 'P-1 to P-2', use: 'General, non-confidential documents', w: 'w-1/3' },
  { range: 'P-3 to P-4', use: 'Personal and business information', w: 'w-2/3' },
  { range: 'P-5 to P-7', use: 'Highly confidential or regulated documents', w: 'w-full' },
]

export default function AllAbout() {
  useSeo({
    title: 'All You Need to Know about Paper Shredders',
    description: 'Learn how paper shredders work, the difference between strip-cut, cross-cut and micro-cut, P-1 to P-7 security levels, maintenance tips and the benefits of secure shredding.',
    path,
    jsonLd: [breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'All About Paper Shredders', path }]), faqLd(shredderFaqs)],
  })

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'All About Paper Shredders', path }]}
        title={<>All you need to know about <strong className="font-bold text-brand-400">paper shredders</strong></>}
        intro="A paper shredder cuts documents into small pieces to securely dispose of sensitive or confidential information, protecting you from identity theft, fraud and unauthorized access."
      />
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Security levels" title={<>Which security level <Accent>do you need?</Accent></>} />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <div className="space-y-4 rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
              {levels.map((l) => (
                <div key={l.range}>
                  <div className="flex justify-between text-sm"><span className="font-display text-lg font-semibold">{l.range}</span></div>
                  <div className="mt-2 h-3 rounded-full bg-surface"><div className={`h-3 rounded-full bg-brand-500 ${l.w}`} /></div>
                  <p className="mt-2 text-sm text-ink-600">{l.use}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {cutTypes.map((c) => (
                <div key={c.name} className="flex items-center gap-4 rounded-3xl bg-ink-900 p-5 text-white">
                  <span className="font-display text-3xl font-bold text-brand-400">{c.score}</span>
                  <div><h3 className="font-semibold">{c.name}</h3><p className="text-sm text-white/60">{c.note}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading eyebrow="Benefits of paper shredding" title={<>Why every organization <Accent>should shred</Accent></>} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b, i) => (
                <div key={b.title} className={`rounded-3xl p-6 ${i === 2 ? 'bg-brand-500 text-white' : 'bg-white ring-1 ring-ink-900/5'}`}>
                  <Check className={`size-6 ${i === 2 ? 'text-white' : 'text-brand-600'}`} strokeWidth={3} />
                  <h3 className="mt-4 font-semibold">{b.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${i === 2 ? 'text-white/85' : 'text-ink-600'}`}>{b.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20 grid gap-4 md:grid-cols-3">
            {[
              { icon: Droplet, t: 'Maintenance', items: ['Oil the blades regularly', 'Empty the bin before it is full', 'Stay within sheet capacity', 'Remove jams promptly', 'Keep dust away from cutters'] },
              { icon: AlertTriangle, t: 'Never shred', items: ['Thick cardboard (unless supported)', 'Metal larger than paper clips', 'Batteries', 'Wet paper', 'Laminated documents (unless supported)'] },
              { icon: Recycle, t: 'Always shred', items: ['Bank statements', 'Medical records', 'Tax documents', 'Pay stubs', 'Expired IDs (if supported)'] },
            ].map((c) => (
              <div key={c.t} className="rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
                <span className="grid size-11 place-items-center rounded-xl bg-ink-900 text-brand-400"><c.icon className="size-5" /></span>
                <h3 className="mt-5 text-xl font-semibold">{c.t}</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink-600">{c.items.map((x) => <li key={x}>• {x}</li>)}</ul>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.8fr]">
            <SectionHeading eyebrow="20 questions answered" title={<>Paper shredder <Accent>Q&amp;A</Accent></>} />
            <FaqList faqs={shredderFaqs} />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
