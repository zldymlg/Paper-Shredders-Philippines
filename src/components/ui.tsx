import { ArrowRight, ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from '../lib/router'
import type { Faq } from '../data/content'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>
}

type ButtonProps = { to: string; children: ReactNode; variant?: 'primary' | 'outline' | 'dark' | 'ghost-light'; className?: string }

/** Pill button with the signature arrow chip from the reference theme. */
export function Button({ to, children, variant = 'primary', className = '' }: ButtonProps) {
  const styles = {
    primary: 'bg-brand-500 text-white ring-1 ring-brand-500 hover:bg-brand-600',
    outline: 'bg-white text-ink-900 ring-2 ring-brand-500 hover:bg-brand-200/40',
    dark: 'bg-ink-900 text-white ring-1 ring-ink-900 hover:bg-ink-800',
    'ghost-light': 'bg-white/5 text-white ring-1 ring-white/20 hover:bg-white/10',
  }[variant]
  const chip = {
    primary: 'bg-white text-brand-600',
    outline: 'bg-brand-500 text-white',
    dark: 'bg-brand-500 text-white',
    'ghost-light': 'bg-brand-500 text-white',
  }[variant]
  const external = /^(?:mailto:|tel:|https?:\/\/|viber:)/i.test(to)
  const blockedScheme = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(to) && !external
  const cls = `group inline-flex items-center gap-3 rounded-xl py-1.5 pl-5 pr-1.5 text-sm font-semibold transition ${styles} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      <span className={`grid size-9 place-items-center rounded-lg transition group-hover:translate-x-0.5 ${chip}`}>
        <ArrowRight className="size-4" />
      </span>
    </>
  )
  if (blockedScheme) return <span className={cls}>{inner}</span>
  return external ? (
    <a href={to} className={cls} rel={to.startsWith('http') ? 'noopener noreferrer' : undefined}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-brand-400' : 'text-brand-700'}`}>
      <span className="h-px w-6 bg-current" />
      {children}
    </p>
  )
}

/** Underlined brand accent used on key heading words. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="relative whitespace-nowrap text-brand-600 [text-decoration:underline] decoration-brand-500 decoration-[3px] underline-offset-[6px]">{children}</span>
}

export function ArrowBadge() {
  return (
    <span aria-hidden className="mx-1 inline-grid h-[0.8em] w-[1.4em] translate-y-[0.05em] place-items-center rounded-full bg-brand-500 align-middle text-white">
      <ArrowUpRight className="size-[0.55em]" strokeWidth={3} />
    </span>
  )
}

export function SectionHeading({ eyebrow, title, intro, center = false, light = false }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; center?: boolean; light?: boolean }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`text-3xl font-semibold leading-[1.1] sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-ink-900'}`}>{title}</h2>
      {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/65' : 'text-ink-600'}`}>{intro}</p>}
    </div>
  )
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" />}
            {i === items.length - 1 ? (
              <span aria-current="page" className="text-brand-400">
                {it.name}
              </span>
            ) : (
              <Link to={it.path} className="hover:text-white">
                {it.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Dark inset hero used by inner pages, matching the home hero's rounded-bottom shape. */
export function PageHero({ crumbs, title, intro, children }: { crumbs: { name: string; path: string }[]; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="px-2 sm:px-4">
      <div className="grid-lines relative overflow-hidden rounded-b-[2rem] bg-ink-900 pb-16 pt-32 sm:rounded-b-[3rem] sm:pb-20 sm:pt-36">
        <div aria-hidden className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-brand-500/15 blur-3xl" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.05] text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg">{intro}</p>}
          {children}
        </Container>
      </div>
    </section>
  )
}

export function FaqList({ faqs, defaultOpen = 0 }: { faqs: Faq[]; defaultOpen?: number }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  return (
    <div className="divide-y divide-ink-900/10 rounded-3xl bg-white px-5 shadow-[0_1px_0_rgba(0,0,0,0.04)] ring-1 ring-ink-900/5 sm:px-8">
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-base font-semibold text-ink-900 sm:text-lg"
              >
                {f.q}
                <span className={`grid size-8 shrink-0 place-items-center rounded-full transition ${isOpen ? 'rotate-180 bg-brand-500 text-white' : 'bg-surface text-ink-700'}`}>
                  <ChevronDown className="size-4" />
                </span>
              </button>
            </h3>
            <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]'}`}>
              <p className="overflow-hidden pr-10 leading-relaxed text-ink-600">{f.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function CtaBand() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid-lines relative overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-12 sm:px-12 sm:py-16">
          <div aria-hidden className="absolute -bottom-40 -right-20 size-[30rem] rounded-full bg-brand-500/25 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Need the right shredder? <span className="text-brand-400">Get a free quotation today.</span>
              </h2>
              <p className="mt-3 text-white/65">Our product specialists recommend the model that fits your volume, security level, and budget. FREE nationwide delivery.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/contact-paper-shredders">Request a quote</Button>
              <Button to="tel:+6323705065" variant="ghost-light">
                Call (02) 370-5065
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
