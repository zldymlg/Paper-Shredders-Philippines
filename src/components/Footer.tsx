import { Mail, MapPin, Phone } from 'lucide-react'
import { navLinks } from '../data/content'
import { products } from '../data/products'
import { Link } from '../lib/router'
import Logo from './Logo'
import { Container } from './ui'

export default function Footer() {
  return (
    <footer className="px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="rounded-[2rem] bg-ink-900 pt-16 text-white/70">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div>
              <Logo />
              <p className="mt-5 max-w-sm text-sm leading-relaxed">
                The Philippines' trusted supplier of office, heavy-duty and industrial paper shredders since 1985. Protecting confidential information with FREE nationwide delivery.
              </p>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[...navLinks.slice(1), { label: 'All About Shredders', to: '/all-about-paper-shredders' }, { label: 'Blog', to: '/blog' }, { label: 'Contact', to: '/contact-paper-shredders' }, { label: 'Sitemap', to: '/paper-shredder-sitemap' }].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="hover:text-brand-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Popular models</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {products.slice(0, 7).map((p) => (
                  <li key={p.slug}>
                    <Link to={p.path} className="hover:text-brand-400">
                      {p.brand} {p.model}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <address className="not-italic">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-white">Manila office</h2>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  201 Concha Cruz Street, Parañaque City 1701, Philippines
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  <span>
                    <a href="tel:+6323705065" className="hover:text-brand-400">(+63-2) 370-5065</a>
                    <br />
                    <a href="tel:+639164503614" className="hover:text-brand-400">+63-916-450-3614 (Viber)</a>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-400" />
                  <span>
                    <a href="mailto:sales@papershredders.com.ph" className="hover:text-brand-400">sales@papershredders.com.ph</a>
                    <br />
                    <a href="mailto:info@papershredders.com.ph" className="hover:text-brand-400">info@papershredders.com.ph</a>
                  </span>
                </li>
              </ul>
            </address>
          </div>
          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row">
            <p>© {new Date().getFullYear()} Paper Shredders Philippines. All rights reserved.</p>
            <p>Supporting compliance with the Data Privacy Act of 2012 (RA 10173).</p>
          </div>
        </Container>
      </div>
    </footer>
  )
}
