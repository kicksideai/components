// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { parse, compileTemplate } from '@vue/compiler-sfc'
import { expect, it } from 'vitest'

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? sources(resolve(dir, entry.name)) : /\.(vue|css)$/.test(entry.name) ? [resolve(dir, entry.name)] : [])
}

it('compiles every template with platform controls and no local control styling', () => {
  for (const file of sources(resolve('src')).filter(file => file.endsWith('.vue'))) {
    const source = readFileSync(file, 'utf8')
    const template = parse(source).descriptor.template?.content ?? ''
    const result = compileTemplate({ source: template, filename: file, id: file })
    expect(result.errors, file).toEqual([])
    expect(template, file).not.toMatch(/<(button|select|input|textarea)\b/)
    expect(template, file).not.toMatch(/class="(?:[^"\n]*\s)?(btn|input|chip|viewsbar|seg)(?=[\s"])/)
    expect(source, file).not.toMatch(/<style\s+scoped/)
  }
})

it('keeps stylesheets free of literal colours and tab-part overrides', () => {
  for (const file of sources(resolve('src'))) {
    const source = readFileSync(file, 'utf8')
    const css = file.endsWith('.css') ? source : parse(source).descriptor.styles.map(style => style.content).join('\n')
    const styles = css.replace(/\/\*[\s\S]*?\*\//g, '')
    expect(styles, file).not.toMatch(/#[\da-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\(/i)
    expect(styles, file).not.toMatch(/:\s*(?:white|black)\b/i)
    expect(styles, file).not.toMatch(/\.p-(?:tab|tabs|tablist|tabpanel)[\w-]*(?![\w-])/)
  }
})

it('builds on the ui-kit sheets and keeps the kit body font after the base reset', () => {
  const css = readFileSync(resolve('src/styles.css'), 'utf8')
  for (const sheet of ['kx-tokens', 'kx-head', 'kx-state', 'kx-card', 'kx-tag']) expect(css).toContain(`@kickside/ui-kit/${sheet}.css`)
  expect(css).toContain('@tailwind base;')
  expect(css.slice(css.indexOf('@tailwind base;'))).toContain('font-family: var(--kx-font-body)')
})

it('mounts PrimeVue and its stylesheet in the element shadow root', () => {
  const source = readFileSync(resolve('src/index.ts'), 'utf8')
  expect(source).toContain('PrimeVuePlugin')
  expect(source).toContain('primeVueCssUrl')
})
