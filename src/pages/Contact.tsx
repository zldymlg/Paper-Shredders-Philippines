import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Container, PageHero } from '../components/ui'
import { products } from '../data/products'
import { breadcrumbLd, SITE, useSeo } from '../lib/seo'

const path = '/contact-paper-shredders'

function cleanField(value: FormDataEntryValue | null, max: number) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, max)
}

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  useSeo({
    title: 'Contact Us – Paper Shredder Quotations & Support',
    description: 'Contact Paper Shredders Philippines in Parañaque City for quotations, product recommendations and after-sales support. Call (02) 370-5065, Viber +63-916-450-3614 or email sales@papershredders.com.ph.',
    path,
    jsonLd: breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Contact Us', path }]),
  })

  // Opens the visitor's email app. Nothing is stored on a server.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    if (cleanField(d.get('website'), 200)) return
    const email = cleanField(d.get('email'), 200)
    const quantity = Number.parseInt(cleanField(d.get('quantity'), 4), 10)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !Number.isInteger(quantity) || quantity < 1 || quantity > 999) {
      setError('Please check your email and quantity, then try again.')
      setSent(false)
      return
    }
    const body = [
      `Name: ${cleanField(d.get('name'), 120)}`,
      `Company: ${cleanField(d.get('company'), 160)}`,
      `Email: ${email}`,
      `Phone: ${cleanField(d.get('phone'), 40)}`,
      `Address: ${cleanField(d.get('address'), 200)}`,
      `Model: ${cleanField(d.get('model'), 120)}`,
      `Quantity: ${quantity}`,
      `Message: ${cleanField(d.get('message'), 1000)}`,
    ].join('\n')
    setError('')
    window.location.href = `mailto:${SITE.salesEmail}?subject=${encodeURIComponent('Quotation request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = 'w-full rounded-xl bg-surface px-4 py-3 text-sm outline-none ring-1 ring-transparent transition placeholder:text-ink-600/60 focus:bg-white focus:ring-2 focus:ring-brand-500'

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'Contact Us', path }]}
        title={<>Get in touch with <strong className="font-bold text-brand-400">Paper Shredders PH</strong></>}
        intro="Looking for the right paper shredder, a quotation, or after-sales support? Our team is ready to assist businesses of all sizes throughout the Philippines."
      />
      <section className="py-16 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[
              { icon: MapPin, t: 'Manila office', lines: ['201 Concha Cruz Street', 'Parañaque City 1701, Philippines'] },
              { icon: Phone, t: 'Telephone', lines: ['(+63-2) 370-5065'], href: 'tel:+6323705065' },
              { icon: MessageCircle, t: 'Mobile / Viber', lines: ['+63-916-450-3614'], href: 'tel:+639164503614' },
              { icon: Mail, t: 'Sales, orders & quotations', lines: [SITE.salesEmail], href: `mailto:${SITE.salesEmail}` },
              { icon: Mail, t: 'Customer service & website', lines: [SITE.infoEmail], href: `mailto:${SITE.infoEmail}` },
            ].map((c) => {
              const inner = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-500 text-white"><c.icon className="size-5" /></span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-ink-600">{c.t}</span>
                    {c.lines.map((l) => <span key={l} className="block font-display text-lg font-semibold text-ink-900">{l}</span>)}
                  </span>
                </>
              )
              return c.href ? (
                <a key={c.t} href={c.href} className="flex items-center gap-4 rounded-3xl bg-white p-5 ring-1 ring-ink-900/5 transition hover:ring-brand-500">{inner}</a>
              ) : (
                <address key={c.t} className="flex items-center gap-4 rounded-3xl bg-white p-5 not-italic ring-1 ring-ink-900/5">{inner}</address>
              )
            })}
          </div>

          <form onSubmit={submit} className="relative rounded-[2rem] bg-white p-6 ring-1 ring-ink-900/5 sm:p-10">
            <h2 className="text-2xl font-semibold sm:text-3xl">Request a quotation</h2>
            <p className="mt-2 text-sm text-ink-600">This opens your email app. We do not store the form on a server.</p>
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label>
                Company website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm font-medium">
                Full name
                <input name="name" type="text" required maxLength={120} autoComplete="name" className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Company name
                <input name="company" type="text" maxLength={160} autoComplete="organization" className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Email
                <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Contact number
                <input name="phone" type="tel" required maxLength={40} autoComplete="tel" className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                Company address
                <input name="address" type="text" maxLength={200} autoComplete="street-address" className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Shredder model
                <select name="model" className={field} defaultValue="">
                  <option value="">Not sure – recommend one</option>
                  {products.map((p) => <option key={p.slug}>{p.brand} {p.model}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Quantity
                <input name="quantity" type="number" min={1} max={999} required defaultValue={1} className={field} />
              </label>
              <label className="grid gap-1.5 text-sm font-medium sm:col-span-2">
                Message
                <textarea name="message" rows={4} maxLength={1000} placeholder="Tell us how many sheets you shred per day, how many users, and the documents you handle." className={field} />
              </label>
            </div>
            <button type="submit" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-brand-500 py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition hover:bg-brand-600">
              Send request
              <span className="grid size-9 place-items-center rounded-lg bg-white text-brand-600"><Send className="size-4" /></span>
            </button>
            {error && <p role="alert" className="mt-4 text-sm font-medium text-red-700">{error}</p>}
            {sent && <p role="status" className="mt-4 text-sm font-medium text-brand-700">Your email app should open with your request. If not, email {SITE.salesEmail}.</p>}
          </form>
        </Container>
      </section>
    </>
  )
}
