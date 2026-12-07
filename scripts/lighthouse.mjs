#!/usr/bin/env node
// Lighthouse baseline for both production sites.
// Usage: node scripts/lighthouse.mjs [--runs=3] [--desktop]
// Raw reports: .lighthouse/latest/ (gitignored). Summary: docs/lighthouse.md.

import { spawn } from 'node:child_process'
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = resolve(ROOT, process.env.LH_OUT || '.lighthouse/latest')
const DOC = resolve(ROOT, process.env.LH_DOC || 'docs/lighthouse.md')
const localLighthouse = resolve(ROOT, 'node_modules/.bin/lighthouse')
const LIGHTHOUSE_BIN =
  process.env.LIGHTHOUSE_BIN || (existsSync(localLighthouse) ? localLighthouse : 'lighthouse')

const args = process.argv.slice(2)
const runsArg = args.find((arg) => arg.startsWith('--runs='))
const RUNS = Math.max(1, Math.min(5, Number(runsArg?.split('=')[1] ?? 3)))
const limitArg = args.find((arg) => arg.startsWith('--limit='))
const LIMIT = limitArg ? Math.max(1, Number(limitArg.split('=')[1])) : Infinity
const includeArg = args.find((arg) => arg.startsWith('--include='))
const INCLUDE = includeArg ? includeArg.split('=').slice(1).join('=') : ''
const DESKTOP = args.includes('--desktop')
const REPORT_ONLY = args.includes('--report-only')
const maxRunsArg = args.find((arg) => arg.startsWith('--max-runs='))
const MAX_RUNS = maxRunsArg ? Math.max(1, Math.min(5, Number(maxRunsArg.split('=')[1]))) : 5

const SITES = [
  { id: 'ru', origin: 'https://artilekt.ru', sitemap: 'dist/sitemap.xml' },
  { id: 'en', origin: 'https://artilekt.pro', sitemap: 'dist-en/sitemap.xml' },
  { id: 'pt', origin: 'https://artilekt.pro', sitemap: 'dist-pt/pt/sitemap.xml' },
]

const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo']
const CATEGORY_LABELS = {
  performance: 'Performance',
  accessibility: 'Accessibility',
  'best-practices': 'Best Practices',
  seo: 'SEO',
}
const METRICS = {
  fcp: 'first-contentful-paint',
  lcp: 'largest-contentful-paint',
  tbt: 'total-blocking-time',
  cls: 'cumulative-layout-shift',
  si: 'speed-index',
  tti: 'interactive',
  ttfb: 'server-response-time',
}

function median(values) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b)
  if (sorted.length === 0) return null
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2
}

function score(report, category) {
  return report.categories?.[category]?.score ?? null
}

function metric(report, id) {
  return report.audits?.[id]?.numericValue ?? null
}

function fmtScore(value) {
  return value === null ? '—' : String(Math.round(value * 100))
}

function fmtDuration(ms) {
  if (ms === null) return '—'
  if (ms < 1000) return `${Math.round(ms)} мс`
  return `${(ms / 1000).toFixed(1)} с`
}

function fmtCls(value) {
  return value === null ? '—' : value.toFixed(3)
}

function trim(value, max = 140) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim()
  return text.length > max ? `${text.slice(0, max - 1)}…` : text
}

function slugFor(pathname) {
  const slug = pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-')
  return slug || 'home'
}

async function pathsFromSitemap(relativePath, origin) {
  const xml = await readFile(resolve(ROOT, relativePath), 'utf8')
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname)
  const unique = [...new Set(paths.map((path) => (path.endsWith('/') ? path : `${path}/`)))]
  // The design system page is not in the sitemap; its path follows the locale prefix.
  const prefix = unique[0]?.startsWith('/pt/') ? '/pt' : ''
  if (!unique.includes(`${prefix}/design/`)) unique.push(`${prefix}/design/`)
  if (!INCLUDE) return unique
  return unique.filter((path) => path.includes(INCLUDE))
}

function lighthouseArgs(url, outputBase) {
  const flags = [
    '--output=json',
    '--output=html',
    `--output-path=${outputBase}`,
    `--only-categories=${CATEGORIES.join(',')}`,
    '--chrome-flags=--headless=new --no-sandbox --enable-unsafe-swiftshader',
    '--max-wait-for-load=60000',
    '--disable-full-page-screenshot',
    '--quiet',
  ]
  if (DESKTOP) flags.push('--preset=desktop')
  return [url, ...flags]
}

function runLighthouse(url, outputBase) {
  return new Promise((resolvePromise, reject) => {
    const child = spawn(LIGHTHOUSE_BIN, lighthouseArgs(url, outputBase), {
      cwd: ROOT,
      stdio: ['ignore', 'ignore', 'pipe'],
    })
    let stderr = ''
    child.stderr.on('data', (chunk) => {
      stderr += chunk
    })
    child.on('error', (error) => reject(new Error(`Cannot start ${LIGHTHOUSE_BIN}: ${error.message}`)))
    child.on('close', (code) => {
      if (code === 0) resolvePromise()
      else reject(new Error(`Lighthouse exited with ${code}\n${stderr.slice(-2000)}`))
    })
  })
}

async function runWithRetry(url, outputBase) {
  const jsonPath = `${outputBase}.report.json`
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      await runLighthouse(url, outputBase)
      return JSON.parse(await readFile(jsonPath, 'utf8'))
    } catch (error) {
      if (attempt === 2) throw error
      console.warn(`  retry after: ${trim(error.message, 200)}`)
      await rm(outputBase, { force: true })
      await rm(jsonPath, { force: true })
      await rm(`${outputBase}.report.html`, { force: true })
    }
  }
  throw new Error('unreachable')
}

function collectFailures(report, category) {
  const refs = report.categories?.[category]?.auditRefs ?? []
  const failures = []
  for (const ref of refs) {
    const audit = report.audits?.[ref.id]
    if (!audit || audit.score === null || audit.score >= 1) continue
    if (['notApplicable', 'informative', 'manual', 'error'].includes(audit.scoreDisplayMode)) continue
    const firstItem = audit.details?.items?.[0]
    const example =
      firstItem?.node?.snippet ||
      firstItem?.node?.selector ||
      firstItem?.description ||
      firstItem?.url ||
      firstItem?.source?.url ||
      ''
    failures.push({ category, id: audit.id, title: audit.title, example: trim(example) })
  }
  return failures
}

function pageResult(site, pathname, runs, reportPaths) {
  const scores = {}
  for (const category of CATEGORIES) {
    const values = runs.map((report) => score(report, category))
    scores[category] = {
      median: median(values),
      min: Math.min(...values.filter(Number.isFinite)),
      max: Math.max(...values.filter(Number.isFinite)),
    }
  }
  const metrics = {}
  for (const [key, auditId] of Object.entries(METRICS)) {
    metrics[key] = median(runs.map((report) => metric(report, auditId)))
  }

  // Use the run whose performance score is closest to the median; ties go to lower TBT.
  const medianPerf = scores.performance.median ?? 0
  const chosen = [...runs].sort((a, b) => {
    const da = Math.abs((score(a, 'performance') ?? 0) - medianPerf)
    const db = Math.abs((score(b, 'performance') ?? 0) - medianPerf)
    if (da !== db) return da - db
    return (metric(a, METRICS.tbt) ?? 0) - (metric(b, METRICS.tbt) ?? 0)
  })[0]

  return {
    site: site.id,
    origin: site.origin,
    pathname,
    url: new URL(pathname, site.origin).href,
    scores,
    metrics,
    failures: CATEGORIES.filter((category) => category !== 'performance').flatMap((category) =>
      collectFailures(chosen, category),
    ),
    chosen,
    chosenIndex: runs.indexOf(chosen),
    reportPaths,
  }
}

function aggregateFailures(pages) {
  const map = new Map()
  for (const page of pages) {
    for (const failure of page.failures) {
      const key = `${failure.category}:${failure.id}`
      if (!map.has(key)) {
        map.set(key, { ...failure, pages: [] })
      }
      map.get(key).pages.push(page)
    }
  }
  return [...map.values()].sort((a, b) => b.pages.length - a.pages.length || a.id.localeCompare(b.id))
}

function aggregateShiftCulprits(pages) {
  const map = new Map()
  for (const page of pages) {
    const items = page.chosen.audits?.['layout-shifts']?.details?.items ?? []
    for (const item of items) {
      const selector = item.node?.selector || item.node?.snippet || 'неизвестный элемент'
      const causes = (item.subItems?.items ?? [])
        .map((sub) => {
          const label = sub.cause || 'Сдвиг'
          const asset = sub.extra?.value ? ` (${trim(sub.extra.value.split('/').pop(), 60)})` : ''
          return `${label}${asset}`
        })
        .filter(Boolean)
      const key = `${selector}|${causes.join(',')}`
      if (!map.has(key)) map.set(key, { selector: trim(selector, 120), causes, pages: [], score: 0 })
      const entry = map.get(key)
      entry.pages.push(page)
      entry.score = Math.max(entry.score, item.score ?? 0)
    }
  }
  return [...map.values()].sort((a, b) => b.pages.length - a.pages.length || b.score - a.score)
}

function aggregateCache(pages) {
  const map = new Map()
  for (const page of pages) {
    const items = page.chosen.audits?.['cache-insight']?.details?.items ?? []
    for (const item of items) {
      const key = item.url.replace(/^https?:\/\/[^/]+/, '')
      if (!map.has(key)) map.set(key, { url: key, bytes: 0, pages: 0 })
      const entry = map.get(key)
      entry.bytes = Math.max(entry.bytes, item.totalBytes ?? 0)
      entry.pages += 1
    }
  }
  return [...map.values()].sort((a, b) => b.bytes - a.bytes)
}

function summarizeOpportunity(pages, auditId, valueKey) {
  const map = new Map()
  for (const page of pages) {
    const items = page.chosen.audits?.[auditId]?.details?.items ?? []
    for (const item of items) {
      const rawKey = item.url || item.groupLabel || item.group || auditId
      const key = item.url ? rawKey.replace(/^https?:\/\/[^/]+/, '') : rawKey
      if (!map.has(key)) map.set(key, { key, value: 0, pages: 0 })
      const entry = map.get(key)
      entry.value = Math.max(entry.value, item[valueKey] ?? item.duration ?? 0)
      entry.pages += 1
    }
  }
  return [...map.values()].sort((a, b) => b.value - a.value)
}

function pageTable(pages) {
  const rows = [
    '| Локаль | Страница | Perf | A11y | BP | SEO | LCP | CLS | TBT | Отчёт |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |',
  ]
  for (const page of pages) {
    const perf = page.scores.performance
    const range =
      perf.min === perf.max ? fmtScore(perf.median) : `${fmtScore(perf.median)} (${fmtScore(perf.min)}–${fmtScore(perf.max)})`
    const report = relative(dirname(DOC), page.reportPaths[page.chosenIndex ?? 0])
    rows.push(
      `| ${page.site.toUpperCase()} | [${page.pathname}](${page.url}) | ${range} | ${fmtScore(
        page.scores.accessibility.median,
      )} | ${fmtScore(page.scores['best-practices'].median)} | ${fmtScore(page.scores.seo.median)} | ${fmtDuration(
        page.metrics.lcp,
      )} | ${fmtCls(page.metrics.cls)} | ${fmtDuration(page.metrics.tbt)} | [HTML](${report}) |`,
    )
  }
  return rows.join('\n')
}

function averagesTable(pages) {
  const rows = [
    '| Локаль | Страниц | Perf | A11y | BP | SEO | LCP | CLS | TBT |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  ]
  for (const site of SITES) {
    const slice = pages.filter((page) => page.site === site.id)
    const avg = (key) => median(slice.map((page) => page.scores[key].median))
    const avgMetric = (key) => median(slice.map((page) => page.metrics[key]))
    rows.push(
      `| ${site.id.toUpperCase()} | ${slice.length} | ${fmtScore(avg('performance'))} | ${fmtScore(
        avg('accessibility'),
      )} | ${fmtScore(avg('best-practices'))} | ${fmtScore(avg('seo'))} | ${fmtDuration(
        avgMetric('lcp'),
      )} | ${fmtCls(avgMetric('cls'))} | ${fmtDuration(avgMetric('tbt'))} |`,
    )
  }
  const all = pages
  const avgAll = (key) => median(all.map((page) => page.scores[key].median))
  const avgMetricAll = (key) => median(all.map((page) => page.metrics[key]))
  rows.push(
    `| Все | ${all.length} | ${fmtScore(avgAll('performance'))} | ${fmtScore(avgAll('accessibility'))} | ${fmtScore(
      avgAll('best-practices'),
    )} | ${fmtScore(avgAll('seo'))} | ${fmtDuration(avgMetricAll('lcp'))} | ${fmtCls(
      avgMetricAll('cls'),
    )} | ${fmtDuration(avgMetricAll('tbt'))} |`,
  )
  return rows.join('\n')
}

function failuresTable(pages) {
  const failures = aggregateFailures(pages)
  if (failures.length === 0) return 'Провалов в Accessibility, Best Practices и SEO нет.'
  const rows = [
    '| Категория | Аудит | Страниц | Где | Пример |',
    '| --- | --- | ---: | --- | --- |',
  ]
  for (const failure of failures.slice(0, 25)) {
    const where = failure.pages
      .slice(0, 6)
      .map((page) => `${page.site.toUpperCase()} ${page.pathname}`)
      .join('<br>')
    const more = failure.pages.length > 6 ? `<br>и ещё ${failure.pages.length - 6}` : ''
    rows.push(
      `| ${CATEGORY_LABELS[failure.category]} | ${failure.title} (\`${failure.id}\`) | ${failure.pages.length} | ${where}${more} | ${failure.example || '—'} |`,
    )
  }
  if (failures.length > 25) rows.push(`\nЕщё ${failures.length - 25} аудитов опущено.`)
  return rows.join('\n')
}

function shiftsSection(pages) {
  const culprits = aggregateShiftCulprits(pages).slice(0, 8)
  if (culprits.length === 0) return 'CLS-сдвигов не зафиксировано.'
  const rows = ['| Элемент | Причина | Страниц | CLS |', '| --- | --- | ---: | ---: |']
  for (const culprit of culprits) {
    const where = culprit.pages
      .slice(0, 6)
      .map((page) => `${page.site.toUpperCase()} ${page.pathname}`)
      .join('<br>')
    const more = culprit.pages.length > 6 ? `<br>и ещё ${culprit.pages.length - 6}` : ''
    rows.push(
      `| \`${culprit.selector}\` | ${culprit.causes.join(', ') || '—'} | ${culprit.pages.length} (${where}${more}) | ${culprit.score.toFixed(3)} |`,
    )
  }
  return rows.join('\n')
}

function cacheSection(pages) {
  const items = aggregateCache(pages).slice(0, 10)
  if (items.length === 0) return 'Все статические файлы кешируются.'
  const rows = ['| Файл | Размер | Страниц |', '| --- | ---: | ---: |']
  for (const item of items) {
    rows.push(`| ${item.url.replace(/^https?:\/\/[^/]+/, '')} | ${(item.bytes / 1024).toFixed(0)} КБ | ${item.pages} |`)
  }
  return rows.join('\n')
}

function opportunitySection(pages, auditId, valueKey, label, format) {
  const items = summarizeOpportunity(pages, auditId, valueKey).slice(0, 6)
  if (items.length === 0) return `По аудиту «${label}» замечаний нет.`
  const rows = ['| Ресурс / группа | Значение | Страниц |', '| --- | ---: | ---: |']
  for (const item of items) {
    rows.push(`| ${item.key.replace(/^https?:\/\/[^/]+/, '')} | ${format(item.value)} | ${item.pages} |`)
  }
  return rows.join('\n')
}

function lcpDiscoverySection(pages) {
  const checks = {
    priorityHinted: 'нет fetchpriority=high',
    requestDiscoverable: 'не обнаружен в HTML',
    eagerlyLoaded: 'loading=lazy',
  }
  const rows = []
  for (const page of pages) {
    const audit = page.chosen.audits?.['lcp-discovery-insight']
    if (!audit || ['notApplicable', 'manual'].includes(audit.scoreDisplayMode)) continue
    const checklist = audit.details?.items?.[0]?.items ?? {}
    const misses = Object.entries(checklist)
      .filter(([, item]) => item.value === false)
      .map(([key]) => checks[key] || key)
    if (misses.length === 0) continue
    const node = audit.details?.items?.[1]?.node || audit.details?.items?.[1]
    rows.push({ page, misses, selector: node?.selector })
  }
  if (rows.length === 0) return 'LCP-ресурс обнаружен в HTML, не ленивый и с приоритетом.'
  const table = ['| Страница | LCP-элемент | Проблемы |', '| --- | --- | --- |']
  for (const row of rows) {
    table.push(`| ${row.page.site.toUpperCase()} ${row.page.pathname} | \`${row.selector || '—'}\` | ${row.misses.join(', ')} |`)
  }
  return table.join('\n')
}

function imageDeliverySection(pages) {
  const map = new Map()
  for (const page of pages) {
    const items = page.chosen.audits?.['image-delivery-insight']?.details?.items ?? []
    for (const item of items) {
      const url = item.url || item.node?.snippet
      if (!url) continue
      const key = url.replace(/^https?:\/\/[^/]+/, '')
      if (!map.has(key)) map.set(key, { url: key, bytes: 0, pages: [], reasons: new Set() })
      const entry = map.get(key)
      entry.bytes = Math.max(entry.bytes, item.totalBytes ?? 0)
      entry.pages.push(page)
      for (const sub of item.subItems?.items ?? []) {
        if (sub.reason) entry.reasons.add(trim(sub.reason, 160))
      }
    }
  }
  const items = [...map.values()].sort((a, b) => b.bytes - a.bytes).slice(0, 8)
  if (items.length === 0) return 'Изображения отдаются в подходящем размере и формате.'
  const table = ['| Изображение | Размер | Страниц | Причина |', '| --- | ---: | ---: | --- |']
  for (const item of items) {
    table.push(
      `| ${item.url.replace(/^https?:\/\/[^/]+/, '')} | ${(item.bytes / 1024).toFixed(0)} КБ | ${item.pages.length} | ${[...item.reasons][0] || '—'} |`,
    )
  }
  return table.join('\n')
}

function worstTable(pages, metricKey, label, format) {
  const worst = [...pages].sort((a, b) => (b.metrics[metricKey] ?? 0) - (a.metrics[metricKey] ?? 0)).slice(0, 6)
  const rows = ['| Страница | ' + label + ' |', '| --- | ---: |']
  for (const page of worst) rows.push(`| ${page.site.toUpperCase()} ${page.pathname} | ${format(page.metrics[metricKey])} |`)
  return rows.join('\n')
}

async function main() {
  const pages = []
  let startedAt = new Date()

  if (REPORT_ONLY) {
    const saved = JSON.parse(await readFile(resolve(OUT, 'pages.json'), 'utf8'))
    const savedPages = Array.isArray(saved) ? saved : saved.pages
    if (saved.generatedAt) startedAt = new Date(saved.generatedAt)
    for (const entry of savedPages) {
      if (entry.chosen) {
        pages.push(entry)
        continue
      }
      const site = SITES.find((candidate) => candidate.id === entry.site)
      const runs = []
      for (const reportPath of entry.reportPaths) {
        const jsonPath = reportPath.replace(/\.report\.html$/, '.report.json')
        runs.push(JSON.parse(await readFile(jsonPath, 'utf8')))
      }
      pages.push(pageResult(site, entry.pathname, runs, entry.reportPaths))
    }
  } else {
    await rm(OUT, { recursive: true, force: true })
    await mkdir(OUT, { recursive: true })

    for (const site of SITES) {
      const paths = (await pathsFromSitemap(site.sitemap, site.origin)).slice(0, LIMIT)
      if (paths.length === 0) {
        console.log(`${site.id.toUpperCase()}: no paths match${INCLUDE ? ` --include=${INCLUDE}` : ''}, skipping`)
        continue
      }
      console.log(`${site.id.toUpperCase()}: ${paths.length} page(s)`)
      for (const pathname of paths) {
        const slug = slugFor(pathname)
        const reports = []
        const reportPaths = []
        for (let run = 1; run <= RUNS; run += 1) {
          const outputBase = resolve(OUT, `${site.id}-${slug}${RUNS > 1 ? `-run${run}` : ''}`)
          console.log(`[${pages.length + 1}] ${site.id.toUpperCase()} ${pathname} run ${run}/${RUNS}`)
          reports.push(await runWithRetry(new URL(pathname, site.origin).href, outputBase))
          reportPaths.push(`${outputBase}.report.html`)
        }
        let result = pageResult(site, pathname, reports, reportPaths)
        if (!CATEGORIES.every((category) => result.scores[category].median === 1) && reports.length < MAX_RUNS) {
          for (let run = reports.length + 1; run <= MAX_RUNS; run += 1) {
            const outputBase = resolve(OUT, `${site.id}-${slug}-run${run}`)
            console.log(`  retry ${pathname}: run ${run}/${MAX_RUNS}`)
            reports.push(await runWithRetry(new URL(pathname, site.origin).href, outputBase))
            reportPaths.push(`${outputBase}.report.html`)
          }
          result = pageResult(site, pathname, reports, reportPaths)
        }
        pages.push(result)
        const compact = pages.map(({ chosen, ...rest }) => rest)
        await writeFile(
          resolve(OUT, 'pages.json'),
          JSON.stringify({ generatedAt: startedAt.toISOString(), runs: RUNS, desktop: DESKTOP, pages: compact }, null, 2),
        )
      }
    }
  }

  const fetchTimes = pages.map((page) => Date.parse(page.chosen?.fetchTime ?? '')).filter(Number.isFinite)
  if (fetchTimes.length > 0) {
    startedAt = new Date(Math.min(...fetchTimes))
  }
  const slowest = [...pages].sort((a, b) => a.scores.performance.median - b.scores.performance.median).slice(0, 5)
  const lowScores = pages.filter(
    page =>
      page.scores.performance.median < 0.9 ||
      page.scores.accessibility.median < 1 ||
      page.scores['best-practices'].median < 1 ||
      page.scores.seo.median < 1 ||
      page.metrics.cls > 0.1,
  )

  const auditedSites = [...new Set(pages.map((page) => page.site))]
const doc = `# Lighthouse baseline

Сгенерировано \`node scripts/lighthouse.mjs --runs=${RUNS}${MAX_RUNS > RUNS ? ` --max-runs=${MAX_RUNS}` : ''}${INCLUDE ? ` --include=${INCLUDE}` : ''}\`.
Дата: ${startedAt.toISOString().slice(0, 10)}.

- Цель: продакшен, не локальная сборка. ${[...new Set(auditedSites.map((id) => SITES.find((site) => site.id === id)?.origin))].join(' и ')}.
- Устройство: ${DESKTOP ? 'desktop preset' : 'mobile, Moto G Power, 4× CPU, simulated slow 4G (Lighthouse default)'}.
- Категории: Performance, Accessibility, Best Practices, SEO.
- Запусков на страницу: ${RUNS}; если медиана ниже 100 — дополнительные прогоны до ${MAX_RUNS}. В таблице медиана, для Performance в скобках минимум–максимум.
- LCP — Largest Contentful Paint, CLS — Cumulative Layout Shift, TBT — Total Blocking Time (лабораторный прокси INP).
- Страницы: ${pages.length}${INCLUDE ? ` — фильтр \`--include=${INCLUDE}\`` : ' — все из sitemap'}${Number.isFinite(LIMIT) ? `, ограничение \`--limit=${LIMIT}\`` : ''}. \`/design/\` добавлен к sitemap; 404 не входит в baseline.
- Сырые HTML/JSON-отчёты: \`.lighthouse/latest/\` (в git не попадают). Ссылки \`HTML\` в таблице работают локально после запуска аудита.

## Медиана по страницам

${averagesTable(pages)}

## Все страницы

${pageTable(pages)}

## Что требует внимания

Страниц, где есть что улучшить (категория ниже 100 или CLS > 0,1): **${lowScores.length}** из ${pages.length}.
${lowScores.length > 0 ? lowScores.map((page) => `- ${page.site.toUpperCase()} ${page.pathname}: Perf ${fmtScore(page.scores.performance.median)}, A11y ${fmtScore(page.scores.accessibility.median)}, BP ${fmtScore(page.scores['best-practices'].median)}, SEO ${fmtScore(page.scores.seo.median)}, CLS ${fmtCls(page.metrics.cls)}`).join('\n') : ''}

Худшие по Performance: ${slowest.map((page) => `${page.site.toUpperCase()} ${page.pathname} (${fmtScore(page.scores.performance.median)})`).join(', ')}.

### LCP

${worstTable(pages, 'lcp', 'LCP', fmtDuration)}

#### Обнаружение LCP-ресурса

${lcpDiscoverySection(pages)}

#### Доставка изображений

${imageDeliverySection(pages)}

### CLS

${worstTable(pages, 'cls', 'CLS', fmtCls)}

#### Виновники сдвигов

${shiftsSection(pages)}

### TBT

${worstTable(pages, 'tbt', 'TBT', fmtDuration)}

### Ответ сервера

${worstTable(pages, 'ttfb', 'TTFB', fmtDuration)}

### Кеширование статики

${cacheSection(pages)}

### Render-blocking

${opportunitySection(pages, 'render-blocking-insight', 'wastedMs', 'Render-blocking requests', (value) => `${Math.round(value)} мс`)}

### Неиспользуемый JavaScript

${opportunitySection(pages, 'unused-javascript', 'wastedBytes', 'Reduce unused JavaScript', (value) => `${(value / 1024).toFixed(0)} КБ`)}

### Main-thread work

${opportunitySection(pages, 'mainthread-work-breakdown', 'duration', 'Minimize main-thread work', (value) => `${Math.round(value)} мс`)}

## Провалы Accessibility, Best Practices, SEO

${failuresTable(pages)}

## Артефакты

HTML-отчёты по каждой странице и запуску лежат в \`.lighthouse/latest/\`; сводка по страницам — \`.lighthouse/latest/pages.json\`.
`

  await writeFile(DOC, doc)
  await writeFile(
    resolve(OUT, 'pages.json'),
    JSON.stringify(
      {
        generatedAt: startedAt.toISOString(),
        runs: RUNS,
        maxRuns: MAX_RUNS,
        desktop: DESKTOP,
        pages: pages.map(({ chosen, ...rest }) => rest),
      },
      null,
      2,
    ),
  )
  console.log(`\nSummary: ${DOC}`)
  console.log(`Reports: ${OUT}`)
  console.log(
    `Scores: ${pages.map((page) => `${page.site}${page.pathname}=${fmtScore(page.scores.performance.median)}`).join(' ')}`,
  )
}

await main()
