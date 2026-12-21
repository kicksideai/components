// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const sheets = ['./styles.css', './presentation/styles.css', './issue/styles.css']
  .map(path => readFileSync(new URL(path, import.meta.url), 'utf8'))
const spacing = ['--kanban-gutter', '--kanban-half', '--kanban-quarter', '--kanban-motion']

function declarations(css: string) {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)
  return Array.from(rules, ([, selector, body]) => ({ selector: selector.split(';').at(-1)!.trim(), body }))
}

describe('Module styles', () => {
  it('declares the spacing scale on the host so teleported overlays resolve it', () => {
    const owners = declarations(sheets.join('\n'))
      .filter(rule => spacing.some(token => new RegExp(token + '\\s*:').test(rule.body)))
    expect(owners.length).toBeGreaterThan(0)
    expect(owners.map(rule => rule.selector)).toEqual(owners.map(() => ':host'))
    for (const token of spacing) expect(owners.some(rule => rule.body.includes(token + ':'))).toBe(true)
  })

  it('sets the small-button padding tokens wherever it overrides a PrimeVue button padding', () => {
    const overrides = declarations(sheets.join('\n'))
      .filter(rule => /\.p-button/.test(rule.selector) && /(^|[;\s])padding(-block|-inline)?\s*:/.test(rule.body))
    expect(overrides.length).toBeGreaterThan(0)
    for (const rule of overrides) {
      const block = /(^|[;\s])padding(-block)?\s*:/.test(rule.body)
      const inline = /(^|[;\s])padding(-inline)?\s*:/.test(rule.body)
      if (block) expect(rule.body, rule.selector).toContain('--p-button-sm-padding-y:')
      if (inline) expect(rule.body, rule.selector).toContain('--p-button-sm-padding-x:')
    }
  })

  it('sets the space between list columns with more weight than the cell padding of the theme', () => {
    const weight = (selector: string) => (selector.match(/\.[\w-]+/g)?.length ?? 0) * 100
      + (selector.replace(/[.#][\w-]+/g, '').match(/[a-z]+/g)?.length ?? 0)
    const theme = declarations(readFileSync(new URL('../node_modules/@wippy-fe/theme/primevue/datatable.css', import.meta.url), 'utf8'))
    const table = declarations(sheets[1]).filter(rule => rule.selector.startsWith('.kanban-backlog-table') && /padding-inline-start/.test(rule.body))
      .flatMap(rule => rule.selector.split(',').map(selector => selector.trim()))
    for (const cell of ['thead > tr > th', 'tbody > tr > td']) {
      const padding = theme.find(rule => rule.selector === `.p-datatable.p-datatable-sm .p-datatable-${cell}`)!
      const gap = table.find(selector => selector.includes(cell))
      expect(gap, cell).toBeDefined()
      expect(weight(gap!), cell).toBeGreaterThan(weight(padding.selector))
    }
  })
})
