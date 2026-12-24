// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'

// Tile contract section 8.4: the source check that every tile package runs in its lint step.

interface Finding { file?: string, line: number, message: string }
interface Checker {
  checkSource: (file: string, source: string) => Finding[]
  checkPaths: (paths: string[]) => Finding[]
}
const modulePath = '../package/check-tile-source.mjs'
const checker = await import(/* @vite-ignore */ modulePath) as Checker
const { checkSource, checkPaths } = checker

describe('source check: @media rules', () => {
  it('fails an @media rule on width, height, aspect ratio or orientation in a css file', () => {
    for (const query of [
      '(min-width: 600px)', '(max-width: 600px)', '(width >= 600px)', 'screen and (min-height: 400px)',
      '(aspect-ratio: 16/9)', '(orientation: landscape)', '(min-device-width: 100px)', '(400px <= width <= 700px)',
    ]) {
      const found = checkSource('a.css', `.a { color: red }\n@media ${query} {\n  .a { color: blue }\n}`)
      expect(found, query).toHaveLength(1)
      expect(found[0].line).toBe(2)
    }
  })

  it('fails the same rule in a <style> block of a .vue file, with the line of the file', () => {
    const source = '<template><div /></template>\n<script setup lang="ts">\nconst a = 1\n</script>\n<style scoped>\n@media (max-width: 480px) { .a { color: red } }\n</style>'
    const found = checkSource('a.vue', source)
    expect(found).toHaveLength(1)
    expect(found[0].line).toBe(6)
  })

  it('passes media features that describe the user\'s settings', () => {
    const css = [
      '@media (prefers-color-scheme: dark) { .a { color: white } }',
      '@media (prefers-reduced-motion: reduce) { .a { animation: none } }',
      '@media (pointer: coarse) { .a { padding: 1rem } }',
      '@media (forced-colors: active) { .a { border: 1px solid } }',
      '@container tile (min-width: 640px) { .a { color: red } }',
    ].join('\n')
    expect(checkSource('a.css', css)).toEqual([])
  })

  it('ignores a comment that mentions @media', () => {
    expect(checkSource('a.css', '/* never @media (min-width: 1px) { */\n.a { color: red }')).toEqual([])
  })
})

describe('source check: reads of the window size', () => {
  it.each([
    'const w = window.innerWidth',
    'const h = window.innerHeight',
    'const s = screen.width',
    'const s = window.screen.height',
    'const v = window.visualViewport',
    'const v = visualViewport?.width',
    'const w = window[\'screen\'].width',
    'const w = window["innerWidth"]',
    'const w = self[`innerHeight`]',
    'const w = globalThis[\'visualViewport\']',
    'const viewport = screen',
    'const { width } = screen',
    'const { innerWidth } = window',
  ])('fails %s', (line) => {
    const found = checkSource('a.ts', `const a = 1\n${line}\n`)
    expect(found).toHaveLength(1)
    expect(found[0].line).toBe(2)
  })

  it('fails a matchMedia call with a size feature and one with a computed query', () => {
    expect(checkSource('a.ts', 'const m = window.matchMedia(\'(min-width: 600px)\')')).toHaveLength(1)
    expect(checkSource('a.ts', 'const m = window.matchMedia(query)')).toHaveLength(1)
  })

  it('does not mistake the word screen in a text, a key or a property for the global', () => {
    expect(checkSource('a.ts', 'const label = \'screen reader\'')).toEqual([])
    expect(checkSource('a.ts', 'const o = { screen: 1 }\nconst p = o.screen')).toEqual([])
    expect(checkSource('a.ts', 'const screenshot = 1')).toEqual([])
  })

  it('passes matchMedia with a user setting and code that never reads the window size', () => {
    expect(checkSource('a.ts', 'const m = window.matchMedia(\'(prefers-color-scheme: dark)\')')).toEqual([])
    expect(checkSource('a.ts', 'const r = el.getBoundingClientRect().width\nconst s = new ResizeObserver(() => {})')).toEqual([])
  })

  it('reads the script of a .vue file and ignores a comment', () => {
    const source = '<script setup lang="ts">\n// window.innerWidth is not allowed\nconst x = window.innerWidth\n</script>'
    const found = checkSource('a.vue', source)
    expect(found).toHaveLength(1)
    expect(found[0].line).toBe(3)
  })

  it('does not mistake a URL for a comment', () => {
    expect(checkSource('a.ts', 'const u = \'https://example.com\'; const w = window.innerWidth')).toHaveLength(1)
  })
})

describe('source check: a folder', () => {
  const dir = mkdtempSync(join(tmpdir(), 'tile-source-check-'))
  afterAll(() => rmSync(dir, { recursive: true, force: true }))

  it('checks every source file, skips tests and node_modules, and finds nothing in a clean tile', () => {
    mkdirSync(join(dir, 'src'))
    mkdirSync(join(dir, 'src', 'node_modules'))
    writeFileSync(join(dir, 'src', 'good.css'), '@container tile (min-width: 640px) { .a { color: red } }')
    writeFileSync(join(dir, 'src', 'bad.css'), '@media (min-width: 1px) { .a { color: red } }')
    writeFileSync(join(dir, 'src', 'bad.test.ts'), 'window.innerWidth')
    writeFileSync(join(dir, 'src', 'node_modules', 'dep.js'), 'window.innerWidth')
    const found = checkPaths([join(dir, 'src')])
    expect(found).toHaveLength(1)
    expect(found[0].file).toContain('bad.css')
  })
})
