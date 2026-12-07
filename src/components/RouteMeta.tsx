import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { metaFor } from '../app/meta'
import { LOCALE, site } from '../content'

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}

export default function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = metaFor(pathname)
    document.documentElement.lang = LOCALE
    document.title = meta.title

    upsertMeta('name', 'description', meta.description)
    upsertMeta('name', 'author', site.owner)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', site.name)
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:image', meta.ogImage)
    upsertMeta('property', 'og:image:alt', meta.ogImageAlt)
    upsertMeta('property', 'og:image:width', String(meta.ogImageWidth))
    upsertMeta('property', 'og:image:height', String(meta.ogImageHeight))
    upsertMeta('property', 'og:url', meta.canonical)
    upsertMeta('property', 'og:locale', LOCALE === 'pt' ? 'pt_PT' : LOCALE === 'en' ? 'en_GB' : 'ru_RU')
    if (LOCALE === 'ru') {
      document.head.querySelector('meta[property="og:locale:alternate"]')?.remove()
    } else {
      upsertMeta('property', 'og:locale:alternate', LOCALE === 'en' ? 'pt_PT' : 'en_GB')
    }
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', meta.title)
    upsertMeta('name', 'twitter:description', meta.description)
    upsertMeta('name', 'twitter:image', meta.ogImage)
    upsertMeta('name', 'twitter:image:alt', meta.ogImageAlt)

    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((element) => element.remove())
    meta.alternates.forEach((alternate) => {
      const link = document.createElement('link')
      link.rel = 'alternate'
      link.hreflang = alternate.hreflang
      link.href = alternate.href
      document.head.append(link)
    })

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.append(canonical)
    }
    canonical.href = meta.canonical

    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (meta.noindex) {
      if (!robots) {
        robots = document.createElement('meta')
        robots.name = 'robots'
        document.head.append(robots)
      }
      robots.content = 'noindex,follow'
    } else if (robots) {
      robots.remove()
    }

    const scriptId = 'route-jsonld'
    document.getElementById(scriptId)?.remove()
    if (meta.jsonLd.length > 0) {
      const script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd)
      document.head.append(script)
    }
  }, [pathname])

  return null
}
