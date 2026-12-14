import { ArrowUpRight, Layers, Scissors, Trash2 } from 'lucide-react'
import { particleSize, type ProductItem } from '../data/products'
import { Link } from '../lib/router'

export default function ProductCard({ p }: { p: ProductItem }) {
  return (
    <article className="group relative flex flex-col rounded-3xl bg-white p-3 ring-1 ring-ink-900/5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/10 hover:ring-brand-500">
      <div className="relative aspect-[4/3.6]">
        <div aria-hidden className="absolute inset-x-[22%] bottom-3 h-4 rounded-[50%] bg-ink-900/15 blur-md" />
        <img src={p.image} alt={`${p.name} – ${p.cut.toLowerCase()} ${p.duty.toLowerCase()} shredder`} loading="lazy" className="absolute inset-0 size-full object-contain px-6 pb-5 pt-10 transition duration-500 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${p.duty === 'Heavy Duty' ? 'bg-ink-900 text-brand-400' : 'bg-white text-ink-700 ring-1 ring-ink-900/10'}`}>{p.duty}</span>
          {p.autofeed && <span className="rounded-full bg-brand-500 px-2.5 py-1 text-[11px] font-semibold text-white">Auto-feed {p.autofeed}</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">{p.brand}</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink-900">
          <Link to={p.path} className="after:absolute after:inset-0">
            {p.brand} {p.model} Paper Shredder
          </Link>
        </h3>
        <ul className="mt-4 grid grid-cols-3 gap-2 text-xs text-ink-600">
          <li className="rounded-xl bg-surface px-2 py-2">
            <Layers className="mb-1 size-3.5 text-brand-600" />
            <span className="block font-semibold text-ink-900">{p.autofeed ? p.autofeed : p.sheets}</span>sheets
          </li>
          <li className="rounded-xl bg-surface px-2 py-2">
            <Scissors className="mb-1 size-3.5 text-brand-600" />
            <span className="block font-semibold text-ink-900">{particleSize(p.shredSize).replace(/ mm$/, '')}</span>mm cut
          </li>
          <li className="rounded-xl bg-surface px-2 py-2">
            <Trash2 className="mb-1 size-3.5 text-brand-600" />
            <span className="block font-semibold text-ink-900">{p.bin} L</span>bin
          </li>
        </ul>
        <div className="mt-4 flex items-center justify-between border-t border-ink-900/5 pt-4 text-sm">
          <span className="font-medium text-ink-600">{p.cut}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-ink-900">
            View specs
            <span className="grid size-7 place-items-center rounded-full bg-surface transition group-hover:bg-brand-500">
              <ArrowUpRight className="size-3.5" />
            </span>
          </span>
        </div>
      </div>
    </article>
  )
}
