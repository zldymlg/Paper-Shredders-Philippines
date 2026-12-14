import { Award, Handshake, HeartHandshake, Lightbulb } from 'lucide-react'
import officeImg from '../assets/photos/office-shredding.webp'
import { Accent, Container, CtaBand, PageHero, SectionHeading } from '../components/ui'
import { industries, whyChoose, yearsOfService } from '../data/content'
import { breadcrumbLd, useSeo } from '../lib/seo'
import { Check } from 'lucide-react'

const path = '/about-paper-shredders-ph'

const values = [
  { icon: Award, t: 'Quality Machine Seal of Excellence', b: 'Recognition of our dedication to offering only dependable and durable products.' },
  { icon: Lightbulb, t: 'Innovative products', b: 'We continuously source high-quality products at competitive prices for evolving workplaces.' },
  { icon: HeartHandshake, t: 'Customer satisfaction first', b: 'Personalized recommendations and expert guidance to help you choose the right shredder.' },
  { icon: Handshake, t: 'Long-term partnerships', b: 'Dependable after-sales service and technical support so you get maximum value.' },
]

export default function About() {
  useSeo({
    title: 'About Us – No. 1 Paper Shredder Distributor in the Philippines',
    description: 'Established in 1985, Paper Shredders Philippines is a Filipino-owned distributor of quality paper shredders and office machines, trusted by banks, law firms, government and schools.',
    path,
    jsonLd: breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'About Us', path }]),
  })

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'About Us', path }]}
        title={<>The No. 1 distributor of <strong className="font-bold text-brand-400">paper shredders</strong> in the Philippines</>}
        intro="Trusted by small, medium and large corporations across industries for quality, hard-to-find paper shredder solutions."
      />
      <section className="py-16 sm:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our story" title={<>Serving businesses <Accent>since 1985</Accent></>} />
            <div className="mt-6 space-y-4 leading-relaxed text-ink-600">
              <p>Established in 1985, we have grown to become one of Manila's leading suppliers of office equipment, office solutions, and paper shredder products. For {yearsOfService()} years and counting, we have built a reputation for reliable, high-quality office machines backed by exceptional customer service.</p>
              <p>As a proudly Filipino-owned private company, our mission is to be the country's leading provider of fast, affordable, and high-quality office machines and paper shredder solutions.</p>
              <p>More than simply supplying office equipment, we build long-term partnerships by delivering solutions tailored to each client's requirements, backed by dependable after-sales service and technical support.</p>
            </div>
          </div>
          <div className="relative">
            <img src={officeImg} alt="Office team securely shredding documents" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
            <dl className="absolute -bottom-8 left-4 right-4 grid grid-cols-3 gap-2 rounded-2xl bg-ink-900 p-5 text-center text-white sm:left-8 sm:right-8">
              {[['1985', 'Established'], ['29+', 'Years'], ['100%', 'Filipino-owned']].map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="text-xs text-white/55">{l}</dt>
                  <dd className="font-display text-2xl font-bold text-brand-400">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.t} className="rounded-3xl bg-white p-7 ring-1 ring-ink-900/5">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-500 text-white"><v.icon className="size-6" /></span>
                <h3 className="mt-6 text-lg font-semibold">{v.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{v.b}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid-lines grid gap-10 rounded-[2rem] bg-ink-900 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <SectionHeading light eyebrow="Industries we serve" title="Trusted by organizations nationwide" />
              <ul className="mt-8 flex flex-wrap gap-2">
                {industries.map((i) => <li key={i} className="rounded-full px-4 py-2 text-sm text-white ring-1 ring-white/15">{i}</li>)}
              </ul>
            </div>
            <ul className="grid content-center gap-3 sm:grid-cols-2">
              {whyChoose.map((w) => (
                <li key={w} className="flex items-start gap-3 text-sm text-white/80">
                  <span className="grid size-5 shrink-0 place-items-center rounded bg-brand-500 text-white"><Check className="size-3" strokeWidth={3} /></span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
