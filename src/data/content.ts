export type Faq = { q: string; a: string }

export const FOUNDED_YEAR = 1985

/** Years since the company was established. Replaces the stale "29 years" copy. */
export function yearsOfService(now = new Date()) {
  return now.getFullYear() - FOUNDED_YEAR
}

export const shredderFaqs: Faq[] = [
  { q: 'What is a paper shredder?', a: 'A paper shredder is a machine that cuts paper documents into small pieces to securely dispose of sensitive or confidential information.' },
  { q: 'Why should I use a paper shredder?', a: 'Using a paper shredder helps protect your personal and business information from identity theft, fraud, and unauthorized access.' },
  { q: 'What is the difference between strip-cut, cross-cut, and micro-cut shredders?', a: 'Strip-cut cuts paper into long strips and offers basic security. Cross-cut cuts paper into small confetti-like pieces for higher security. Micro-cut produces tiny particles and offers the highest level of security.' },
  { q: 'Can paper shredders shred staples and paper clips?', a: "Many modern shredders can handle standard staples and small paper clips. Always check the manufacturer's specifications before shredding." },
  { q: 'Can I shred credit cards?', a: 'Many shredders are designed to shred credit cards. Some models can also shred CDs, DVDs, and IDs.' },
  { q: 'How often should I oil my paper shredder?', a: 'For cross-cut and micro-cut shredders, oiling every time you empty the bin or after every 30 minutes of use helps keep the blades working efficiently.' },
  { q: 'What should I do if my paper shredder jams?', a: 'Turn off and unplug the shredder, remove excess paper, use the reverse function if available, and avoid forcing more paper into the machine.' },
  { q: 'How many sheets can a paper shredder shred at once?', a: 'This depends on the model. Home shredders typically handle 5–10 sheets, while office shredders can shred 10–20 or more sheets in one pass.' },
  { q: 'Can paper shredders overheat?', a: 'Yes. Most shredders have a duty cycle and require a cooling period after extended use to prevent overheating.' },
  { q: 'How long does a paper shredder last?', a: 'With proper maintenance and regular oiling, a quality paper shredder can last for many years.' },
  { q: 'What documents should always be shredded?', a: 'Bank statements, credit card offers, medical records, tax documents (when no longer needed), pay stubs, utility bills with personal information, and expired IDs if your shredder supports them.' },
  { q: 'Can shredded paper be recycled?', a: 'Yes. Most shredded paper is recyclable, although some recycling facilities require it to be bagged separately. Check your local recycling guidelines.' },
  { q: 'What size paper shredder do I need?', a: 'Home use: a compact personal shredder. Home office: a medium-duty cross-cut shredder. Business: a heavy-duty shredder with higher sheet capacity and longer run times.' },
  { q: 'Why is my paper shredder making unusual noises?', a: 'Unusual noises may indicate a paper jam, dull blades, lack of lubrication, or foreign objects inside the cutting mechanism.' },
  { q: 'Is a paper shredder worth buying?', a: 'Yes. A paper shredder is a worthwhile investment if you regularly dispose of documents containing personal, financial, or confidential information.' },
  { q: 'Can I shred glossy paper, envelopes, or junk mail?', a: "Most shredders can handle these materials, including envelopes with plastic windows, but always follow the manufacturer's recommendations." },
  { q: 'What security level should I choose?', a: 'P-1 to P-2 for general, non-confidential documents. P-3 to P-4 for personal and business information. P-5 to P-7 for highly confidential or regulated documents.' },
  { q: 'How do I maintain my paper shredder?', a: 'Oil the blades regularly, empty the waste bin before it becomes full, stay within the recommended sheet capacity, remove jams promptly, and keep dust and debris away from the cutting mechanism.' },
  { q: 'Can paper shredders shred cardboard?', a: 'Only certain heavy-duty shredders are designed to handle cardboard. Standard paper shredders are generally not suitable for it.' },
  { q: 'What should never go into a paper shredder?', a: 'Avoid thick cardboard (unless supported), metal objects larger than paper clips, batteries, plastic items (unless supported), large quantities of adhesive labels, wet paper, and laminated documents unless the manufacturer states they are supported.' },
]

export const orderFaqs: Faq[] = [
  { q: 'How do I get a price quotation?', a: 'Call +63-2-370-5065 or +63-916-450-3614, send a Viber message to +63-916-450-3614, or email sales@papershredders.com.ph. We will email you the product description and prices.' },
  { q: 'What details should I include in my request?', a: 'Please include your name or company name, company address, the item model and description, and the quantity you need.' },
  { q: 'How do I place a purchase order?', a: 'Once you accept the quotation, send your purchase order through Viber or to sales@papershredders.com.ph and request your preferred delivery schedule.' },
  { q: 'How long does delivery take?', a: 'Items are delivered within 3–5 working days. Rush deliveries may be requested for a minimal charge.' },
  { q: 'Do you deliver nationwide?', a: 'Yes. We offer FREE nationwide delivery throughout the Philippines, subject to our delivery terms and conditions.' },
  { q: 'Can you help me choose the right model?', a: 'Yes. Our product specialists will recommend models and sizes that fit your budget, shredding volume, and type of business.' },
  { q: 'Do you offer after-sales support?', a: 'Yes. We provide installation assistance, user guidance, preventive maintenance, and dependable after-sales technical support.' },
]

export const orderSteps = [
  {
    title: 'Request a quotation',
    body: 'Browse our paper shredders and ask for the prices of the models you like. Call +63-2-370-5065, Viber +63-916-450-3614, or email us. Include your name or company, address, model, and quantity.',
  },
  {
    title: 'Send your purchase order',
    body: 'Once the quotation is accepted, place your purchase order through Viber or sales@papershredders.com.ph and request your delivery schedule.',
  },
  {
    title: 'Receive your shredder',
    body: 'Your items are delivered within 3–5 working days with a demo on delivery. Rush deliveries may be requested for a minimal charge.',
  },
]

export const documentsToShred = [
  'Customer and client records',
  'Employee files and payroll',
  'Financial statements',
  'Contracts and legal documents',
  'Medical and healthcare records',
  'Government and regulatory documents',
  'Confidential proposals and reports',
  'Bank statements',
  'Tax records and accounting files',
  'Credit card statements',
  'Expired credit and debit cards',
  'Receipts with payment information',
  'Photocopies of government-issued IDs',
  'Internal correspondence',
]

export const benefits = [
  { title: 'Protects confidential information', body: 'Permanently destroys customer records, employee files, contracts, and financial documents before they reach the wrong hands.' },
  { title: 'Reduces identity theft and fraud', body: 'Discarded documents often hold personal and financial details. Shredding protects your staff, customers, and partners.' },
  { title: 'Supports Data Privacy Act compliance', body: 'Secure disposal supports compliance with the Philippine Data Privacy Act of 2012 (RA 10173).' },
  { title: 'Protects your reputation', body: 'A single breach can damage client trust. Secure destruction shows you take confidentiality seriously.' },
  { title: 'Prevents corporate espionage', body: 'Keep pricing strategies, business plans, drawings, and supplier agreements away from competitors.' },
  { title: 'Saves office space', body: 'Regularly destroying outdated files frees filing space and reduces clutter.' },
  { title: 'Supports sustainability', body: 'Shredded paper can be recycled into new paper products, reducing landfill waste.' },
  { title: 'Destroys more than paper', body: 'Many of our machines also shred credit cards, CDs, DVDs, staples, and paper clips.' },
]

export const whyChoose = [
  `Over ${yearsOfService()} years of industry experience`,
  'FREE nationwide delivery',
  'Office, commercial, heavy-duty and industrial models',
  'Cross-cut and micro-cut security',
  'Expert consultation and recommendations',
  'Installation assistance and user training',
  'Preventive maintenance and after-sales support',
  'Competitive pricing on genuine brands',
]

export const industries = ['Banks', 'Law firms', 'Hospitals', 'Government', 'Schools', 'Manufacturing', 'IT firms', 'Retail', 'Restaurants']

export const cutTypes = [
  { name: 'Strip-cut', level: 'Basic', note: 'Long strips. Suitable for junk mail only.', score: 1 },
  { name: 'Cross-cut', level: 'P-3 / P-4', note: 'Confetti-like pieces. Recommended for most offices.', score: 2 },
  { name: 'Micro-cut', level: 'P-4 / P-5', note: 'Tiny particles for tax, bank, medical and legal records.', score: 3 },
]

export const guideFactors = [
  { title: 'Sheet capacity', rows: [['5–8 sheets', 'Occasional home use'], ['8–12 sheets', 'Most home offices'], ['12–16+ sheets', 'Regular large batches']] },
  { title: 'Run time', rows: [['3–5 minutes', 'Light duty'], ['10–20 minutes', 'Medium duty'], ['30+ minutes', 'Heavy duty, frequent use']] },
  { title: 'Bin capacity', rows: [['7–10 liters', 'Personal use'], ['12–20 liters', 'Home offices'], ['20–60 liters', 'Shared offices']] },
]

export const comparison = [
  ['Best for', 'Home use, students, freelancers, small home offices', 'Small businesses, shared offices, high-volume organizations'],
  ['Sheet capacity', '5–12 sheets per pass', '15–30+ sheets per pass'],
  ['Run time', '3–15 minutes', '30 minutes to continuous'],
  ['Bin capacity', '7–15 liters', '20–50+ liters'],
  ['Security level', 'Strip-cut, cross-cut, or micro-cut', 'Primarily cross-cut or micro-cut'],
  ['Can shred', 'Paper, staples, clips, some credit cards', 'Large stacks, staples, clips, cards, CDs/DVDs'],
  ['Noise level', 'Generally quieter', 'Slightly louder due to larger motors'],
  ['Price', 'More affordable', 'Higher initial investment'],
]

export const buyingMistakes = [
  { title: 'Choosing the wrong security level', body: 'Strip-cut is cheaper but not enough for confidential records. Choose cross-cut or micro-cut.' },
  { title: 'Ignoring sheet capacity', body: 'Match the per-pass capacity to the stacks you shred every day.' },
  { title: 'Overlooking run time', body: 'Frequent shredding needs a longer continuous run time to avoid cooldown interruptions.' },
  { title: 'Buying on price alone', body: 'A slightly higher investment often means better durability and a longer lifespan.' },
  { title: 'Forgetting about bin size', body: 'A small bin fills quickly. A larger bin saves time every day.' },
  { title: 'Not checking what it can handle', body: 'Not every shredder can process staples, clips, credit cards, or CDs.' },
  { title: 'Ignoring anti-jam features', body: 'Auto-reverse, jam prevention, and overload protection extend machine life.' },
  { title: 'Underestimating noise', body: 'In shared spaces or home offices, choose a quieter model around 50–60 dB.' },
  { title: 'Overlooking safety features', body: 'Safety locks, auto-stop sensors, and overheat protection matter around children and pets.' },
  { title: 'Not considering future needs', body: 'If your workload will grow, invest in capacity now to avoid an early upgrade.' },
]

export const budgetTiers = [
  { range: '₱1,000–₱3,000', name: 'Entry-level', for: 'Home users and students', points: ['5–8 sheet capacity', 'Strip-cut or basic cross-cut', 'Small waste bin', '3–5 minute run time'] },
  { range: '₱3,000–₱8,000', name: 'Best value', for: 'Home offices and small businesses', points: ['Cross-cut security', '8–12 sheet capacity', 'Anti-jam technology', 'Shreds cards and staples', '15–20 L bin'], featured: true },
  { range: '₱8,000–₱20,000', name: 'Heavy-duty', for: 'Busy offices', points: ['12–18+ sheet capacity', '20–35 L bins', 'Micro-cut security', 'Longer run times'] },
  { range: '₱20,000+', name: 'Commercial grade', for: 'Large offices and organizations', points: ['Extended-duty operation', 'Large-capacity bins', 'Advanced micro-cut security', 'Multi-user motors'] },
]

export const blogCategories: { name: string; posts: string[] }[] = [
  {
    name: 'Document security',
    posts: [
      'What Is a Paper Shredder and Why Every Office Needs One',
      'How Paper Shredders Protect Your Personal Information',
      'Types of Paper Shredders: Strip-Cut vs. Cross-Cut vs. Micro-Cut',
      'How to Choose the Right Paper Shredder for Your Home or Business',
      'Common Mistakes to Avoid When Using a Paper Shredder',
      'Why Secure Document Disposal Is Essential in 2026',
      'How Paper Shredding Helps Prevent Identity Theft',
      'The Importance of Document Destruction for Data Privacy',
      'Paper Shredding Best Practices for Small Businesses',
      'What Documents Should You Always Shred?',
      '10 Benefits of Having a Paper Shredder in Your Office',
      'Why Every Household Should Own a Paper Shredder',
      'Spring Cleaning: Documents You Should Shred Today',
    ],
  },
  {
    name: 'Buying guides',
    posts: [
      'Best Paper Shredders for Home Offices',
      'Features to Look for Before Buying a Paper Shredder',
      'Heavy-Duty vs. Personal Paper Shredders: Which One Is Right for You?',
      'Top Mistakes People Make When Buying a Paper Shredder',
      'How Much Should You Spend on a Paper Shredder?',
    ],
  },
  {
    name: 'Privacy and trends',
    posts: [
      '15 Documents You Should Never Throw in the Trash',
      'The Hidden Dangers of Improper Document Disposal',
      'Is Digital Storage Replacing Paper Shredders?',
      'How AI Is Changing Document Security',
      'Paper Shredder Myths You Should Stop Believing',
      'The Cost of a Data Breach Caused by Improper Document Disposal',
      'Why Hybrid Offices Still Need Paper Shredders',
      'The Future of Document Security',
      'How Paper Shredders Support GDPR and Other Privacy Regulations',
      'The Ultimate Guide to Choosing the Best Paper Shredder',
    ],
  },
]

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shredders', to: '/paper-shredders-list' },
  { label: 'Buyers Guide', to: '/paper-shredders-buying-guide' },
  { label: 'How to Order', to: '/order-paper-shredders' },
  { label: 'About', to: '/about-paper-shredders-ph' },
  { label: 'FAQ', to: '/frequently-asked-questions-paper-shredder' },
]
