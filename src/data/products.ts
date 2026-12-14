const images = import.meta.glob<string>('../assets/products/*.webp', { eager: true, import: 'default' })

export type Duty = 'Heavy Duty' | 'Light Duty'

export type Product = {
  slug: string
  brand: string
  model: string
  duty: Duty
  cut: 'Cross Cut' | 'Micro Cut'
  sheets: number
  sheetsNote: string
  shredSize: string
  bin: number
  security?: string
  runTime?: string
  dimensions?: string
  weight?: string
  power: string
  origin?: string
  autofeed?: number
  shreds: string[]
  highlights: string[]
  extra?: { label: string; value: string }[]
}

type Raw = Omit<Product, 'slug'> & { id: string }

const raw: Raw[] = [
  {
    id: 'gbc-x415', brand: 'GBC', model: 'X415', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 17,
    sheetsNote: 'Up to 17 sheets of bond paper', shredSize: '4 x 40 mm', bin: 23, runTime: 'Up to 120 minutes',
    dimensions: '440 x 515 x 330 mm', weight: '12.5 kg', power: '220V', origin: 'Made in China',
    shreds: ['Paper'], highlights: ['2-hour continuous run time', 'Compact heavy-duty body', 'Ideal for busy departments'],
  },
  {
    id: 'gbc-m515', brand: 'GBC', model: 'M515', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 17,
    sheetsNote: 'Up to 17 sheets of bond paper', shredSize: '2 x 15 mm (micro-cut)', bin: 30, runTime: 'Up to 240 minutes',
    dimensions: '450 x 605 x 375 mm', weight: '22 kg', power: '220V', origin: 'Made in China',
    shreds: ['Paper'], highlights: ['4-hour continuous run time', 'Micro-cut security', '30 L pull-out bin'],
  },
  {
    id: 'gbc-300m', brand: 'GBC', model: '300M', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 300, autofeed: 300,
    sheetsNote: 'Up to 300 sheets of bond paper (auto-feed)', shredSize: '2 x 15 mm (micro-cut)', bin: 60, security: 'P-5',
    dimensions: '775 x 465 x 410 mm', weight: '30 kg', power: '220V', origin: 'Made in China',
    shreds: ['Paper', 'Credit cards', 'Paper clips', 'Staples'],
    highlights: ['300-sheet auto-feed', 'Ultra quiet operation', '4-digit PIN code lock', 'Anti-jam technology'],
  },
  {
    id: 'tpps-hcc420', brand: 'TPPS', model: 'HCC420', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 20,
    sheetsNote: 'Up to 20 sheets of 70gsm bond paper', shredSize: '4 x 40 mm', bin: 60, runTime: 'Up to 24 hours',
    dimensions: '460 x 350 x 775 mm', weight: '35 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper'], highlights: ['24-hour continuous operation', 'LCD touch control panel', '65 dB noise level'],
    extra: [{ label: 'Noise level', value: '65 dB' }],
  },
  {
    id: 'tpps-mdc425-45l', brand: 'TPPS', model: 'MDC425-45L', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 25,
    sheetsNote: 'Up to 25 sheets of 70gsm bond paper', shredSize: '4 x 40 mm', bin: 45, security: 'P-4', runTime: 'Up to 60 minutes non-stop',
    dimensions: '430 x 330 x 710 mm', weight: '32 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper'], highlights: ['Quiet 50 dB motor', 'LCD touch control panel', '240 mm entry width'],
    extra: [
      { label: 'Noise level', value: '50 dB' },
      { label: 'Entry width', value: '240 mm' },
      { label: 'Warranty', value: '12 months service, 6 months parts' },
    ],
  },
  {
    id: 'tpps-mdc425-60l', brand: 'TPPS', model: 'MDC425-60L', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 25,
    sheetsNote: 'Up to 25 sheets of 70gsm bond paper', shredSize: '4 x 40 mm', bin: 60, security: 'P-4', runTime: 'Up to 60 minutes non-stop',
    dimensions: '430 x 330 x 860 mm', weight: '32 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper'], highlights: ['Large 60 L waste bin', 'Quiet 50 dB motor', 'LCD touch control panel'],
    extra: [
      { label: 'Noise level', value: '50 dB' },
      { label: 'Entry width', value: '240 mm' },
      { label: 'Warranty', value: '12 months service, 6 months parts' },
    ],
  },
  {
    id: 'omi-tech-dm-220c', brand: 'OMI Tech', model: 'DM-220C', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 16,
    sheetsNote: 'Up to 16 sheets of bond paper', shredSize: '4 x 20 mm', bin: 30, runTime: 'Up to 10 minutes',
    dimensions: '322 x 372 x 600 mm', weight: '12.3 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper', 'CDs/DVDs', 'Credit cards', 'Staples', 'Paper clips'], highlights: ['Shreds CDs and cards', '30 L bin', 'Fine 4 x 20 mm particles'],
  },
  {
    id: 'omi-tech-dm-120c', brand: 'OMI Tech', model: 'DM-120C', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 12,
    sheetsNote: 'Up to 12 sheets of bond paper', shredSize: '4 x 30 mm', bin: 20, runTime: 'Up to 10 minutes',
    dimensions: '368 x 291 x 518 mm', weight: '9.8 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper', 'CDs/DVDs', 'Credit cards', 'Staples', 'Paper clips'], highlights: ['Space-saving footprint', 'Shreds CDs and cards', 'Great for small offices'],
  },
  {
    id: 'omi-tech-dm-220m', brand: 'OMI Tech', model: 'DM-220M', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 10,
    sheetsNote: 'Up to 10 sheets of bond paper', shredSize: '2 x 10 mm', bin: 30, runTime: 'Up to 10 minutes',
    dimensions: '322 x 372 x 600 mm', weight: '13.5 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper', 'CDs/DVDs', 'Credit cards', 'Staples', 'Paper clips'], highlights: ['Micro-cut 2 x 10 mm security', '30 L bin', 'Shreds CDs and cards'],
  },
  {
    id: 'omi-tech-dm-120m', brand: 'OMI Tech', model: 'DM-120M', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 8,
    sheetsNote: 'Up to 8 sheets of bond paper', shredSize: '2 x 10 mm', bin: 20, runTime: 'Up to 10 minutes',
    dimensions: '368 x 291 x 518 mm', weight: '11.3 kg', power: '220V', origin: 'Japan technology, made in China',
    shreds: ['Paper', 'CDs/DVDs', 'Credit cards', 'Staples', 'Paper clips'], highlights: ['Micro-cut security', 'Compact design', 'Shreds CDs and cards'],
  },
  {
    id: 'comix-s6610', brand: 'Comix', model: 'S6610', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 10,
    sheetsNote: 'Up to 10 sheets of bond paper', shredSize: '2 x 6 mm', bin: 35, runTime: 'Up to 45–60 minutes',
    dimensions: '417 x 315 x 643 mm', weight: '10.3 kg', power: '220V', origin: 'Made in China',
    shreds: ['Paper'], highlights: ['Ultra-fine 2 x 6 mm particles', 'Up to 60 minutes run time', '35 L bin'],
  },
  {
    id: 'comix-s3508d', brand: 'Comix', model: 'S3508D', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 8,
    sheetsNote: 'Up to 8 sheets of bond paper', shredSize: '2 x 12 mm', bin: 22, runTime: 'Up to 30 minutes',
    weight: '15 kg', power: '220V', origin: 'Made in China',
    shreds: ['Paper', 'CDs', 'Credit cards'], highlights: ['30-minute duty cycle', 'Shreds CDs and cards', '22 L bin'],
  },
  {
    id: 'gbc-shredmaster-31sx', brand: 'GBC', model: 'ShredMaster 31SX', duty: 'Heavy Duty', cut: 'Cross Cut', sheets: 10,
    sheetsNote: 'Up to 10 sheets of 70gsm bond paper', shredSize: '4 x 25 mm', bin: 30, security: 'DIN Level 3',
    dimensions: '600 x 372 x 322 mm', power: '220V', origin: 'Made in China',
    shreds: ['Paper', 'CDs', 'Credit cards'], highlights: ['DIN security level 3', '30 L bin on castors', 'Shreds CDs and cards'],
  },
  {
    id: 'filux-af-100', brand: 'Filux', model: 'AF-100', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 10, autofeed: 100,
    sheetsNote: 'Up to 10 sheets manual, 100 sheets auto-feed', shredSize: '4 x 10 mm (micro-cut)', bin: 23, security: 'DIN Level 4',
    power: '220V', origin: 'Made in China',
    shreds: ['Paper', 'CDs', 'Credit cards'], highlights: ['100-sheet auto-feed', 'Load it and walk away', 'DIN security level 4'],
  },
  {
    id: 'filux-af-150', brand: 'Filux', model: 'AF-150', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 10, autofeed: 150,
    sheetsNote: 'Up to 10 sheets manual, 150 sheets auto-feed', shredSize: '4 x 10 mm (micro-cut)', bin: 27, security: 'DIN Level 4',
    power: '220V', origin: 'Made in China',
    shreds: ['Paper', 'CDs', 'Credit cards'], highlights: ['150-sheet auto-feed', 'DIN security level 4', '27 L bin'],
  },
  {
    id: 'filux-af-300', brand: 'Filux', model: 'AF-300', duty: 'Heavy Duty', cut: 'Micro Cut', sheets: 10, autofeed: 300,
    sheetsNote: 'Up to 10 sheets manual, 300 sheets auto-feed', shredSize: '4 x 10 mm (micro-cut)', bin: 53, security: 'DIN Level 4',
    power: '220V', origin: 'Made in China',
    shreds: ['Paper', 'CDs', 'Credit cards'], highlights: ['300-sheet auto-feed', 'Large 53 L bin', 'DIN security level 4'],
  },
  {
    id: 'acura-cd220p', brand: 'Acura', model: 'CD220P', duty: 'Light Duty', cut: 'Cross Cut', sheets: 6,
    sheetsNote: 'Up to 5–6 sheets of 70gsm bond paper', shredSize: '4 x 39 mm (paper); strip-cut for CDs and cards', bin: 14, security: 'P-1',
    power: '220–240 VAC, 50–60 Hz',
    shreds: ['Paper', 'CDs/DVDs', 'Credit cards'], highlights: ['Auto paper sensing', 'Auto / Off / Reverse modes', '220 mm feed opening'],
    extra: [{ label: 'Feed opening', value: '220 mm' }, { label: 'Operating modes', value: 'Auto / Off / Reverse' }],
  },
  {
    id: 'acura-c506', brand: 'Acura', model: 'C506', duty: 'Light Duty', cut: 'Cross Cut', sheets: 6,
    sheetsNote: 'Up to 6 sheets of 70gsm bond paper', shredSize: '4 x 39 mm', bin: 14, security: 'P-1',
    power: '220–240V',
    shreds: ['Paper'], highlights: ['Budget-friendly', 'Compact for home offices', '220 mm feed opening'],
    extra: [{ label: 'Feed opening', value: '220 mm' }],
  },
]

/** Cut size for cards and specs. Never returns "undefined" when the pattern is missing. */
export function particleSize(shredSize: string) {
  const match = shredSize.match(/\d+\s*x\s*\d+/)
  return match ? `${match[0]} mm` : shredSize
}

export const products: (Product & { image: string; name: string; path: string })[] = raw.map(({ id, ...p }) => {
  const image = images[`../assets/products/${id}.webp`]
  if (!image) throw new Error(`Missing product image: ${id}.webp`)
  return {
    ...p,
    slug: id,
    name: `${p.brand} ${p.model} Paper Shredder`,
    path: `/paper-shredders/${id}-paper-shredder`,
    image,
  }
})

export type ProductItem = (typeof products)[number]

export const brands = Array.from(new Set(products.map((p) => p.brand)))

export function productSpecs(p: ProductItem) {
  return [
    { label: 'Capacity', value: p.sheetsNote },
    { label: 'Cut type', value: p.cut },
    { label: 'Shred size', value: p.shredSize },
    p.security && { label: 'Security level', value: p.security },
    { label: 'Waste bin', value: `${p.bin} liters` },
    p.runTime && { label: 'Continuous run time', value: p.runTime },
    p.dimensions && { label: 'Machine size', value: p.dimensions },
    p.weight && { label: 'Weight', value: p.weight },
    { label: 'Power', value: p.power },
    ...(p.extra ?? []),
    p.origin && { label: 'Origin', value: p.origin },
  ].filter(Boolean) as { label: string; value: string }[]
}
