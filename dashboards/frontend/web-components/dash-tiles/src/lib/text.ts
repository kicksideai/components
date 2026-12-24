// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { TileError } from '@kickside/dashboards-tile-helper'

/**
 * The text of a `record` input: the string under `field`. An empty cell (JSON null, or a key that the server
 * left out because it was null) is `missing`: the tile says "No value", never an empty text. A value that is
 * not a string is a format mismatch, so the tile reports an error and never shows a wrong value as ready.
 */
export function readText(data: unknown, field: string): { text: string | null, missing: boolean, error: TileError | null } {
  if (typeof data !== 'object' || data === null || Array.isArray(data))
    return { text: null, missing: false, error: { code: 'format_mismatch', message: 'The data is not a record.' } }
  const value = (data as Record<string, unknown>)[field]
  if (value === undefined || value === null)
    return { text: null, missing: true, error: null }
  if (typeof value !== 'string')
    return { text: null, missing: false, error: { code: 'format_mismatch', message: `The record has no text in the field "${field}".`, field } }
  return { text: value, missing: false, error: null }
}

/** The longest text, in characters, that the tile draws as a statement. */
export const STATEMENT_MAX = 220

// A line that starts a Markdown block: a heading, a list item, a quote, a fence, a rule, a table row, a setext underline or HTML.
const BLOCK_START = /^ {0,3}(?:#{1,6}(?:\s|$)|[-*+](?:\s|$)|\d{1,9}[.)](?:\s|$)|>|```|~~~|\||(?:[-*_][ \t]*){3,}$|=+[ \t]*$|-+[ \t]*$|<[a-z/!?])/i
// The separator line of a table.
const TABLE_RULE = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|?\s*$/

/**
 * Is the text one short paragraph without Markdown blocks? The tile draws such a text larger, as the statement of the
 * page. Bold, links and code inside the paragraph are fine. A long text, a blank line, a heading, a list, a quote, a
 * table, a code block or HTML make it an ordinary text.
 */
export function isStatement(text: string): boolean {
  const body = text.replace(/^(?:[ \t]*\r?\n)+/, '').trimEnd()
  if (body === '' || [...body].length > STATEMENT_MAX || /\n[ \t]*\r?\n/.test(body))
    return false
  // An indented first line is a code block.
  if (/^(?: {4}|\t)/.test(body))
    return false
  return body.split(/\r?\n/).every(line => !BLOCK_START.test(line) && !TABLE_RULE.test(line))
}

/** The most characters of a heading line, and of a label, that the comparison looks at. */
const HEADING_LOOK = 300

/** Markdown marks and the ends of a heading, so that "## **Spending:**" and "Spending" read the same. */
function plainHeading(text: string): string {
  const marked = text.replace(/[*_`~]/g, '')
  let end = marked.length
  while (end > 0 && /[\s:.–—-]/u.test(marked.charAt(end - 1)))
    end--
  return marked.slice(0, end).replace(/\s+/g, ' ').trim().toLowerCase()
}

/** The first two lines after the blank ones, each cut to one character more than HEADING_LOOK. The text is read once, from the start. */
function firstLines(text: string): [string, string] {
  let at = 0
  // Blank lines first. A line of spaces without an end is read once and is not blank.
  for (;;) {
    let end = at
    while (end < text.length && (text.charAt(end) === ' ' || text.charAt(end) === '\t'))
      end++
    if (text.charAt(end) === '\r')
      end++
    if (text.charAt(end) !== '\n')
      break
    at = end + 1
  }
  const lines: string[] = []
  for (let i = 0; i < 2; i++) {
    if (at >= text.length) {
      lines.push('')
      continue
    }
    const newline = text.indexOf('\n', at)
    const end = newline < 0 ? text.length : newline
    lines.push(text.slice(at, Math.min(end, at + HEADING_LOOK + 1)).replace(/\r$/, ''))
    at = end + 1
  }
  return [lines[0] ?? '', lines[1] ?? '']
}

/** The text of an ATX heading line ("## Title ##"), else null. Every step reads the line once. */
function atxHeading(line: string): string | null {
  let at = 0
  while (at < 3 && line.charAt(at) === ' ')
    at++
  let marks = 0
  while (line.charAt(at + marks) === '#')
    marks++
  const gap = line.charAt(at + marks)
  if (marks < 1 || marks > 6 || (gap !== ' ' && gap !== '\t'))
    return null
  let rest = line.slice(at + marks + 1).trim()
  let end = rest.length
  while (end > 0 && rest.charAt(end - 1) === '#')
    end--
  // The closing marks need a space before them.
  if (end < rest.length && (end === 0 || rest.charAt(end - 1) === ' ' || rest.charAt(end - 1) === '\t'))
    rest = rest.slice(0, end).trim()
  return rest
}

/** The text of the heading with which `text` starts (an ATX heading or a setext heading), else null. A longer line than HEADING_LOOK gives null. */
export function leadingHeading(text: string): string | null {
  const [first, second] = firstLines(text)
  // Half a heading must not count as the whole one.
  if (first.length > HEADING_LOOK)
    return null
  const atx = atxHeading(first)
  if (atx !== null)
    return atx
  return first.trim() !== '' && /^ {0,3}(?:=+|-+)[ \t]*$/.test(second) ? first.trim() : null
}

/**
 * Does the text start with a heading that says what the label says? The tile then shows the heading only. Without a label
 * there is nothing to compare, and only the start of the text is read.
 */
export function repeatsLabel(text: string, label: string): boolean {
  if (label.trim() === '' || label.length > HEADING_LOOK)
    return false
  const heading = leadingHeading(text)
  if (heading === null)
    return false
  const plain = plainHeading(heading)
  return plain !== '' && plain === plainHeading(label)
}
