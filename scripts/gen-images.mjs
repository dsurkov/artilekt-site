// Генерация растровых ассетов через OpenRouter Images API.
// Модель: openai/gpt-image-2.5-sunburst. Промпты сохраняются в public/images/prompts.json.
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'public/images')
const apiKey = process.env.OPENROUTER_API_KEY

if (!apiKey) {
  console.error('OPENROUTER_API_KEY is not set')
  process.exit(1)
}

const STYLE =
  'Swiss International Style print artifact, strict modular grid, ink black on off-white paper, one signal red accent (#E1261C), crisp flat vector shapes, subtle halftone dot texture, generous margins, high contrast, printed poster, no words, no letters, no numbers, no logos, no watermarks, no photographic realism.'

const plates = [
  {
    file: 'case-service-network.png',
    prompt: `Abstract diagram of five connected service locations: small solid black dots joined by thin straight rules, red route lines, a faint city-grid underlay, one red square marking a hub. ${STYLE}`,
  },
  {
    file: 'case-dance-school.png',
    prompt: `Abstract timetable composition: concentric arcs, column rules and a dense grid of small red and black squares suggesting weekly class slots, one large black circle offset from centre. ${STYLE}`,
  },
  {
    file: 'case-travel-guide.png',
    prompt: `Abstract layered paper sheets seen flat: three translucent pages overlapping, each stamped with fine halftone dot fields and a small red seal square, precise registration marks at the corners. ${STYLE}`,
  },
  {
    file: 'case-media-player.png',
    prompt: `Abstract film-strip geometry: a horizontal band of empty black frames cut by two diagonal red rules, a small play triangle in negative space, thin grid ticks along the edges. ${STYLE}`,
  },
  {
    file: 'case-repair-saas.png',
    prompt: `Abstract three-role system diagram: three black circles of different sizes connected by right-angled red lines to a central square, status ticks around the perimeter, sparse data-table grid beneath. ${STYLE}`,
  },
  {
    file: 'case-bookstore.png',
    prompt: `Abstract inventory composition: stacked horizontal bars of varying widths suggesting shelves, one red bar, small black registration squares in a strict column, fine ruled baseline. ${STYLE}`,
  },
  {
    file: 'og-cover.png',
    prompt: `Wide abstract network plate for a social preview: five black nodes connected by straight lines across a strict twelve-column grid, one red node, large quiet white space on the left, thin rules, no text. ${STYLE}`,
  },
]

const results = {}
await mkdir(outDir, { recursive: true })

for (const plate of plates) {
  const started = Date.now()
  const response = await fetch('https://openrouter.ai/api/v1/images', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'openai/gpt-image-2.5-sunburst',
      prompt: plate.prompt,
      size: '1536x1024',
      n: 1,
    }),
  })

  const payload = await response.json()
  if (!response.ok || !payload.data?.[0]?.b64_json) {
    console.error(`${plate.file}: ${response.status} ${JSON.stringify(payload).slice(0, 300)}`)
    process.exitCode = 1
    continue
  }

  await writeFile(resolve(outDir, plate.file), Buffer.from(payload.data[0].b64_json, 'base64'))
  results[plate.file] = { prompt: plate.prompt, model: 'openai/gpt-image-2.5-sunburst', createdAt: new Date().toISOString() }
  console.log(`${plate.file} — ${Math.round((Date.now() - started) / 1000)}s`)
}

await writeFile(resolve(outDir, 'prompts.json'), JSON.stringify(results, null, 2))
console.log(`done: ${Object.keys(results).length}/${plates.length}`)
