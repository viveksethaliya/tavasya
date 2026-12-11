export const SITE_URL = 'https://www.tavasyamachines.com'
export const SITE_NAME = 'Tavasya Machine Solutions'
export const SITE_DESCRIPTION =
  'Tavasya Machine Solutions designs and manufactures grain cleaning, grading and sorting machines, including vibro destoners, pre-cleaners, specific gravity separators and elevators, for groundnuts, cereals, pulses, oilseeds and spices.'
export const SITE_META_DESCRIPTION =
  'Grain cleaning, grading and sorting machines from Tavasya: vibro destoners, pre-cleaners and gravity separators for groundnuts, grains and pulses.'

/** Trim to a search-snippet length at a word boundary. */
export function metaDesc(text: string, max = 155) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\-\s]+$/, '') + '…'
}

export const DEFAULT_OG_IMAGE = '/images/heroes/about-hero.webp'

export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`)

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  }
}

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: 'Tavasya Machines',
  url: SITE_URL,
  logo: abs('/logo-navy.png'),
  description: SITE_DESCRIPTION,
  email: 'info@tavasyamachines.com',
  telephone: '+91-75675-85555',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shreenathji Nagar, Junagadh Road',
    addressLocality: 'Keshod',
    addressRegion: 'Gujarat',
    postalCode: '362220',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+91-75675-85555',
    email: 'info@tavasyamachines.com',
    availableLanguage: ['English', 'Hindi', 'Gujarati'],
  },
}

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { '@id': `${SITE_URL}/#organization` },
}
