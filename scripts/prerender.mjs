import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = resolve(root, process.env.OUT_DIR ?? 'dist')
const ssrEntry = resolve(root, process.env.SSR_DIR ?? 'dist-ssr/entry-server.js')

const { render, metaFor, routePaths, site, LOCALE, BASE_PATH, cases } = await import(pathToFileURL(ssrEntry).href)
const template = await readFile(resolve(distDir, 'index.html'), 'utf8')
const cssLink = template.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/)
const cssHref = cssLink?.[1] ?? ''
const localCssHref = BASE_PATH && cssHref.startsWith(`${BASE_PATH}/`) ? cssHref.slice(BASE_PATH.length + 1) : cssHref
const cssText = cssLink ? await readFile(resolve(distDir, localCssHref.replace(/^\//, '')), 'utf8') : ''
const cssPricing = cssText.replace(
  /@font-face\{font-family:Unbounded Variable;[^}]*?font-display:swap/g,
  (face) => face.replace('font-display:swap', 'font-display:block'),
)
const templateInline = cssLink ? template.replace(cssLink[0], `<style>${cssText}</style>`) : template
const templatePricing = cssLink ? template.replace(cssLink[0], `<style>${cssPricing}</style>`) : template
const ogLocale = LOCALE === 'pt' ? 'pt_PT' : LOCALE === 'en' ? 'en_GB' : 'ru_RU'
const alternateLocale = LOCALE === 'pt' ? 'en_GB' : 'pt_PT'

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function headTags(meta) {
  const tags = [
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
    `<meta name="author" content="${escapeHtml(site.owner)}">`,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}">`,
    ...meta.alternates.map(
      (alternate) =>
        `<link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}">`,
    ),
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${escapeHtml(site.name)}">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(meta.ogImage)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.ogImageAlt)}">`,
    `<meta property="og:image:width" content="${meta.ogImageWidth}">`,
    `<meta property="og:image:height" content="${meta.ogImageHeight}">`,
    `<meta property="og:locale" content="${ogLocale}">`,
    ...(LOCALE === 'ru' ? [] : [`<meta property="og:locale:alternate" content="${alternateLocale}">`]),
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(meta.ogImageAlt)}">`,
  ]

  if (meta.noindex) tags.push('<meta name="robots" content="noindex,follow">')

  if (meta.jsonLd.length > 0) {
    const payload = meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd
    tags.push(
      `<script type="application/ld+json" id="route-jsonld">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>`,
    )
  }

  return tags.join('\n    ')
}

function pageHtml(url, body, extraHead = '', pageTemplate = templateInline) {
  const meta = metaFor(url)
  const withoutDescription = pageTemplate.replace(/\s*<meta\s+name="description"[^>]*>/s, '')
  const head = [headTags(meta), extraHead].filter(Boolean).join('\n    ')
  return withoutDescription
    .replace(/<html\s+lang="[^"]*"/, `<html lang="${LOCALE}"`)
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(meta.title)}</title>`)
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

const inlineCache = new Map()

async function inlineCaseData(path) {
  const slug = path === '/cases' ? cases[0]?.slug : path.startsWith('/cases/') ? path.slice('/cases/'.length) : ''
  if (!slug) return null
  if (!inlineCache.has(slug)) {
    const study = cases.find((item) => item.slug === slug)
    const base = study?.imageBase ?? `/images/case-${slug}`
    const file = resolve(distDir, `${base.replace(/^\//, '')}-600.avif`)
    inlineCache.set(slug, `data:image/avif;base64,${(await readFile(file)).toString('base64')}`)
  }
  return { slug, value: inlineCache.get(slug) }
}

const paths = routePaths()

for (const path of paths) {
  const inline = await inlineCaseData(path)
  globalThis.__CASE_INLINE__ = inline ? { [inline.slug]: inline.value } : {}
  const body = await render(path)
  const inlineScript = inline
    ? `<script>window.__CASE_INLINE__=${JSON.stringify(globalThis.__CASE_INLINE__).replace(/</g, '\\u003c')}</script>`
    : ''
  const pageTemplate = LOCALE === 'ru' && path === '/pricing' ? templatePricing : templateInline
  const html = pageHtml(path, body, inlineScript, pageTemplate)
  globalThis.__CASE_INLINE__ = {}
  const target = path === '/' ? resolve(distDir, 'index.html') : resolve(distDir, `${path.slice(1)}/index.html`)
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
  console.log(`prerendered ${path}`)
}

const notFoundPath = BASE_PATH ? `${BASE_PATH}/404` : '/404'
const notFoundBody = await render(notFoundPath)
const publicDir = resolve(distDir, BASE_PATH ? 'pt' : '.')
await mkdir(publicDir, { recursive: true })
await writeFile(resolve(distDir, BASE_PATH ? 'pt/404.html' : '404.html'), pageHtml(notFoundPath, notFoundBody))
console.log(`prerendered ${notFoundPath} (404.html)`)

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths
    .filter((path) => !metaFor(path).noindex)
    .map((path) => `  <url><loc>${metaFor(path).canonical}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
await writeFile(resolve(publicDir, 'sitemap.xml'), sitemap)

// RU and the EU domain are separate identities: the EU root advertises both of its sitemaps.
const sitemapUrls =
  LOCALE === 'ru' ? [`${site.domain}${BASE_PATH}/sitemap.xml`] : [`${site.domain}/sitemap.xml`, `${site.domain}/pt/sitemap.xml`]

await writeFile(
  resolve(publicDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\n${sitemapUrls.map((url) => `Sitemap: ${url}`).join('\n')}\n`,
)

await rm(dirname(ssrEntry), { recursive: true, force: true })
console.log('sitemap, robots written')
