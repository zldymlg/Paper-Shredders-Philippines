import { ArrowUpRight, BadgeCheck, Check, FileLock2, Headset, Layers, ShieldCheck, Truck, Wrench } from 'lucide-react'
import { useState } from 'react'
import heroImg from '../assets/photos/hero-specialist.webp'
import officeImg from '../assets/photos/office-shredding.webp'
import ProductCard from '../components/ProductCard'
import { Accent, ArrowBadge, Button, Container, CtaBand, FaqList, SectionHeading } from '../components/ui'
import { cutTypes, documentsToShred, industries, shredderFaqs, yearsOfService } from '../data/content'
import { products } from '../data/products'
import { Link } from '../lib/router'
import { faqLd, useSeo } from '../lib/seo'

const bySlug = (s: string) => products.find((p) => p.slug === s)!

const solutions = [
  {
    tab: 'Office Shredders',
    title: 'Office & Small Business Shredders',
    body: 'Compact cross-cut and micro-cut shredders for daily disposal of receipts, statements, and HR files. Many models also shred CDs, credit cards, staples, and paper clips.',
    points: ['8–17 sheets per pass', 'Cross-cut and micro-cut security', 'Shreds cards, CDs, staples and clips'],
    product: bySlug('omi-tech-dm-220c'),
  },
  {
    tab: 'Heavy-Duty',
    title: 'Heavy-Duty Commercial Shredders',
    body: 'Built for shared offices and departments that shred every day. Long continuous run times, 45–60 liter bins, and quiet LCD-controlled motors.',
    points: ['Up to 24 hours continuous run time', '45–60 liter waste bins', 'P-4 security and LCD touch panels'],
    product: bySlug('tpps-mdc425-60l'),
  },
  {
    tab: 'Auto-Feed',
    title: 'Auto-Feed Shredders',
    body: 'Load a full stack and walk away. Auto-feed shredders destroy up to 300 sheets unattended, so your team spends time on work, not feeding paper.',
    points: ['100, 150 and 300-sheet auto-feed', 'Micro-cut security up to P-5', 'PIN lock and anti-jam technology'],
    product: bySlug('gbc-300m'),
  },
]

const features = [
  { icon: Headset, title: 'Expert consultation', body: 'Our specialists recommend the right model, size, and security level for your volume and budget.' },
  { icon: Truck, title: 'FREE nationwide delivery', body: 'Delivered within 3–5 working days anywhere in the Philippines, with a demo on delivery.' },
  { icon: Layers, title: 'Complete range', body: '18 models from GBC, TPPS, OMI Tech, Comix, Filux and Acura, from light duty to industrial.' },
  { icon: Wrench, title: 'After-sales support', body: 'Installation assistance, user training, preventive maintenance and technical support.' },
]

export default function Home() {
  const [tab, setTab] = useState(0)
  const s = solutions[tab]
  const homeFaqs = shredderFaqs.slice(0, 6)

  useSeo({
    title: 'Paper Shredders Philippines | Office, Heavy-Duty & Micro-Cut Shredders',
    description:
      'Leading supplier of office, heavy-duty, cross-cut and micro-cut paper shredders in the Philippines. GBC, TPPS, OMI Tech, Comix, Filux and Acura with FREE nationwide delivery.',
    path: '/',
    jsonLd: faqLd(homeFaqs),
  })

  return (
    <>
      {/* Hero */}
      <section className="px-2 sm:px-4">
        <div className="grid-lines relative overflow-hidden rounded-b-[2rem] bg-ink-900 pt-28 sm:rounded-b-[3rem] sm:pt-32">
          <div aria-hidden className="absolute -left-40 top-20 size-[36rem] rounded-full bg-brand-500/10 blur-3xl" />
          <div aria-hidden className="absolute right-0 top-0 h-full w-1/2 bg-[linear-gradient(135deg,transparent_45%,rgba(255,255,255,0.025)_45%,rgba(255,255,255,0.025)_70%,transparent_70%)]" />
          <Container className="relative">
            <h1 className="max-w-5xl text-[2.6rem] font-normal leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Protect Every <strong className="font-bold">Confidential</strong> Page
              <ArrowUpRight aria-hidden className="ml-3 inline size-[0.7em] -translate-y-1 text-brand-400" strokeWidth={1.5} />
              <br className="hidden sm:block" /> with <strong className="font-bold text-brand-400">Paper Shredders</strong> PH
            </h1>

            <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_1.1fr_1fr]">
              <div className="pb-6 lg:pb-16">
                <p className="max-w-sm text-base leading-relaxed text-white/65">
                  The Philippines' trusted supplier of office, commercial, heavy-duty and industrial paper shredders. Secure document destruction for businesses, government agencies, schools and hospitals.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button to="/contact-paper-shredders">Get a Quote</Button>
                  <Button to="/paper-shredders-list" variant="ghost-light">
                    Browse shredders
                  </Button>
                </div>
                <div className="mt-10 flex items-center gap-3 text-sm text-white/60">
                  <BadgeCheck className="size-9 text-brand-400" strokeWidth={1.5} />
                  <p>
                    <span className="block font-display text-base font-semibold text-white">Since 1985</span>
                    Quality Machine Seal of Excellence
                  </p>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[15rem] sm:max-w-[17rem]">
                <div aria-hidden className="absolute inset-x-6 bottom-0 top-16 rounded-t-[10rem] bg-gradient-to-b from-brand-400 to-brand-600" />
                <img src={heroImg} alt="Paper Shredders Philippines product specialist holding confidential documents" className="relative z-10 w-full [mask-image:linear-gradient(to_bottom,black_80%,transparent)]" fetchPriority="high" />
              </div>

              <div className="relative pb-10 lg:pb-16">
                <ul className="relative space-y-7 border-l border-dashed border-white/20 pl-7">
                  {['FREE nationwide delivery', 'Cross-cut & micro-cut security', 'Expert after-sales support'].map((t) => (
                    <li key={t} className="relative font-display text-lg text-white">
                      <span className="absolute -left-[33px] top-1.5 size-3 rounded-full bg-brand-500 ring-4 ring-brand-500/20" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur">
                  <div className="flex -space-x-3">
                    {products.slice(0, 3).map((p) => (
                      <img key={p.slug} src={p.image} alt="" className="size-11 rounded-full bg-white object-contain p-1 ring-2 ring-ink-900" />
                    ))}
                  </div>
                  <p className="text-sm text-white/60">
                    <span className="block font-display text-2xl font-semibold leading-none text-white">{yearsOfService()} yrs</span>
                    serving Filipino businesses
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Solutions tabs */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            center
            title={
              <>
                Secure Shredding <ArrowBadge /> for Every <Accent>Workplace</Accent>
              </>
            }
            intro="From home offices to government agencies, our paper shredders are matched to your shredding volume, security requirements, and budget."
          />
          <div role="tablist" aria-label="Shredder categories" className="mx-auto mt-10 flex max-w-2xl gap-2 overflow-x-auto rounded-2xl bg-white p-1.5 ring-1 ring-ink-900/5">
            {solutions.map((x, i) => (
              <button
                key={x.tab}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`min-w-max flex-1 rounded-xl px-4 py-3 text-sm font-semibold transition ${tab === i ? 'bg-ink-900 text-brand-400 shadow' : 'text-ink-600 hover:bg-surface'}`}
              >
                {x.tab}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col rounded-3xl bg-white p-7 ring-1 ring-ink-900/5 sm:p-10">
              <h3 className="text-2xl font-semibold sm:text-3xl">{s.title}</h3>
              <p className="mt-4 leading-relaxed text-ink-600">{s.body}</p>
              <p className="mt-7 font-display font-semibold">Benefits</p>
              <ul className="mt-3 space-y-3">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 text-ink-700">
                    <span className="grid size-6 place-items-center rounded-md bg-brand-500 text-white">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Button to={s.product.path} variant="outline">
                  View {s.product.brand} {s.product.model}
                </Button>
              </div>
            </div>
            <div className="grid-lines relative flex min-h-[28rem] items-end justify-center overflow-hidden rounded-3xl bg-ink-900 px-8 pb-24 pt-8">
              <div aria-hidden className="absolute bottom-16 left-1/2 h-[72%] w-[68%] -translate-x-1/2 rounded-t-full bg-brand-500" />
              <img key={s.product.slug} src={s.product.image} alt={s.product.name} className="relative z-10 max-h-[22rem] w-auto max-w-full object-contain drop-shadow-2xl" />
              <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-3 rounded-2xl bg-ink-950/70 px-4 py-3 text-sm text-white ring-1 ring-white/10 backdrop-blur">
                <span className="font-display font-semibold">{s.product.name}</span>
                <span className="text-brand-400">{s.product.bin} L bin</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Feature bento */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="rounded-[2rem] bg-white p-5 ring-1 ring-ink-900/5 sm:p-10">
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="lg:col-span-2 lg:pr-10">
                <SectionHeading
                  title={
                    <>
                      Protect Your Business with Complete <Accent>Document Security</Accent>
                    </>
                  }
                />
              </div>
              <div className="row-span-2 flex flex-col justify-between rounded-3xl bg-ink-900 p-7 text-white">
                <div className="flex items-center justify-between">
                  <ShieldCheck className="size-10 text-brand-400" strokeWidth={1.5} />
                  <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">RA 10173</span>
                </div>
                <div className="mt-10">
                  <h3 className="text-2xl font-semibold">
                    Data Privacy Act <span className="text-brand-400">compliance</span>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    The National Privacy Commission requires safeguards across the information lifecycle, including secure disposal. Our shredders help you meet that obligation.
                  </p>
                  <Link to="/all-about-paper-shredders" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-400 hover:text-brand-300">
                    Learn about security levels <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
                {features.map((f) => (
                  <div key={f.title} className="group rounded-3xl bg-surface p-6 transition hover:bg-brand-500">
                    <f.icon className="size-7 text-brand-700 transition group-hover:text-white" strokeWidth={1.75} />
                    <h3 className="mt-5 text-lg font-semibold group-hover:text-white">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-600 group-hover:text-white/85">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Featured paper shredders"
              title={
                <>
                  Our Best-Selling <Accent>Shredders</Accent>
                </>
              }
            />
            <Button to="/paper-shredders-list" variant="outline">
              See all 18 models
            </Button>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {['gbc-300m', 'tpps-hcc420', 'gbc-m515', 'filux-af-150'].map((slug) => (
              <ProductCard key={slug} p={bySlug(slug)} />
            ))}
          </div>
        </Container>
      </section>

      {/* Why it matters */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <img src={officeImg} alt="Employee feeding confidential documents into an office paper shredder" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
              <div className="absolute -bottom-6 right-4 max-w-xs rounded-2xl bg-ink-900 p-5 text-white shadow-2xl sm:right-8">
                <FileLock2 className="size-6 text-brand-400" />
                <p className="mt-3 font-display text-lg font-semibold leading-snug">Information is every organization's most valuable asset.</p>
              </div>
            </div>
            <div>
              <SectionHeading
                eyebrow="Why secure destruction matters"
                title={
                  <>
                    Documents You Should <Accent>Always Shred</Accent>
                  </>
                }
                intro="Improper disposal exposes organizations to identity theft, financial fraud, corporate espionage, and reputational damage."
              />
              <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {documentsToShred.slice(0, 10).map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm text-ink-700">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-600" strokeWidth={3} />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust band */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="grid-lines grid items-center gap-10 rounded-[2rem] bg-ink-900 p-8 sm:p-12 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              <span className="text-brand-400 underline decoration-2 underline-offset-8">Trusted</span>
              <br />
              across industries
            </h2>
            <div>
              <dl className="grid grid-cols-3 gap-4 border-b border-white/10 pb-8">
                {[
                  ['1985', 'Established'],
                  ['29+', 'Years of service'],
                  ['18', 'Shredder models'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-3xl font-bold text-white sm:text-5xl">{v}</dd>
                    <dd className="mt-1 text-xs text-white/55 sm:text-sm">{l}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 flex flex-wrap gap-2">
                {industries.map((i) => (
                  <li key={i} className="rounded-full px-4 py-2 text-sm font-medium text-white ring-1 ring-white/15">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Security levels */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <SectionHeading center eyebrow="Choose your security level" title={<>Strip-Cut vs Cross-Cut vs <Accent>Micro-Cut</Accent></>} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {cutTypes.map((c) => (
              <div key={c.name} className={`rounded-3xl p-7 ring-1 ${c.score === 3 ? 'bg-brand-500 text-white ring-brand-500' : 'bg-white ring-ink-900/5'}`}>
                <div className="flex h-16 items-end gap-1" aria-hidden>
                  {Array.from({ length: c.score === 1 ? 6 : c.score === 2 ? 12 : 22 }).map((_, i) => (
                    <span key={i} className={`flex-1 rounded-sm ${c.score === 3 ? 'bg-white' : 'bg-ink-900'}`} style={{ height: c.score === 1 ? '100%' : c.score === 2 ? `${40 + ((i * 37) % 60)}%` : `${15 + ((i * 53) % 35)}%` }} />
                  ))}
                </div>
                <h3 className="mt-6 text-2xl font-semibold">{c.name}</h3>
                <p className={`mt-1 text-sm font-semibold ${c.score === 3 ? 'text-white' : 'text-brand-700'}`}>{c.level}</p>
                <p className={`mt-3 text-sm leading-relaxed ${c.score === 3 ? 'text-white/85' : 'text-ink-600'}`}>{c.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section>
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={<>Questions about <Accent>shredders?</Accent></>} intro="Quick answers to what our customers ask most." />
            <div className="mt-8">
              <Button to="/frequently-asked-questions-paper-shredder" variant="outline">
                View all FAQs
              </Button>
            </div>
          </div>
          <FaqList faqs={homeFaqs} />
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
