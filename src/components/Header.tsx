import { Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'
import { Link, useRouter } from '../lib/router'
import Logo from './Logo'
import { Button } from './ui'

export default function Header() {
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  const isActive = (to: string) => {
    if (to === '/') return path === '/'
    if (to === '/paper-shredders-list' && path.startsWith('/paper-shredders/')) return true
    return path === to
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition sm:px-6 ${scrolled || open ? 'bg-ink-900/90 shadow-lg shadow-black/20 ring-1 ring-white/10 backdrop-blur-xl' : 'bg-transparent'}`}>
        <Logo />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold uppercase tracking-wide transition ${isActive(l.to) ? 'text-brand-400' : 'text-white/75 hover:text-white'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href="tel:+6323705065" className="hidden items-center gap-2 px-2 text-sm font-medium text-white/80 hover:text-white xl:flex">
            <Phone className="size-4 text-brand-400" /> (02) 370-5065
          </a>
          <div className="hidden sm:block">
            <Button to="/contact-paper-shredders" className="!py-2 !pl-6 !pr-2 !text-[15px] [&>span:last-child]:size-10">
              Get a Quote
            </Button>
          </div>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-xl text-brand-400 ring-1 ring-white/15 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="mx-auto mt-2 max-w-7xl rounded-2xl bg-ink-900/95 p-3 ring-1 ring-white/10 backdrop-blur-xl lg:hidden">
          <ul className="grid gap-1">
            {[...navLinks, { label: 'Contact', to: '/contact-paper-shredders' }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={`block rounded-xl px-5 py-3.5 font-display text-xl ${isActive(l.to) ? 'bg-brand-500 text-white' : 'text-white hover:bg-white/5'}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
