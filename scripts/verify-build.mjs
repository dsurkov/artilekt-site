#!/usr/bin/env node
// Post-build checks for the three locale builds. Fast, dependency-free, and strict about
// the things a visitor or a crawler would notice: counters, hire route, CV, dead links,
// stale marketing claims and the removed cookie banner storage key.

import { readFile, readdir, stat } from 'node:fs/promises'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []

function check(condition, message) {
  if (condition) {
    console.log(`  ok   ${message}`)
    return
  }

  failures.push(message)
  console.log(`  FAIL ${message}`)
}

async function readIfExists(path) {
  try {
    return await readFile(path, 'utf8')
  } catch {
    return null
  }
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

async function isDirectory(path) {
  try {
    return (await stat(path)).isDirectory()
  } catch {
    return false
  }
}

async function walkHtml(dir, found = []) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return found
  }

  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) await walkHtml(full, found)
    else if (entry.name.endsWith('.html')) found.push(full)
  }

  return found
}

async function walkScripts(dir, found = []) {
  let entries
  try {
    entries = await readdir(dir, { withFileTypes: true })
  } catch {
    return found
  }

  for (const entry of entries) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) await walkScripts(full, found)
    else if (entry.name.endsWith('.js')) found.push(full)
  }

  return found
}

async function resolveHref(href, build) {
  const clean = href.split('#')[0].split('?')[0]
  if (!clean || clean.startsWith('//') || clean.includes('://')) return null
  if (/^(mailto:|tel:|javascript:|data:)/.test(clean)) return null
  if (!clean.startsWith('/')) return null

  const isPt = clean === '/pt' || clean.startsWith('/pt/')
  const base = isPt ? join(root, 'dist-pt/pt') : join(root, build.id === 'ru' ? 'dist' : 'dist-en')
  const relative = isPt ? clean.slice('/pt'.length) : clean
  const target = resolve(base, `.${relative}`)

  if (await isFile(target)) return { ok: true }
  if (await isFile(join(target, 'index.html'))) return { ok: true }
  if (await isDirectory(target)) return { ok: await isFile(join(target, 'index.html')) }
  return { ok: false }
}

const builds = [
  { id: 'ru', dir: 'dist', counter: 'Все 17 кейсов', lead: '17 проектов из практики' },
  { id: 'en', dir: 'dist-en', counter: 'All 17 case studies', lead: '17 projects from practice' },
  { id: 'pt', dir: 'dist-pt/pt', counter: 'Os 17 casos', lead: '17 projetos da prática' },
]

const stale = {
  ru: ['Все тринадцать кейсов', 'Десять проектов из практики', 'Тринадцать кейсов из практики'],
  en: ['All thirteen case studies', 'Ten projects from practice', 'Thirteen projects from practice'],
  pt: ['Os treze casos', 'Dez projetos da prática', 'Treze projetos da prática'],
}

console.log('verify-build: counters and case pages')

const cardCount = {}

for (const build of builds) {
  const buildRoot = join(root, build.dir)
  check(await isDirectory(buildRoot), `${build.id}: build directory ${build.dir} exists`)
  if (!(await isDirectory(buildRoot))) continue

  const caseDirs = (await readdir(join(buildRoot, 'cases'), { withFileTypes: true }).catch(() => []))
    .filter((entry) => entry.isDirectory()).length
  const casesHtml = (await readIfExists(join(buildRoot, 'cases/index.html'))) ?? ''
  const homeHtml = (await readIfExists(join(buildRoot, 'index.html'))) ?? ''
  const cards = (casesHtml.match(/class="case-row"/g) ?? []).length
  cardCount[build.id] = { caseDirs, cards }

  check(cards > 0, `${build.id}: case list renders ${cards} cards`)
  check(cards === caseDirs, `${build.id}: ${cards} cards match ${caseDirs} case pages`)
  check(homeHtml.includes(build.counter), `${build.id}: home counter "${build.counter}"`)
  check(casesHtml.includes(build.lead), `${build.id}: cases lead "${build.lead}"`)

  for (const phrase of stale[build.id]) {
    check(!homeHtml.includes(phrase) && !casesHtml.includes(phrase), `${build.id}: no stale phrase "${phrase}"`)
  }
}

check(
  cardCount.en?.caseDirs === cardCount.pt?.caseDirs && cardCount.en?.caseDirs === cardCount.ru?.caseDirs,
  `case counts agree across locales (${JSON.stringify(cardCount)})`,
)

const enHome = (await readIfExists(join(root, 'dist-en/index.html'))) ?? ''
check(enHome.includes('Prerendered React 19, AVIF/WebP'), 'en: home quality sentence names prerendered React 19')
check(!enHome.includes('Static HTML, AVIF/WebP'), 'en: home quality sentence no longer starts with Static HTML')

console.log('verify-build: hire route, sitemaps, robots')

const enHire = await readIfExists(join(root, 'dist-en/hire/index.html'))
const ptHire = await readIfExists(join(root, 'dist-pt/pt/hire/index.html'))
const enHirePath = await isDirectory(join(root, 'dist-en/hire'))
const ptHirePath = await isDirectory(join(root, 'dist-pt/pt/hire'))
const ruHirePath = await isDirectory(join(root, 'dist/hire'))

check(enHirePath && enHire?.includes('Denis Surkov — Full-Stack Web Engineer'), 'en: /hire/ prerendered with the role headline')
check(ptHirePath && ptHire?.includes('Engenheiro Web Full-Stack'), 'pt: /pt/hire/ prerendered with the role headline')
check(!ruHirePath, 'ru: no /hire/ route (RU is a separate identity)')

for (const [content, label] of [
  [enHire, 'en: hire page'],
  [ptHire, 'pt: hire page'],
]) {
  check(Boolean(content?.includes('Portuguese residence permit') || content?.includes('Autorização de residência portuguesa')), `${label} states Portuguese work authorization`)
  check(Boolean(content?.includes('Download CV (PDF, EN)') || content?.includes('Descarregar CV (PDF, em inglês)')), `${label} links the CV`)
  check(Boolean(content?.includes('github.com/dsurkov') && content?.includes('linkedin.com/in/denjamins')), `${label} links GitHub and LinkedIn`)
  check(Boolean(content?.includes('/cases/dance-fest') && content?.includes('/cases/tiva-beauty')), `${label} links the two case studies`)
}

const enSitemap = (await readIfExists(join(root, 'dist-en/sitemap.xml'))) ?? ''
const ptSitemap = (await readIfExists(join(root, 'dist-pt/pt/sitemap.xml'))) ?? ''
const ruSitemap = (await readIfExists(join(root, 'dist/sitemap.xml'))) ?? ''
check(enSitemap.includes('https://artilekt.pro/hire/'), 'en: sitemap lists /hire/')
check(ptSitemap.includes('https://artilekt.pro/pt/hire/'), 'pt: sitemap lists /pt/hire/')
check(!ruSitemap.includes('/hire/'), 'ru: sitemap has no hire route')

const enRobots = (await readIfExists(join(root, 'dist-en/robots.txt'))) ?? ''
const ruRobots = (await readIfExists(join(root, 'dist/robots.txt'))) ?? ''
check(enRobots.includes('Sitemap: https://artilekt.pro/sitemap.xml'), 'en: robots lists the EN sitemap')
check(enRobots.includes('Sitemap: https://artilekt.pro/pt/sitemap.xml'), 'en: robots lists the PT sitemap')
check(ruRobots.includes('Sitemap: https://artilekt.ru/sitemap.xml'), 'ru: robots keeps the RU sitemap')

console.log('verify-build: CV and removed consent banner')

for (const [file, label] of [
  [join(root, 'dist-en/cv/denis-surkov-full-stack-en.pdf'), 'en'],
  [join(root, 'dist-pt/pt/cv/denis-surkov-full-stack-en.pdf'), 'pt'],
]) {
  let head = ''
  let size = 0
  try {
    const buffer = await readFile(file)
    head = buffer.subarray(0, 5).toString('latin1')
    size = buffer.length
  } catch {
    head = ''
  }

  check(head === '%PDF-' && size > 50_000, `${label}: CV PDF present and valid (${size} bytes)`)
}

const sources = []
for (const build of builds) {
  sources.push(...(await walkHtml(join(root, build.dir))))
  sources.push(...(await walkScripts(join(root, build.dir))))
}

let consentHits = 0
for (const file of sources) {
  const content = (await readIfExists(file)) ?? ''
  if (content.includes('artilekt.consent.v1')) consentHits += 1
}
check(consentHits === 0, `no build artefact contains artilekt.consent.v1 (${sources.length} files scanned)`)

console.log('verify-build: internal links')

const broken = []

for (const build of builds) {
  const htmlFiles = (await walkHtml(join(root, build.dir))).filter((file) => !file.endsWith('404.html'))
  for (const file of htmlFiles) {
    const html = (await readIfExists(file)) ?? ''
    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1])
    for (const href of hrefs) {
      const result = await resolveHref(href.replace(/&amp;/g, '&'), build)
      if (result && !result.ok) broken.push(`${build.id} ${file.slice(root.length + 1)} → ${href}`)
    }
  }
}

check(broken.length === 0, `every internal href resolves (${broken.length} broken)`)
for (const entry of broken.slice(0, 10)) console.log(`       ${entry}`)

if (failures.length > 0) {
  console.error(`\nverify-build: ${failures.length} check(s) failed`)
  process.exit(1)
}

console.log('\nverify-build: all checks passed')
