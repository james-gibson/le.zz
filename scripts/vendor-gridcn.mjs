#!/usr/bin/env node
/**
 * Vendor The GridCN registry items into this repository.
 *
 * The registry is a set of source files, not a package: the site owns the
 * components it ships, which is the whole reason to use a registry rather than
 * a dependency. This script is the record of which items were taken, so an
 * upgrade is a re-run plus a diff, not a guess.
 *
 * It also applies the two edits a Next.js registry needs before it runs in
 * Vite:
 *   - `<style jsx>` is styled-jsx syntax; Vite has no styled-jsx, so the
 *     attribute is dropped and the rules become ordinary (scoped-by-name) CSS.
 *   - `@/…` resolves through the tsconfig path alias, which is configured.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'

const REGISTRY = 'https://thegridcn.com/r'
const ITEMS = [
  'button',
  'card',
  'badge',
  'table',
  'separator',
  'tabs',
  'tooltip',
  'kbd',
  'status-bar',
  'data-card',
  'terminal',
  'grid-floor',
  'grid-scan-overlay',
  'identity-disc',
  'energy-meter',
  'timeline-bar',
  'diagnostics-panel',
  'anomaly-banner',
  'circuit-background',
  'uplink-header',
  'glow-container',
  'hud-corner-frame',
  'hud-frame',
  'stat',
  'reticle',
  'speed-indicator',
  'regen-indicator',
  'floating-panel',
  'arrival-panel',
  'location-display',
]

const strip = (content) =>
  content
    .replace(/"use client";?\n?/g, '')
    .replace(/<style jsx>/g, '<style>')
    .replace(/<\/style jsx>/g, '</style>')

for (const name of ITEMS) {
  const response = await fetch(`${REGISTRY}/${name}.json`)
  if (!response.ok) throw new Error(`${name}: ${response.status}`)
  const item = await response.json()
  const files = item.files ?? []
  if (!files.length) {
    console.log(`skip ${name}: no files (${item.type})`)
    continue
  }
  for (const file of files) {
    if (file.type && !/registry:(component|ui|lib)/.test(file.type)) {
      console.log(`skip ${name} ${file.path} (${file.type})`)
      continue
    }
    await mkdir(dirname(file.path), { recursive: true })
    await writeFile(file.path, strip(file.content), 'utf8')
    console.log(`wrote ${file.path}`)
  }
}
