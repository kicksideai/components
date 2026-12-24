#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Source check of tile contract section 8.4. A tile responds to the width of its own container, never
// to the window, so its own source must have none of these:
//   - an @media rule on width, height, aspect ratio or orientation, in a .css file or in a <style> block;
//   - a read of window.innerWidth, window.innerHeight, screen or visualViewport;
//   - a matchMedia call with one of those features.
// Media features that describe the user's settings stay allowed: prefers-color-scheme,
// prefers-reduced-motion, pointer, forced-colors.
//
// Usage: check-tile-source <dir or file>...   (exit 1 and one line per finding when a rule is broken)
// It has no dependencies, so a tile package can run it from its lint script.

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, extname, join, relative } from 'node:path'
import { pathToFileURL } from 'node:url'

const SKIP_DIRS = new Set(['node_modules', 'dist', 'static', 'vendor', '.wippy', '.git'])
const EXTENSIONS = new Set(['.css', '.vue', '.ts', '.tsx', '.js', '.mjs', '.jsx'])
// A media feature that depends on the size of the window, the screen or the document.
const SIZE_FEATURE = /(?:^|[^a-z-])(?:(?:min|max)-)?(?:device-)?(?:width|height|aspect-ratio|orientation)(?![a-z-])/i
const WINDOW_KEYS = 'innerWidth|innerHeight|outerWidth|outerHeight|screen|visualViewport'
// Reads of the size of the window, the screen or the visual viewport: `window.innerWidth`, a bare `innerWidth`.
const WINDOW_READ = /\b(?:window|self|globalThis|top|parent)\s*\.\s*(?:innerWidth|innerHeight|outerWidth|outerHeight|screen|visualViewport)\b|\b(?:innerWidth|innerHeight|visualViewport)\b/
// The same names as a key: `window['screen'].width`, `self["innerWidth"]`. The key is in a string, so this looks at the raw text.
const WINDOW_KEY = new RegExp(`\\[\\s*['"\`](?:${WINDOW_KEYS})['"\`]\\s*\\]`)
// The global `screen` on its own: `screen.width`, `const viewport = screen`. Strings are emptied first, so the
// word in a text ("screen reader") does not count, and a key or a property named screen does not either.
const BARE_SCREEN = /(?:^|[^\w$.])screen\b(?!\s*:)/

/** The line with the content of its string literals removed. */
function withoutStrings(line) {
  return line.replace(/(['"`])(?:\\.|(?!\1).)*\1/g, '""')
}

/** The text without comments. Block comments go first; a line comment needs whitespace or a line start before `//`, so URLs stay. */
function stripComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, match => match.replace(/[^\n]/g, ' '))
    .replace(/(^|\s)\/\/[^\n]*/g, (_m, lead) => lead)
}

/** Every `@media` prelude in a text, with its line number. */
function mediaRules(text) {
  const found = []
  const pattern = /@media([^{;]*)\{/gi
  for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
    const line = text.slice(0, match.index).split('\n').length
    found.push({ query: match[1].trim(), line })
  }
  return found
}

/** The `<style>` blocks of a Vue file, as text with the lines of the file kept in place. */
function styleBlocks(source) {
  const blocks = []
  const pattern = /<style\b[^>]*>([\s\S]*?)<\/style>/gi
  for (let match = pattern.exec(source); match; match = pattern.exec(source)) {
    const start = source.slice(0, match.index + match[0].indexOf('>') + 1)
    blocks.push('\n'.repeat(start.split('\n').length - 1) + match[1])
  }
  return blocks
}

/** matchMedia('...') calls with a size feature in the query. */
function matchMediaCalls(text) {
  const found = []
  const pattern = /matchMedia\s*\(([^)]*)\)/g
  for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
    if (SIZE_FEATURE.test(match[1]) || !/['"`]/.test(match[1]))
      found.push({ line: text.slice(0, match.index).split('\n').length, query: match[1].trim() })
  }
  return found
}

/**
 * Check one file's text. Returns findings `{ line, message }`. `file` only picks the rules by extension.
 */
export function checkSource(file, source) {
  const ext = extname(file).toLowerCase()
  const findings = []
  const css = ext === '.css' ? [stripComments(source)] : ext === '.vue' ? styleBlocks(source).map(stripComments) : []
  for (const block of css) {
    for (const rule of mediaRules(block)) {
      if (SIZE_FEATURE.test(rule.query))
        findings.push({ line: rule.line, message: `@media on a size feature (${rule.query}); use @container tile instead` })
    }
  }
  if (ext !== '.css') {
    let code = source
    if (ext === '.vue')
      code = source.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, match => match.replace(/[^\n]/g, ' '))
    code = stripComments(code)
    // A Vue template has no window reads worth finding; the script part decides, and a plain scan is enough.
    code.split('\n').forEach((text, index) => {
      if (WINDOW_READ.test(text) || WINDOW_KEY.test(text) || BARE_SCREEN.test(withoutStrings(text)))
        findings.push({ line: index + 1, message: 'reads the size of the window or screen; use the tile container (size-class, @container tile)' })
    })
    for (const call of matchMediaCalls(code)) {
      findings.push({ line: call.line, message: `matchMedia with a size feature or a computed query (${call.query})` })
    }
  }
  return findings
}

function collect(path, files) {
  const info = statSync(path)
  if (info.isDirectory()) {
    for (const name of readdirSync(path)) {
      if (!SKIP_DIRS.has(name))
        collect(join(path, name), files)
    }
    return
  }
  // This script names the things it looks for, so it does not check itself.
  if (basename(path) === 'check-tile-source.mjs')
    return
  if (EXTENSIONS.has(extname(path).toLowerCase()) && !/\.(?:test|spec)\.[a-z]+$/i.test(path))
    files.push(path)
}

/** Check every source file below the given paths. Returns the findings with their file. */
export function checkPaths(paths) {
  const files = []
  for (const path of paths)
    collect(path, files)
  const all = []
  for (const file of files) {
    for (const finding of checkSource(file, readFileSync(file, 'utf8')))
      all.push({ file, ...finding })
  }
  return all
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const paths = process.argv.slice(2)
  if (paths.length === 0) {
    console.error('usage: check-tile-source <dir or file>...')
    process.exit(2)
  }
  const findings = checkPaths(paths)
  for (const f of findings)
    console.error(`${relative(process.cwd(), f.file)}:${f.line}: ${f.message}`)
  if (findings.length > 0) {
    console.error(`tile source check failed: ${findings.length} finding(s) (tile contract section 8.4)`)
    process.exit(1)
  }
  console.log('tile source check passed')
}
