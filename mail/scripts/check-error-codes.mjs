#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Check the generated Mail error and diagnostic code reference.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const ROOT = fileURLToPath(new URL('../src', import.meta.url))
const START = '<!-- BEGIN MAIL CODES -->'
const END = '<!-- END MAIL CODES -->'
const CODE = String.raw`["']([a-z][a-z0-9_]*)["']`
const DECLARATIONS = [
  // Native details, Activity and writable-sink codes, and warning/log diagnostics.
  String.raw`\b(?:reason_)?code\s*=\s*${CODE}`,
  String.raw`\b(?:error|failure)\(\s*errors\.[A-Z_]+,\s*${CODE}`,
  String.raw`\b(?:invalid|limit_error|error_with_code)\(\s*${CODE}\s*,`,
  String.raw`\b(?:setup_error|missing|fail)\(\s*[^,\n]+,\s*${CODE}`,
  String.raw`\b(?:details\.)?code\s+or\s+${CODE}`,
  String.raw`\bbounded_json\([^,]+,\s*[^,]+,\s*${CODE}`,
  String.raw`"(delivery_uncertain|delivery_failed|mail_library_read_denied|mail_library_write_denied)"`,
].map((pattern) => new RegExp(pattern, 'g'))

function declaredCodes(root) {
  const found = new Set()
  for (const file of readdirSync(root, { recursive: true }).filter((name) => name.endsWith('.lua'))) {
    const source = readFileSync(join(root, file), 'utf8').split(/\r?\n/)
      .filter((line) => !line.trimStart().startsWith('--')).join('\n')
    for (const pattern of DECLARATIONS) {
      for (const match of source.matchAll(pattern)) found.add(match[1])
    }
    if (file.split(sep).join('/') === 'domain/failure.lua') {
      // TEXT contains the public Activity codes, including external errors that Mail maps.
      const table = source.split('local TEXT = {')[1]
      if (table === undefined) throw new Error(`${relative(process.cwd(), join(root, file))}: local TEXT is missing`)
      for (const match of table.split('\n}')[0].matchAll(/^\s*([a-z][a-z0-9_]*)\s*=/gm)) found.add(match[1])
    }
  }
  return found
}

function reference(meanings) {
  const codes = [...meanings.keys()].sort()
  const width = Math.max(...codes.map((code) => code.length)) + 2
  const rows = [`${'Code'.padEnd(width)}Meaning`, ...codes.map((code) => code.padEnd(width) + meanings.get(code))]
  return `${START}\n\n\`\`\`text\n${rows.join('\n')}\n\`\`\`\n\n${END}`
}

function partition(text, marker) {
  const at = text.indexOf(marker)
  return at < 0 ? [text, false, ''] : [text.slice(0, at), true, text.slice(at + marker.length)]
}

function main() {
  const { values } = parseArgs({ options: { update: { type: 'boolean', default: false } } })
  const path = join(ROOT, 'README.md')
  const content = readFileSync(path, 'utf8')
  const [before, start, rest] = partition(content, START)
  const [section, end, after] = partition(rest, END)
  if (!start || !end) {
    console.error('README is missing the Mail codes section markers')
    return 1
  }
  const meanings = new Map()
  for (const [, code, meaning] of section.matchAll(/^([a-z][a-z0-9_]*) {2,}(\S.*)$/gm)) {
    if (meanings.has(code)) {
      console.error(`Duplicate meaning for ${code}.`)
      return 1
    }
    meanings.set(code, meaning)
  }
  const codes = declaredCodes(ROOT)
  const missing = [...codes].filter((code) => !meanings.has(code)).sort()
  const extra = [...meanings.keys()].filter((code) => !codes.has(code)).sort()
  if (missing.length || extra.length) {
    for (const code of missing) console.error(`Document the meaning of ${code} in the Mail codes table.`)
    for (const code of extra) console.error(`Remove the undeclared code ${code} from the Mail codes table.`)
    return 1
  }
  const expected = before + reference(meanings) + after
  if (values.update) {
    writeFileSync(path, expected)
  } else if (content !== expected) {
    console.error('Mail error codes changed. Run node mail/scripts/check-error-codes.mjs --update.')
    return 1
  }
  return 0
}

process.exitCode = main()
