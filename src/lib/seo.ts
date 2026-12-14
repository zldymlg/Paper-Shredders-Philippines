import { useEffect } from 'react'

export const SITE = {
  name: 'Paper Shredders Philippines',
  url: 'https://papershredders.com.ph',
  phone: '+63-2-370-5065',
  mobile: '+63-916-450-3614',
  salesEmail: 'sales@papershredders.com.ph',
  infoEmail: 'info@papershredders.com.ph',
  address: {
    streetAddress: '201 Concha Cruz Street',
    addressLocality: 'Parañaque City',
    postalCode: '1701',
    addressCountry: 'PH',
  },
}

type SeoOptions = {
  title: string
  description: string
  path: string
  jsonLd?: object | object[]
  noindex?: boolean
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

/** JSON-LD must not be able to break out of its script tag. */
function safeJson(value: unknown) {
  return JSON.stringify(value)
    .replace(/&/g, '\\u0026')
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

/** Sets title, description, canonical, Open Graph tags and JSON-LD for the current page. */
export function useSeo({ title, description, path, jsonLd, noindex = false }: SeoOptions) {
  const ldKey = JSON.stringify(jsonLd ?? null)
  useEffect(() => {
    const fullTitle = path === '/' ? title : `${title} | ${SITE.name}`
    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', `${SITE.url}${path}`)
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('property', 'og:locale', 'en_PH')
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)

    const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (noindex) {
      existing?.remove()
    } else {
      const canonical = existing ?? document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = `${SITE.url}${path === '/' ? '/' : path}`
      if (!existing) document.head.appendChild(canonical)
    }

    document.head.querySelectorAll('script[data-seo]').forEach((n) => n.remove())
    if (noindex) return
    const extra = JSON.parse(ldKey) as object | object[] | null
    const blocks = [organizationLd(), ...(extra ? (Array.isArray(extra) ? extra : [extra]) : [])]
    for (const block of blocks) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seo = 'true'
      s.textContent = safeJson(block)
      document.head.appendChild(s)
    }
  }, [title, description, path, ldKey, noindex])
}

function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.salesEmail,
    foundingDate: '1985',
    areaServed: 'PH',
    address: { '@type': 'PostalAddress', ...SITE.address },
  }
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  }
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}
