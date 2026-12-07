#!/usr/bin/env node
// Deterministic brand plates for documents and reports. No text is baked in:
// every label stays HTML. Same paper, ink and signal red as the site.
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'public/images')
await mkdir(outDir, { recursive: true })

const W = 1200
const H = 800
const PAPER = '#ffffff'
const WASH = '#f2f1ec'
const INK = '#0b0b0b'
const RULE = '#d7d7d0'
const RED = '#e1261c'

const head = (wash = false) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${wash ? WASH : PAPER}"/>`

const grid = (step = 64, opacity = 0.08) => {
  const lines = []
  for (let x = step; x < W; x += step) {
    lines.push(`<path d="M${x} 0V${H}" stroke="${INK}" stroke-opacity="${opacity}" stroke-width="1"/>`)
  }
  for (let y = step; y < H; y += step) {
    lines.push(`<path d="M0 ${y}H${W}" stroke="${INK}" stroke-opacity="${opacity}" stroke-width="1"/>`)
  }
  return lines.join('\n  ')
}

const marks = (points) =>
  points.map(([x, y, color = INK, size = 10]) => `<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" fill="${color}"/>`).join('\n  ')

const plates = {
  'plate-brand.svg': `${head(true)}
  ${grid()}
  <rect x="288" y="144" width="560" height="512" fill="none" stroke="${INK}" stroke-width="2"/>
  <rect x="352" y="208" width="432" height="432" fill="none" stroke="${INK}" stroke-width="1" stroke-opacity="0.35"/>
  <rect x="416" y="272" width="304" height="304" fill="none" stroke="${INK}" stroke-width="1" stroke-opacity="0.2"/>
  <rect x="736" y="208" width="48" height="48" fill="${RED}"/>
  ${marks([[288, 144], [848, 144], [288, 656], [848, 656]], 8)}
  <path d="M96 704H1104" stroke="${INK}" stroke-width="2"/>
  <path d="M96 736H384" stroke="${RED}" stroke-width="2"/>
</svg>`,
  'plate-report.svg': `${head()}
  ${grid()}
  <path d="M120 640H1080" stroke="${INK}" stroke-width="2"/>
  <path d="M120 120V640" stroke="${INK}" stroke-width="2"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M120 ${640 - (i + 1) * 120}H1080" stroke="${RULE}" stroke-width="1"/>`).join('\n  ')}
  <rect x="168" y="424" width="96" height="216" fill="${INK}"/>
  <rect x="328" y="304" width="96" height="336" fill="${INK}"/>
  <rect x="488" y="376" width="96" height="264" fill="${INK}"/>
  <rect x="648" y="208" width="96" height="432" fill="${RED}"/>
  <rect x="808" y="352" width="96" height="288" fill="${INK}"/>
  <rect x="968" y="472" width="96" height="168" fill="${INK}"/>
  ${marks([[168, 424], [328, 304], [488, 376], [648, 208], [808, 352], [968, 472]])}
  <path d="M120 80H1080" stroke="${INK}" stroke-width="1"/>
  <path d="M120 680H1080" stroke="${RULE}" stroke-width="1"/>
</svg>`,
  'plate-compliance.svg': `${head(true)}
  ${grid()}
  <rect x="312" y="96" width="512" height="608" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
  <path d="M760 96V160H824" fill="none" stroke="${INK}" stroke-width="2"/>
  <path d="M368 240H704M368 304H768M368 368H704M368 432H768M368 496H624" stroke="${INK}" stroke-width="2"/>
  <path d="M860 224 960 264v104c0 88-64 144-100 160-36-16-100-72-100-160V264z" fill="none" stroke="${INK}" stroke-width="2"/>
  <path d="m908 360 30 30 54-70" fill="none" stroke="${RED}" stroke-width="6"/>
  <rect x="720" y="576" width="64" height="64" fill="${RED}"/>
  ${marks([[312, 96], [824, 96], [312, 704], [824, 704]], 8)}
</svg>`,
  'plate-launch.svg': `${head()}
  ${grid()}
  <path d="M120 640H360V512H600V384H840V256H1080" fill="none" stroke="${INK}" stroke-width="2"/>
  <circle cx="120" cy="640" r="10" fill="${INK}"/>
  <circle cx="360" cy="512" r="10" fill="${INK}"/>
  <circle cx="600" cy="384" r="10" fill="${INK}"/>
  <circle cx="840" cy="256" r="10" fill="${INK}"/>
  <rect x="1058" y="234" width="44" height="44" fill="${RED}"/>
  <path d="M120 704H1080" stroke="${RULE}" stroke-width="1"/>
  <path d="M120 640V160" stroke="${RULE}" stroke-width="1"/>
  <rect x="80" y="80" width="48" height="48" fill="none" stroke="${INK}" stroke-width="2"/>
  <rect x="1080" y="80" width="40" height="40" fill="${INK}"/>
</svg>`,
}

for (const [file, content] of Object.entries(plates)) {
  await writeFile(resolve(outDir, file), content)
  console.log(`${file} — ${W}×${H}`)
}
