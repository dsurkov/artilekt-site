#!/usr/bin/env node
// Case-study plates: 600/900/1200 WebP + AVIF from the 1200×800 originals.
// Requires cwebp (WebP), avifenc (libavif) and sips (macOS) on PATH.
// The generated files are committed; rerun only after changing the originals.

import { execFileSync } from 'node:child_process'
import { mkdir, readdir, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'public/images')
const widths = [600, 900, 1200]

function run(command, args) {
  execFileSync(command, args, { stdio: 'ignore' })
}

await mkdir(outDir, { recursive: true })

const files = (await readdir(outDir)).filter((file) => /^case-[a-z-]+\.webp$/.test(file))
if (files.length === 0) {
  console.error('No case-*.webp originals in public/images')
  process.exit(1)
}

for (const file of files) {
  const slug = file.replace(/\.webp$/, '')
  const source = resolve(outDir, file)
  for (const width of widths) {
    if (width !== 1200) {
      run('cwebp', ['-quiet', '-q', '78', '-resize', String(width), '0', source, '-o', resolve(outDir, `${slug}-${width}.webp`)])
    }
    const png = resolve(outDir, `.${slug}-${width}.png`)
    run('sips', ['-s', 'format', 'png', '-Z', String(width), source, '--out', png])
    run('avifenc', ['-q', '55', '-s', '8', '-j', 'all', png, resolve(outDir, `${slug}-${width}.avif`)])
    await rm(png, { force: true })
  }
  console.log(`${slug}: ${widths.join(', ')} px, WebP + AVIF`)
}

