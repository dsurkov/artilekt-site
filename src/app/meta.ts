import {
  BASE_PATH,
  LOCALE,
  cases,
  developmentPricing,
  getCase,
  getService,
  hire,
  services,
  site,
  stripBase,
  supportPlans,
  ui,
} from '../content'
import { hireUrls } from '../content/hire'

export type PageMeta = {
  title: string
  description: string
  canonical: string
  ogImage: string
  ogImageAlt: string
  ogImageWidth: number
  ogImageHeight: number
  jsonLd: Record<string, unknown>[]
  alternates: { hreflang: string; href: string }[]
  noindex?: boolean
}

const defaultOg = `${site.domain}/images/og-cover.jpg`
const priceCurrency = LOCALE === 'ru' ? 'RUB' : 'EUR'

const serviceOffers = developmentPricing.map((row) => ({
  '@type': 'Offer',
  priceCurrency,
  price: row.from.replace(/[^\d]/g, ''),
  description: `${row.from}, ${row.term}`,
  itemOffered: { '@type': 'Service', name: row.service },
}))

const businessLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Artilekt',
  url: LOCALE === 'pt' ? `${site.domain}/pt/` : site.domain,
  description: site.description,
  email: site.email,
  telephone: site.phone.label,
  priceRange: supportPlans[0].price,
  areaServed: ui.meta.area,
  founder: { '@type': 'Person', name: site.owner, jobTitle: ui.meta.role },
  knowsAbout: [ui.meta.knowsSites, ui.meta.knowsApps, ui.meta.knowsAutomation, 'WordPress', 'React'],
}

const personLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.owner,
  jobTitle: ui.meta.fullCycle,
  url: `${site.domain}${LOCALE === 'pt' ? '/pt' : ''}/about/`,
  email: site.email,
  sameAs: site.profiles.map((profile) => profile.url),
  knowsAbout: [
    'TypeScript',
    'React',
    'Node.js',
    'PHP',
    'WordPress',
    'WooCommerce',
    'PostgreSQL',
    'Docker',
    'AI integrations',
  ],
}

const catalogLd: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: ui.meta.serviceName,
  url: `${site.domain}${LOCALE === 'pt' ? '/pt' : ''}/pricing/`,
  itemListElement: serviceOffers,
}

function pathSuffix(path: string): string {
  return path === '/' ? '/' : `${path}/`
}

function urlFor(path: string): string {
  return `${site.domain}${BASE_PATH}${pathSuffix(path)}`
}

function enUrlFor(path: string): string {
  return `https://artilekt.pro${pathSuffix(path)}`
}

function ptUrlFor(path: string): string {
  return `https://artilekt.pro/pt${pathSuffix(path)}`
}

function alternatesFor(path: string) {
  // RU and EU are separate public identities: no cross-domain hreflang.
  if (LOCALE === 'ru') return [{ hreflang: 'ru', href: urlFor(path) }]

  return [
    { hreflang: 'en', href: enUrlFor(path) },
    { hreflang: 'pt', href: ptUrlFor(path) },
    { hreflang: 'x-default', href: enUrlFor(path) },
  ]
}

function breadcrumbs(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: urlFor(item.path),
    })),
  }
}

export function metaFor(pathname: string): PageMeta {
  const raw = stripBase(pathname)
  const path = raw !== '/' && raw.endsWith('/') ? raw.slice(0, -1) : raw
  const canonical = urlFor(path)
  const base = {
    canonical,
    ogImage: defaultOg,
    ogImageAlt: site.title,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    jsonLd: [] as Record<string, unknown>[],
    alternates: alternatesFor(path),
  }

  const homeCrumb = { name: ui.notFound.home, path: '/' }

  if (path === '/') {
    return {
      ...base,
      title: site.title,
      description: site.description,
      jsonLd: [businessLd, personLd, catalogLd],
    }
  }

  if (path === '/services') {
    return {
      ...base,
      title: ui.meta.services.title,
      description: ui.meta.services.description,
      jsonLd: [businessLd, breadcrumbs([homeCrumb, { name: ui.nav.services, path: '/services' }]), catalogLd],
    }
  }

  if (path.startsWith('/services/')) {
    const service = getService(path.replace('/services/', ''))
    if (service) {
      return {
        ...base,
        title: service.metaTitle,
        description: service.metaDescription,
        jsonLd: [
          businessLd,
          breadcrumbs([
            homeCrumb,
            { name: ui.nav.services, path: '/services' },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name,
            description: service.metaDescription,
            serviceType: service.name,
            provider: { '@type': 'ProfessionalService', name: 'Artilekt', url: site.domain },
            areaServed: ui.meta.area,
            offers: {
              '@type': 'Offer',
              priceCurrency,
              price: service.from.replace(/[^\d]/g, ''),
              availability: 'https://schema.org/InStock',
            },
          },
        ],
      }
    }
  }

  if (path === '/cases') {
    return {
      ...base,
      title: ui.meta.cases.title,
      description: ui.meta.cases.description.replace('{count}', String(cases.length)),
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.nav.cases, path: '/cases' }])],
    }
  }

  if (path.startsWith('/cases/')) {
    const study = getCase(path.replace('/cases/', ''))
    if (study) {
      return {
        ...base,
        title: study.metaTitle,
        description: study.metaDescription,
        ogImage: study.ogImage ? `${site.domain}${study.ogImage}` : `${site.domain}/images/og/case-${study.slug}-og.jpg`,
        ogImageAlt: study.title,
        ogImageWidth: 1200,
        ogImageHeight: 800,
        jsonLd: [
          breadcrumbs([homeCrumb, { name: ui.nav.cases, path: '/cases' }, { name: study.title, path: `/cases/${study.slug}` }]),
          {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: study.title,
            description: study.metaDescription,
            about: study.sector,
            creator: { '@type': 'Person', name: site.owner },
          },
        ],
      }
    }
  }

  if (path === '/about') {
    return {
      ...base,
      title: ui.meta.about.title,
      description: ui.meta.about.description,
      jsonLd: [personLd, breadcrumbs([homeCrumb, { name: ui.nav.about, path: '/about' }])],
    }
  }

  if (path === '/hire' && hire) {
    const hireLd = {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url: canonical,
      name: hire.meta.title,
      mainEntity: {
        ...personLd,
        url: canonical,
        email: hireUrls.email,
        sameAs: [hireUrls.github, hireUrls.linkedin],
      },
    }

    return {
      ...base,
      title: hire.meta.title,
      description: hire.meta.description,
      jsonLd: [hireLd, breadcrumbs([homeCrumb, { name: hire.navLabel, path: '/hire' }])],
    }
  }

  if (path === '/pricing') {
    return {
      ...base,
      title: ui.meta.pricing.title,
      description: ui.meta.pricing.description,
      jsonLd: [catalogLd, breadcrumbs([homeCrumb, { name: ui.nav.pricing, path: '/pricing' }])],
    }
  }

  if (path === '/contacts') {
    return {
      ...base,
      title: ui.meta.contacts.title,
      description: ui.meta.contacts.description,
      jsonLd: [businessLd, breadcrumbs([homeCrumb, { name: ui.nav.contacts, path: '/contacts' }])],
    }
  }

  if (path === '/privacy') {
    return {
      ...base,
      title: ui.meta.privacy.title,
      description: ui.meta.privacy.description,
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.footer.privacy, path: '/privacy' }])],
    }
  }

  if (path === '/sitemap') {
    return {
      ...base,
      title: ui.meta.sitemap.title,
      description: ui.meta.sitemap.description,
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.sitemapPage.h1, path: '/sitemap' }])],
    }
  }

  if (path === '/design') {
    return {
      ...base,
      title: ui.meta.design.title,
      description: ui.meta.design.description,
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.meta.design.title, path: '/design' }])],
    }
  }

  if (path === '/docs') {
    return {
      ...base,
      title: ui.meta.docs.title,
      description: ui.meta.docs.description,
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.docs.h1, path: '/docs' }])],
    }
  }

  if (path === '/report') {
    return {
      ...base,
      title: ui.meta.report.title,
      description: ui.meta.report.description,
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.report.h1, path: '/report' }])],
    }
  }

  if (path === '/cookies') {
    return {
      ...base,
      title: ui.meta.cookies.title,
      description: ui.meta.cookies.description,
      jsonLd: [breadcrumbs([homeCrumb, { name: ui.cookiesPage.h1, path: '/cookies' }])],
    }
  }

  return {
    ...base,
    title: ui.meta.notFound.title,
    description: ui.meta.notFound.description,
    jsonLd: [],
    noindex: true,
  }
}

export function routePaths(): string[] {
  const paths = [
    '/',
    '/services',
    ...services.map((item) => `/services/${item.slug}`),
    '/cases',
    ...cases.map((item) => `/cases/${item.slug}`),
    '/about',
    ...(hire ? ['/hire'] : []),
    '/pricing',
    '/contacts',
    '/docs',
    '/report',
    '/privacy',
    '/cookies',
    '/sitemap',
    '/design',
  ]
  return paths.map((path) => (BASE_PATH ? `${BASE_PATH}${path === '/' ? '' : path}` : path))
}
