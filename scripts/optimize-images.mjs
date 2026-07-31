#!/usr/bin/env node
/**
 * Resize and compress card art for mobile bundles.
 * Source PNGs in public/images are converted to WebP (max width 1280, q84).
 * Use --replace to remove PNGs after a successful WebP write.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const IMAGES_DIR = path.join(ROOT, 'public', 'images')
const MAX_WIDTH = 1280
const WEBP_QUALITY = 84
const replacePng = process.argv.includes('--replace')

async function walkPngFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walkPngFiles(full)))
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.png')) {
      files.push(full)
    }
  }
  return files
}

async function optimizeOne(pngPath) {
  const webpPath = pngPath.replace(/\.png$/i, '.webp')
  const out = await sharp(pngPath)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY, effort: 4 })
    .toFile(webpPath)

  if (replacePng) {
    await fs.unlink(pngPath)
  }

  return { pngPath, webpPath, bytes: out.size }
}

async function main() {
  const pngFiles = await walkPngFiles(IMAGES_DIR)
  if (!pngFiles.length) {
    console.log('No PNG files found under public/images')
    return
  }

  let totalBefore = 0
  let totalAfter = 0

  for (const pngPath of pngFiles) {
    const before = (await fs.stat(pngPath)).size
    const { webpPath, bytes } = await optimizeOne(pngPath)
    totalBefore += before
    totalAfter += bytes
    const rel = path.relative(ROOT, webpPath)
    console.log(`${rel}  ${(before / 1024 / 1024).toFixed(2)}MB -> ${(bytes / 1024 / 1024).toFixed(2)}MB`)
  }

  console.log(
    `Done: ${pngFiles.length} images, ${(totalBefore / 1024 / 1024).toFixed(1)}MB -> ${(totalAfter / 1024 / 1024).toFixed(1)}MB`,
  )
  if (replacePng) {
    console.log('Removed source PNGs from public/images (WebP only in bundle).')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
