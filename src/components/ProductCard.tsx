import { ArrowUpRight, Layers, Scissors, Trash2 } from 'lucide-react'
import { particleSize, type ProductItem } from '../data/products'
import { Link } from '../lib/router'

export default function ProductCard({ p }: { p: ProductItem }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-3 ring-1 ring-ink-900/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10 hover:ring-brand-500">
      <div className="flex flex-col overflow-hidden rounded-2xl bg-gradient-to-b from-white to-brand-200/80">
        <div className="flex flex-wrap gap-1.5 px-3 pt-3">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${p.duty === 'Heavy Duty' ? 'bg-ink-900 text-brand-400' : 'bg-white text-ink-700 ring-1 ring-ink-900/10'}`}>{p.duty}</span>
          <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-700 ring-1 ring-ink-900/10">{p.cut}</span>
          {p.autofeed && <span className="rounded-full bg-brand-500 px-2.5 py-1 text-[11px] font-semibold text-white">Auto-feed {p.autofeed}</span>}
        </div>
        <div className="relative flex h-52 items-end justify-center px-6 pb-5 pt-2 sm:h-56">
          <div aria-hidden className="absolute inset-x-[16%] bottom-4 h-4 rounded-[50%] bg-ink-900/15 blur-md" />
          <img
            src={p.image}
            alt={`${p.name} – ${p.cut.toLowerCase()} ${p.duty.toLowerCase()} shredder`}
            loading="lazy"
            className="relative z-10 max-h-full w-auto max-w-full object-contain transition duration-500 group-hover:scale-[1.04]"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">{p.brand}</p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-tight text-ink-900">
          <Link to={p.path} className="after:absolute after:inset-0">
            <span className="sr-only">{p.name}</span>
            <span aria-hidden>{p.model}</span>
          </Link>
        </h3>
        <p className="mt-1 text-sm text-ink-600">Paper shredder</p>
        <ul className="mt-4 grid grid-cols-3 gap-2 text-xs text-ink-600">
          <li className="rounded-xl bg-surface px-2 py-2.5">
            <Layers className="mb-1 size-3.5 text-brand-600" />
            <span className="block font-semibold text-ink-900">{p.autofeed ? p.autofeed : p.sheets}</span>
            {p.autofeed ? 'auto-feed' : 'sheets'}
          </li>
          <li className="rounded-xl bg-surface px-2 py-2.5">
            <Scissors className="mb-1 size-3.5 text-brand-600" />
            <span className="block font-semibold text-ink-900">{particleSize(p.shredSize).replace(/ mm$/, '')}</span>
            mm cut
          </li>
          <li className="rounded-xl bg-surface px-2 py-2.5">
            <Trash2 className="mb-1 size-3.5 text-brand-600" />
            <span className="block font-semibold text-ink-900">{p.bin} L</span>
            bin
          </li>
        </ul>
        <div className="mt-auto flex items-center justify-between border-t border-ink-900/5 pt-4 text-sm">
          <span className="font-medium text-ink-600">{p.security ?? p.duty}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-ink-900">
            View specs
            <span className="grid size-7 place-items-center rounded-full bg-surface transition group-hover:bg-brand-500 group-hover:text-white">
              <ArrowUpRight className="size-3.5" />
            </span>
          </span>
        </div>
      </div>
    </article>
  )
}
