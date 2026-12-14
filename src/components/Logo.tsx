import { Link } from '../lib/router'

export default function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link to="/" aria-label="Paper Shredders Philippines home" className="flex items-center gap-2.5">
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-lg bg-brand-500">
        <span className="absolute inset-x-2 top-2 h-1.5 rounded-sm bg-white" />
        <span className="absolute bottom-2 left-2 flex gap-[3px]">
          {[10, 14, 8, 12, 10].map((h, i) => (
            <span key={i} className="w-[2.5px] rounded-full bg-white" style={{ height: h }} />
          ))}
        </span>
      </span>
      <span className={`font-display leading-none ${light ? 'text-white' : 'text-ink-900'}`}>
        <span className="block text-[15px] font-bold tracking-tight">PAPER SHREDDERS</span>
        <span className={`block text-[10px] font-medium tracking-[0.3em] ${light ? 'text-brand-400' : 'text-brand-700'}`}>PHILIPPINES</span>
      </span>
    </Link>
  )
}
