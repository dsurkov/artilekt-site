#!/usr/bin/env node
// PT живёт под /pt/ на EU-хосте: deploy:pt выкладывает только dist-pt/pt/,
// а Vite копирует public/ в корень сборки. Зеркалим иконки, manifest и
// бандлы в /pt/, чтобы переписанные ссылки из <head> и /pt/assets/ работали.

import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'dist-pt')
const ptDir = resolve(outDir, 'pt')

const icons = [
  'favicon.ico',
  'favicon.svg',
  'favicon-16.png',
  'favicon-32.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
]

await mkdir(ptDir, { recursive: true })
for (const icon of icons) await cp(resolve(outDir, icon), resolve(ptDir, icon))
await cp(resolve(outDir, 'assets'), resolve(ptDir, 'assets'), { recursive: true, force: true })
await cp(resolve(outDir, 'cv'), resolve(ptDir, 'cv'), { recursive: true, force: true })

const manifest = JSON.parse(await readFile(resolve(outDir, 'site.webmanifest'), 'utf8'))
manifest.start_url = '/pt/'
manifest.scope = '/pt/'
manifest.icons = manifest.icons.map((icon) => ({ ...icon, src: `/pt${icon.src}` }))
await writeFile(resolve(ptDir, 'site.webmanifest'), `${JSON.stringify(manifest, null, 2)}\n`)

console.log(`pt static: ${icons.length} icons, assets, manifest`)
