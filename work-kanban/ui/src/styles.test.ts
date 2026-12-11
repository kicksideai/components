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
})
