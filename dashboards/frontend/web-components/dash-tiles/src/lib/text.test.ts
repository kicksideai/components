// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { STATEMENT_MAX, isStatement, leadingHeading, readText, repeatsLabel } from './text.ts'

describe('readText', () => {
  it('returns the string in the mapped field', () => {
    expect(readText({ text: 'Hello **world**' }, 'text')).toEqual({ text: 'Hello **world**', missing: false, error: null })
    expect(readText({ body: 'x', text: 'y' }, 'body')).toEqual({ text: 'x', missing: false, error: null })
  })

  it('accepts an empty string as a text', () => {
    expect(readText({ text: '' }, 'text')).toEqual({ text: '', missing: false, error: null })
  })

  it('takes an empty cell as missing: null, or a key that the server left out, never an empty text', () => {
    for (const data of [{}, { text: null }, { other: 'x' }]) {
      expect(readText(data, 'text')).toEqual({ text: null, missing: true, error: null })
    }
  })

  it('reports a format mismatch for a value that is not a string', () => {
    for (const data of [{ text: 5 }, { text: false }, { text: ['a'] }]) {
      const out = readText(data, 'text')
      expect(out.text).toBeNull()
      expect(out.error?.code).toBe('format_mismatch')
      expect(out.error?.field).toBe('text')
    }
  })

  it('reports a format mismatch when the data is not a record', () => {
    for (const data of [null, 'text', 3, ['a']]) {
      const out = readText(data, 'text')
      expect(out.error?.code).toBe('format_mismatch')
    }
  })
})

describe('isStatement', () => {
  it('takes one short paragraph, with inline marks, also over a few lines', () => {
    expect(isStatement('I spent EUR 2,729.62 in November 2026, up 4.21% from October 2026.')).toBe(true)
    expect(isStatement('Spending is **up** 4% on [last month](https://example.com), see `rent`.')).toBe(true)
    expect(isStatement('One line\nand the next line of the same paragraph.')).toBe(true)
    expect(isStatement('\n  A short text with a blank line before it.\n')).toBe(true)
  })

  it('counts characters, and not bytes', () => {
    expect(isStatement('x'.repeat(STATEMENT_MAX))).toBe(true)
    expect(isStatement('x'.repeat(STATEMENT_MAX + 1))).toBe(false)
    expect(isStatement('é'.repeat(STATEMENT_MAX))).toBe(true)
    expect(isStatement('😀'.repeat(STATEMENT_MAX))).toBe(true)
  })

  it('refuses an empty text, a second paragraph and every Markdown block', () => {
    for (const text of [
      '', '   \n ', 'One.\n\nTwo.', '# Spending', '## Heading\nText below it', 'Text\n# Heading', '- one\n- two', '* item', '+ item', '1. first', '2) second',
      '> a quote', '```\ncode\n```', '~~~\ncode\n~~~', '    indented code', '\tindented code', 'Title\n=====', 'Title\n-----', '---', '***', '| a | b |\n|---|---|\n| 1 | 2 |',
      'a | b\n--|--\n1 | 2', '<div>html</div>', '<!-- note -->',
    ])
      expect(isStatement(text), JSON.stringify(text)).toBe(false)
  })

  it('does not take a sentence that only looks like a block', () => {
    for (const text of ['-5% on last week', '2026 was a good year.', 'Rent #1 of the year', 'a > b is the rule', '*Emphasis* starts this one', 'It costs 5 | 6 euros'])
      expect(isStatement(text), text).toBe(true)
  })
})

describe('repeatsLabel', () => {
  it('finds a heading that says the label', () => {
    expect(leadingHeading('# State of my finances\nText')).toBe('State of my finances')
    expect(leadingHeading('State of my finances\n=====\nText')).toBe('State of my finances')
    expect(leadingHeading('Text only')).toBeNull()
    expect(repeatsLabel('# State of my finances\n\nText', 'State of my finances')).toBe(true)
    expect(repeatsLabel('\n## State of my finances ##\nText', 'State of my finances')).toBe(true)
    expect(repeatsLabel('### **State of my finances:**\nText', 'state of my finances')).toBe(true)
    expect(repeatsLabel('State of my finances\n---\nText', 'State  of my finances.')).toBe(true)
  })

  it('keeps the label when the heading says something else, or is not the first line', () => {
    expect(repeatsLabel('# Spending\nText', 'State of my finances')).toBe(false)
    expect(repeatsLabel('Text\n# State of my finances', 'State of my finances')).toBe(false)
    expect(repeatsLabel('State of my finances', 'State of my finances')).toBe(false)
    expect(repeatsLabel('#\nText', '')).toBe(false)
  })
})

describe('the heading comparison on a hostile text', () => {
  const spaces = ' '.repeat(200_000)
  const punctuation = '.'.repeat(200_000)
  const seconds = (action: () => void) => {
    const start = performance.now()
    action()
    return (performance.now() - start) / 1000
  }

  it('ends in well under a second for a long run of spaces or punctuation and one more character', () => {
    const texts = [
      `${spaces}x`, `# ${spaces}x`, `#${spaces}x`, `## title${spaces}x`, `# title ${spaces}#x`, `${punctuation}x`, `# ${punctuation}x`,
      `x\n${spaces}x`, `title\n${'='.repeat(200_000)}x`, `${'\n'.repeat(100_000)}${spaces}x`, `${'\t '.repeat(100_000)}x`,
    ]
    for (const text of texts) {
      expect(seconds(() => repeatsLabel(text, 'State of my finances')), JSON.stringify(text.slice(0, 12))).toBeLessThan(0.5)
      expect(seconds(() => leadingHeading(text)), JSON.stringify(text.slice(0, 12))).toBeLessThan(0.5)
      expect(seconds(() => isStatement(text)), JSON.stringify(text.slice(0, 12))).toBeLessThan(0.5)
    }
    // The label is hostile too.
    for (const label of [`${spaces}x`, `${punctuation}x`])
      expect(seconds(() => repeatsLabel('# State of my finances', label))).toBeLessThan(0.5)
  })

  it('does no heading work without a label, and reads only the start of the text', () => {
    const text = `# Title\n${spaces}`
    for (const label of ['', '   ', '\n'])
      expect(repeatsLabel(text, label)).toBe(false)
    // A heading that is cut at 300 characters never equals a short label by what stands after the cut.
    for (const length of [297, 298, 299, 300])
      expect(repeatsLabel(`# ${'a'.repeat(400)}`, 'a'.repeat(length)), `${length}`).toBe(false)
    expect(repeatsLabel(`# Title${' '.repeat(293)}extra`, 'Title')).toBe(false)
    expect(repeatsLabel(`# ${'a'.repeat(298)}`, 'a'.repeat(298))).toBe(true)
    expect(repeatsLabel(`# Title\n${spaces}`, 'Title')).toBe(true)
  })
})
