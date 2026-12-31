#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/*
Structure checker for KickSide modules (gates S1-S18).

Usage:
    check_structure.mjs <module_dir> [--json] [--greenfield NAME[,NAME]]... [--peer DIR]... [--platform DIR]...

Exit code: 0 clean, 1 findings, 2 usage error.
*/

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const RULES = {
  S1: 'SQL outside persist/migrations',
  S2: 'layer direction or import cycle',
  S3: 'Lua file directly in src/',
  S4: 'index file / namespace layout',
  S5: 'strict YAML and registration',
  S6: 'cross-module private access',
  S7: 'host resource not from requirement',
  S8: 'impure domain entry',
  S9: 'transport imports persist',
  S10: 'greenfield module with more than one migration',
  S11: 'transport bypasses the module\'s own client',
  S12: 'contract or HTTP adapter in persist',
  S13: 'module names a dependent module',
  S14: 'policy resource is not an exact id',
  S15: 'app: id in source',
  S16: 'pcall in source Lua',
  S17: 'private platform entry referenced',
  S18: 'database object lacks the module prefix',
}
const RULE_ORDER = Object.fromEntries(Object.keys(RULES).map((r, i) => [r, i]))

const LAYER_ORDER = [
  ['transport', ['api', 'sink', 'traits', 'blocks', 'binding']],
  ['jobs', ['jobs']],
  ['command', ['command']],
  ['read', ['read']],
  ['persist', ['persist', 'migrations', 'settings']],
  ['domain', ['domain']],
  ['root', ['']],
]

const MODULE_RULES = {
  'kickside.mail': {
    layers: { delivery: 'jobs', settings: 'jobs', render: 'persist', driver: 'persist' },
    public_libraries: new Set(['kickside.mail.driver:config', 'kickside.mail.driver:http']),
    folders: new Set(['schemas', 'views']),
    overlays: { 'kickside.mail.projection': new Set(), 'kickside.mail.draft': new Set(['template.get']) },
  },
  'kickside.work': { layers: { plugins: 'persist' } },
  // The cases every mailbox driver passes, imported by the tests of drivers.
  'kickside.mailbox': { layers: { testing: 'domain' }, public_libraries: new Set(['kickside.mailbox.testing:driver_suite']) },
  'kickside.pim': { layers: { plugins: 'persist' }, folders: new Set(['types']) },
  // The public listener reads and answers requests exactly as the workspace endpoint does,
  // and serves the same form runtime.
  'kickside.forms': {
    public_libraries: new Set(['kickside.forms.api:request']),
    public_files: new Set(['kickside.forms:ui_fs']),
  },
}

const LAYOUT_FOLDERS = new Set(['events', 'security', 'ui'])
const OVERLAY_NAMESPACES = Object.fromEntries(
  Object.entries(MODULE_RULES).filter(([, r]) => r.overlays).map(([ns, r]) => [ns, r.overlays]),
)
const LEVEL_RANK = Object.fromEntries(LAYER_ORDER.map(([name], i) => [name, LAYER_ORDER.length - i]))
const TRANSPORT_LEVEL = 'transport'

const SQL_LAYERS = new Set(['persist', 'migrations'])
const S9_TRANSPORT = new Set(['api', 'sink', 'traits', 'blocks'])
const DOMAIN_FORBIDDEN_MODULES = new Set(['sql', 'http_client', 'contract', 'funcs'])
const PERSIST_FORBIDDEN_MODULES = new Set(['contract', 'http_client', 'funcs'])
const ROOT_LUA_ALLOWED = new Set(['client.lua', 'types.lua'])
const PUBLIC_NAMES = new Set(['client', 'types'])
const BINDABLE_TYPES = new Set(['kickside.work.ui.app'])
const HOST_KINDS = new Set(['db.sql', 'http.router', 'http.service', 'http.server', 'process.host'])
const PRIVATE_SEGMENTS = new Set([
  'persist', 'command', 'commands', 'domain', 'read', 'reads', 'service', 'services',
  'migrations', 'store', 'storage', 'outbox', 'internal', 'repo', 'extensions', 'plugins',
])
const PROSE_KEYS = new Set(['type', 'comment', 'description', 'title', 'label', 'summary', 'help', 'placeholder'])
const SYSTEM_TABLES = new Set(['sqlite_master', 'sqlite_schema', 'information_schema', 'dual', 'excluded'])
const SQL_WORDS = new Set([
  'SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'NULL', 'AS', 'ON', 'JOIN', 'LEFT', 'RIGHT',
  'INNER', 'OUTER', 'LATERAL', 'VALUES', 'SET', 'IF', 'EXISTS', 'ONLY', 'UNNEST', 'WITH',
])
const MODULE_ACCESS_ACTIONS = new Set(['registry.get', 'registry.find'])
const RUNTIME_ACTIONS = new Set([
  'contract.get', 'contract.open', 'contract.call', 'contract.implementations',
  'contract.security', 'funcs.call', 'funcs.security',
])
const OVERLAY_ENTRY_ACTION = /^registry\.overlay\.(?:create|update|delete)\.[a-z0-9_]+(?:\.[a-z0-9_]+)*$/
const EXACT_OPERATORS = new Set(['eq'])
const IDENTITY_ACTIONS = new Set(['security.actor.create', 'security.policy.get', 'security.policy_group.get'])
const HTTP_URL_PREFIX = /^https?:\/\/(?:[a-zA-Z0-9.-]+|\[[a-fA-F0-9:.]+\])(?::[0-9]+)?\/(?:[^*?#\\\s]*\/)?\*$/
const TEST_META_TYPES = new Set(['test', 'test_helper', 'test_support'])
const HOST_DEFAULTS = new Set(['app:api', 'app:db', 'app:gateway', 'app:processes'])

const PLATFORM_PUBLIC = new Set([
  'kickside.contract:*',
  'kickside.data:*',
  'kickside.trigger:*',
  'kickside.core.jobs:jobs',
  'kickside.core:threads',
  'kickside.core.threads:thread_status',
  'kickside.execution:execution_identity',
  'kickside.component:component',
  'kickside.component:attachment_seal_access',
  'kickside.settings:settings',
  'kickside.settings.api:list_settings.endpoint',
  'kickside.settings.api:put_settings.endpoint',
  'kickside.contract.http:user_security_scope',
  'kickside.security.groups:members',
  'kickside.inbox:block.review',
  'kickside.uploads:content_provider',
  'kickside.workflows:run',
  'kickside.workflows:run_sink',
])

const REF_RE = /^[a-z][a-z0-9_]*(?:\.[a-z0-9_]+)+:(?:\*|[A-Za-z0-9_][A-Za-z0-9_.-]*)$/
const APP_ID_RE = /(?<![\w.\-/])app(?:\.[a-z0-9_]+)*:[a-z_][\w.-]*/g
const SQL_START_RE = /\b(?:SELECT|INSERT\s+INTO|UPDATE\s+[\w".]+\s+SET|DELETE\s+FROM|CREATE\s+(?:UNIQUE\s+)?(?:TABLE|INDEX|VIEW|TRIGGER)|ALTER\s+TABLE|DROP\s+(?:TABLE|INDEX|VIEW)|UPSERT)\b/
const TABLE_REF_RE = /\b(FROM|JOIN|INTO|UPDATE|REFERENCES|TABLE(?:\s+IF\s+(?:NOT\s+)?EXISTS)?)\s+"?([A-Za-z_]\w*)"?(\s*\()?/g
const CTE_RE = /\b([A-Za-z_]\w*)(?:\s*\([^()]*\))?\s+AS\s+(?:NOT\s+)?(?:MATERIALIZED\s+)?\(/g
const CREATE_TABLE_RE = /\bCREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?"?([A-Za-z_]\w*)/g
const SQL_IDENTIFIER = '(?:"(?:[^"]|"")*"|`(?:[^`]|``)*`|\\[[^\\]]+\\]|[A-Za-z_][\\w$]*)'
const CREATE_OBJECT_RE = new RegExp(
  '\\bCREATE\\s+(?:(?:GLOBAL|LOCAL)\\s+)?(?:(?:TEMPORARY|TEMP|UNLOGGED|UNIQUE|VIRTUAL)\\s+)?' +
  '(TABLE|INDEX)\\s+(?:CONCURRENTLY\\s+)?(?:IF\\s+NOT\\s+EXISTS\\s+)?' +
  `(?:${SQL_IDENTIFIER}\\s*\\.\\s*)?(${SQL_IDENTIFIER})`,
  'gi',
)
const GENERATED_BASE_RE = /\b(?:local\s+base(?:\s*:\s*string)?\s*=|from_base\s*\()\s*$/
const GENERATED_PREFIX_RE = /^[A-Za-z_][A-Za-z0-9_]*$/
const LUA_CONCAT_RE = /^\s*\.\.(?!\.)/
const SQL_BUILDER_RE = /\bsql\s*\.\s*builder\b/g
const PCALL_RE = /(?<![\w.:])x?pcall\b/g

function cmpStr(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function lineno(text, pos) {
  let n = 1
  for (let i = 0; i < pos; i++) {
    if (text.charCodeAt(i) === 10) n++
  }
  return n
}

function countNewlines(text, end = text.length) {
  let n = 0
  for (let i = 0; i < end; i++) {
    if (text.charCodeAt(i) === 10) n++
  }
  return n
}

function commonPrefix(strings) {
  if (strings.length === 0) return ''
  const sorted = [...strings].sort(cmpStr)
  const a = sorted[0]
  const b = sorted[sorted.length - 1]
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  return a.slice(0, i)
}

function toPosix(p) {
  return p.split(path.sep).join('/')
}

function isFile(p) {
  try { return fs.statSync(p).isFile() } catch { return false }
}

function isDir(p) {
  try { return fs.statSync(p).isDirectory() } catch { return false }
}

export class Finding {
  constructor(rule, file, line, message) {
    this.rule = rule
    this.file = file
    this.line = line || 1
    this.message = message
  }

  asDict() {
    return { rule: this.rule, file: this.file, line: this.line, message: this.message }
  }

  toString() {
    return `${this.rule} ${this.file}:${this.line} ${this.message}`
  }
}

// ---------------------------------------------------------------- YAML with lines

export class YMap extends Map {
  constructor(line = 1) {
    super()
    this.line = line
    this.keyLines = new Map()
  }
}

export class YList extends Array {
  constructor(line = 1) {
    super()
    this.line = line
    this.itemLines = []
  }
}

export class YamlError extends Error {
  constructor(line, message) {
    super(message)
    this.name = 'YamlError'
    this.line = line || 1
    this.problem = message
  }
}

function yget(container, key) {
  if (container instanceof YMap) return container.get(key)
  return undefined
}

function yhas(container, key) {
  if (container instanceof YMap) return container.has(key)
  return false
}

export function lineOf(container, key, def = 1) {
  if (container instanceof YMap && container.keyLines.has(key)) {
    return container.keyLines.get(key)
  }
  return container && typeof container === 'object' && 'line' in container ? container.line : def
}

function* walkStrings(value, parentKey = null) {
  if (value instanceof YMap) {
    for (const [k, v] of value.entries()) {
      if (typeof v === 'string') {
        yield [v, lineOf(value, k), k]
      } else {
        yield* walkStrings(v, k)
      }
    }
  } else if (value instanceof YList) {
    for (let i = 0; i < value.length; i++) {
      const v = value[i]
      if (typeof v === 'string') {
        yield [v, value.itemLines[i] || value.line, parentKey]
      } else {
        yield* walkStrings(v, parentKey)
      }
    }
  }
}

function asList(value) {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.filter(v => typeof v === 'string')
  return []
}

function parsePlainScalar(raw) {
  if (raw === '' || raw === '~' || raw === 'null' || raw === 'Null' || raw === 'NULL') return null
  if (raw === 'true' || raw === 'True' || raw === 'TRUE') return true
  if (raw === 'false' || raw === 'False' || raw === 'FALSE') return false
  if (/^[-+]?(?:0|[1-9][0-9]*)$/.test(raw)) return Number.parseInt(raw, 10)
  if (/^[-+]?(?:[0-9]+\.[0-9]*|\.[0-9]+)(?:[eE][-+]?[0-9]+)?$/.test(raw)) return Number.parseFloat(raw)
  return raw
}

function isMappingKeyChar(ch) {
  return ch === ':'
}

function stripInlineComment(s) {
  let quote = null
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i++; continue }
      if (quote === "'" && ch === "'" && s[i + 1] === "'") { i++; continue }
      if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
      continue
    }
    if (ch === '#' && (i === 0 || s[i - 1] === ' ' || s[i - 1] === '\t')) {
      return s.slice(0, i).trimEnd()
    }
  }
  return s.trimEnd()
}

function findBlockMappingColon(s) {
  let quote = null
  let flowDepth = 0
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i++; continue }
      if (quote === "'" && ch === "'" && s[i + 1] === "'") { i++; continue }
      if (ch === quote) quote = null
      continue
    }
    if (ch === '"' || ch === "'") {
      quote = ch
      continue
    }
    if (ch === '{' || ch === '[') { flowDepth++; continue }
    if (ch === '}' || ch === ']') { flowDepth = Math.max(0, flowDepth - 1); continue }
    if (ch === '#' && flowDepth === 0 && (i === 0 || s[i - 1] === ' ' || s[i - 1] === '\t')) {
      return -1
    }
    if (flowDepth === 0 && isMappingKeyChar(ch) && (i + 1 === s.length || s[i + 1] === ' ' || s[i + 1] === '\t')) {
      return i
    }
  }
  return -1
}

function decodeDoubleQuoted(s) {
  let out = ''
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch === '\\' && i + 1 < s.length) {
      const next = s[++i]
      if (next === 'n') out += '\n'
      else if (next === 'r') out += '\r'
      else if (next === 't') out += '\t'
      else if (next === '\\') out += '\\'
      else if (next === '"') out += '"'
      else if (next === '/') out += '/'
      else if (next === '0') out += '\0'
      else if (next === 'b') out += '\b'
      else if (next === 'f') out += '\f'
      else if (next === ' ') out += ' '
      else if (next === 'x' && i + 2 < s.length) {
        out += String.fromCharCode(Number.parseInt(s.slice(i + 1, i + 3), 16))
        i += 2
      } else if (next === 'u' && i + 4 < s.length) {
        out += String.fromCharCode(Number.parseInt(s.slice(i + 1, i + 5), 16))
        i += 4
      } else if (next === 'U' && i + 8 < s.length) {
        out += String.fromCodePoint(Number.parseInt(s.slice(i + 1, i + 9), 16))
        i += 8
      } else if (next === '\n') {
        while (i + 1 < s.length && (s[i + 1] === ' ' || s[i + 1] === '\t')) i++
      } else {
        out += next
      }
    } else {
      out += ch
    }
  }
  return out
}

function cloneNode(value) {
  if (value instanceof YMap) {
    const out = new YMap(value.line)
    for (const [k, v] of value.entries()) {
      out.set(k, cloneNode(v))
      out.keyLines.set(k, value.keyLines.get(k))
    }
    return out
  }
  if (value instanceof YList) {
    const out = new YList(value.line)
    for (let i = 0; i < value.length; i++) {
      out.push(cloneNode(value[i]))
      out.itemLines.push(value.itemLines[i])
    }
    return out
  }
  return value
}

export class StrictYaml {
  constructor() {
    this.problems = []
    this.anchors = new Map()
  }

  load(text) {
    this.problems = []
    this.anchors = new Map()
    const normalized = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
    this.text = normalized
    this.lines = normalized.split('\n')
    this.idx = 0
    this._skipEmpty()
    if (this.idx < this.lines.length && /^---(?:\s|$)/.test(this.lines[this.idx])) {
      this.idx++
      this._skipEmpty()
    }
    if (this.idx >= this.lines.length || /^\.\.\.(?:\s|$)/.test(this.lines[this.idx])) {
      return null
    }
    const result = this._parseBlock(this._indentOf(this.lines[this.idx]))
    this._skipEmpty()
    if (this.idx < this.lines.length && !/^\.\.\.(?:\s|$)/.test(this.lines[this.idx]) && !/^---(?:\s|$)/.test(this.lines[this.idx])) {
      throw new YamlError(this.idx + 1, `unexpected content: ${this.lines[this.idx].trim()}`)
    }
    return result
  }

  _indentOf(line) {
    let i = 0
    while (i < line.length && line[i] === ' ') i++
    if (i < line.length && line[i] === '\t') {
      throw new YamlError(this.idx + 1, 'found character that cannot start any token (tab indentation)')
    }
    return i
  }

  _isEmptyOrComment(line) {
    const t = line.trim()
    return t === '' || t.startsWith('#')
  }

  _skipEmpty() {
    while (this.idx < this.lines.length && this._isEmptyOrComment(this.lines[this.idx])) {
      this.idx++
    }
  }

  _parseBlock(minIndent) {
    this._skipEmpty()
    if (this.idx >= this.lines.length) return null
    const line = this.lines[this.idx]
    const indent = this._indentOf(line)
    if (indent < minIndent) return null
    if (/^\.\.\.(?:\s|$)/.test(line.slice(indent)) || /^---(?:\s|$)/.test(line.slice(indent))) return null
    const rest = line.slice(indent)
    if (rest === '-' || rest.startsWith('- ')) {
      return this._parseBlockSeq(indent)
    }
    if (rest.startsWith('{') || rest.startsWith('[')) {
      const val = this._parseInlineValue(rest, this.idx + 1, indent)
      return val
    }
    const colon = findBlockMappingColon(rest)
    if (colon >= 0) {
      return this._parseBlockMap(indent)
    }
    // Anchor/tag before block or scalar
    const meta = this._stripAnchorAndTag(rest, this.idx + 1)
    if (meta.anchor || meta.tag) {
      const after = meta.rest.trimStart()
      if (after === '') {
        this.idx++
        this._skipEmpty()
        const val = this.idx < this.lines.length && this._indentOf(this.lines[this.idx]) > indent
          ? this._parseBlock(this._indentOf(this.lines[this.idx]))
          : null
        if (meta.anchor) this.anchors.set(meta.anchor, val)
        return val
      }
      const val = this._parseValueText(after, this.idx + 1, indent, { advanceLine: true })
      if (meta.anchor) this.anchors.set(meta.anchor, val)
      return val
    }
    if (rest.startsWith('*')) {
      const val = this._parseInlineValue(rest, this.idx + 1, indent)
      return val
    }
    if (rest.startsWith('|') || rest.startsWith('>')) {
      return this._parseBlockScalar(rest, indent, this.idx + 1)
    }
    // Plain or quoted multiline scalar
    return this._parseInlineValue(rest, this.idx + 1, indent)
  }

  _stripAnchorAndTag(text, lineNum) {
    let rest = text
    let anchor = null
    let tag = null
    while (true) {
      const trimmed = rest.trimStart()
      if (trimmed.startsWith('&')) {
        const m = /^&([^\s,[\]{}]+)(?:\s+|$)/.exec(trimmed)
        if (!m) throw new YamlError(lineNum, 'invalid anchor')
        anchor = m[1]
        rest = trimmed.slice(m[0].length)
        continue
      }
      if (trimmed.startsWith('!')) {
        const m = /^!(?:<[^>]+>|[^\s,[\]{}]*)(?:\s+|$)/.exec(trimmed)
        if (!m) throw new YamlError(lineNum, 'invalid tag')
        tag = m[0].trim()
        rest = trimmed.slice(m[0].length)
        continue
      }
      break
    }
    return { anchor, tag, rest }
  }

  _parseBlockScalar(headerRaw, parentIndent, startLine) {
    const header = stripInlineComment(headerRaw).trim()
    const m = /^([|>])([1-9])?([-+])?$/.exec(header)
    if (!m) throw new YamlError(startLine, `invalid block scalar header: ${header}`)
    const folded = m[1] === '>'
    const explicitIndent = m[2] ? Number.parseInt(m[2], 10) : null
    const chomp = m[3] || ''
    this.idx++
    const contentLines = []
    let blockIndent = explicitIndent !== null ? parentIndent + explicitIndent : null
    while (this.idx < this.lines.length) {
      const line = this.lines[this.idx]
      if (line.trim() === '') {
        contentLines.push('')
        this.idx++
        continue
      }
      let lead = 0
      while (lead < line.length && line[lead] === ' ') lead++
      if (blockIndent === null) {
        if (lead <= parentIndent) break
        blockIndent = lead
      } else if (lead < blockIndent) {
        break
      }
      contentLines.push(line.slice(blockIndent))
      this.idx++
    }
    // Strip trailing empty lines
    let trailing = 0
    while (contentLines.length > 0 && contentLines[contentLines.length - 1] === '') {
      contentLines.pop()
      trailing++
    }
    let out
    if (!folded) {
      out = contentLines.join('\n')
    } else {
      out = ''
      for (let i = 0; i < contentLines.length; i++) {
        const cur = contentLines[i]
        const prev = i > 0 ? contentLines[i - 1] : null
        if (i === 0) out += cur
        else if (cur === '' || prev === '' || cur.startsWith(' ') || cur.startsWith('\t') || prev.startsWith(' ') || prev.startsWith('\t')) {
          out += '\n' + cur
        } else {
          out += ' ' + cur
        }
      }
    }
    if (chomp === '-') {
      return out
    }
    if (chomp === '+') {
      return contentLines.length === 0 ? '\n'.repeat(trailing) : out + '\n'.repeat(trailing + 1)
    }
    return contentLines.length === 0 ? '' : out + '\n'
  }

  _parseBlockMap(indent) {
    const out = new YMap(this.idx + 1)
    const merges = []
    while (this.idx < this.lines.length) {
      this._skipEmpty()
      if (this.idx >= this.lines.length) break
      const line = this.lines[this.idx]
      const curIndent = this._indentOf(line)
      if (curIndent < indent) break
      if (curIndent > indent) {
        throw new YamlError(this.idx + 1, 'mapping values are not allowed in this context')
      }
      const rest = line.slice(curIndent)
      if (/^\.\.\.(?:\s|$)/.test(rest) || /^---(?:\s|$)/.test(rest)) break
      if (rest === '-' || rest.startsWith('- ')) break
      const colon = findBlockMappingColon(rest)
      if (colon < 0) {
        throw new YamlError(this.idx + 1, 'could not find expected \':\'')
      }
      const keyLine = this.idx + 1
      const rawKey = rest.slice(0, colon).trim()
      const key = this._parseMapKey(rawKey, keyLine)
      const rawVal = rest.slice(colon + 1).trimStart()
      const valNoComment = stripInlineComment(rawVal)
      let val
      if (valNoComment.trim() === '') {
        this.idx++
        this._skipEmpty()
        if (this.idx < this.lines.length) {
          const nextIndent = this._indentOf(this.lines[this.idx])
          const nextRest = this.lines[this.idx].slice(nextIndent)
          if (nextIndent > indent || (nextIndent === indent && (nextRest === '-' || nextRest.startsWith('- ')))) {
            val = this._parseBlock(nextIndent)
          } else {
            val = null
          }
        } else {
          val = null
        }
      } else {
        const meta = this._stripAnchorAndTag(rawVal, keyLine)
        const after = stripInlineComment(meta.rest).trim()
        if (after === '') {
          this.idx++
          this._skipEmpty()
          if (this.idx < this.lines.length && this._indentOf(this.lines[this.idx]) > indent) {
            val = this._parseBlock(this._indentOf(this.lines[this.idx]))
          } else if (this.idx < this.lines.length && this._indentOf(this.lines[this.idx]) === indent) {
            const nr = this.lines[this.idx].slice(indent)
            val = nr === '-' || nr.startsWith('- ') ? this._parseBlockSeq(indent) : null
          } else {
            val = null
          }
        } else if (meta.rest.trimStart().startsWith('|') || meta.rest.trimStart().startsWith('>')) {
          val = this._parseBlockScalar(meta.rest.trimStart(), indent, keyLine)
        } else {
          val = this._parseInlineValue(meta.rest.trimStart(), keyLine, indent)
        }
        if (meta.anchor) this.anchors.set(meta.anchor, val)
      }
      if (key === '<<') {
        merges.push([val, keyLine])
      } else {
        const mapKey = this._normalizeKey(key)
        if (out.has(mapKey)) {
          this.problems.push([keyLine, `duplicate key '${mapKey}' (first at line ${out.keyLines.get(mapKey)})`])
        }
        out.set(mapKey, val)
        if (!out.keyLines.has(mapKey)) out.keyLines.set(mapKey, keyLine)
      }
    }
    for (const [src, mline] of merges) {
      this._applyMerge(out, src, mline)
    }
    return out
  }

  _parseBlockSeq(indent) {
    const out = new YList(this.idx + 1)
    while (this.idx < this.lines.length) {
      this._skipEmpty()
      if (this.idx >= this.lines.length) break
      const line = this.lines[this.idx]
      const curIndent = this._indentOf(line)
      if (curIndent < indent) break
      if (curIndent > indent) {
        throw new YamlError(this.idx + 1, 'unexpected indentation in sequence')
      }
      const rest = line.slice(curIndent)
      if (!(rest === '-' || rest.startsWith('- '))) break
      const itemLine = this.idx + 1
      out.itemLines.push(itemLine)
      const afterDash = rest.length === 1 ? '' : rest.slice(2)
      const afterIndent = afterDash.length - afterDash.trimStart().length
      const content = afterDash.trimStart()
      const contentIndent = curIndent + 2 + afterIndent
      if (stripInlineComment(content).trim() === '') {
        this.idx++
        this._skipEmpty()
        if (this.idx < this.lines.length && this._indentOf(this.lines[this.idx]) > curIndent) {
          out.push(this._parseBlock(this._indentOf(this.lines[this.idx])))
        } else {
          out.push(null)
        }
      } else {
        const meta = this._stripAnchorAndTag(content, itemLine)
        const trimmed = meta.rest.trimStart()
        const trimmedIndent = contentIndent + (meta.rest.length - trimmed.length)
        let val
        if (stripInlineComment(trimmed).trim() === '') {
          this.idx++
          this._skipEmpty()
          if (this.idx < this.lines.length && this._indentOf(this.lines[this.idx]) > curIndent) {
            val = this._parseBlock(this._indentOf(this.lines[this.idx]))
          } else {
            val = null
          }
        } else if (trimmed === '-' || trimmed.startsWith('- ')) {
          // Synthesize remaining line content for nested sequence
          const saved = this.lines[this.idx]
          this.lines[this.idx] = ' '.repeat(trimmedIndent) + trimmed
          val = this._parseBlockSeq(trimmedIndent)
          this.lines[this.idx] = this.idx === itemLine - 1 ? saved : this.lines[this.idx]
        } else if (findBlockMappingColon(trimmed) >= 0 && !trimmed.startsWith('{') && !trimmed.startsWith('[')) {
          const saved = this.lines[this.idx]
          this.lines[this.idx] = ' '.repeat(trimmedIndent) + trimmed
          val = this._parseBlockMap(trimmedIndent)
          if (this.idx === itemLine - 1) this.lines[this.idx] = saved
        } else if (trimmed.startsWith('|') || trimmed.startsWith('>')) {
          val = this._parseBlockScalar(trimmed, curIndent, itemLine)
        } else {
          val = this._parseInlineValue(trimmed, itemLine, curIndent)
        }
        if (meta.anchor) this.anchors.set(meta.anchor, val)
        out.push(val)
      }
    }
    return out
  }

  _normalizeKey(key) {
    if (key instanceof YMap || key instanceof YList) return String(key)
    return key
  }

  _parseMapKey(raw, lineNum) {
    if (raw.startsWith('"') && raw.endsWith('"') && raw.length >= 2) {
      return decodeDoubleQuoted(raw.slice(1, -1))
    }
    if (raw.startsWith("'") && raw.endsWith("'") && raw.length >= 2) {
      return raw.slice(1, -1).replaceAll("''", "'")
    }
    const val = parsePlainScalar(raw)
    if (val === null) return 'null'
    return val
  }

  _applyMerge(out, src, lineNum) {
    const sources = src instanceof YList ? src : [src]
    for (const merged of sources) {
      if (!(merged instanceof YMap)) {
        this.problems.push([lineNum, 'merge key \'<<\' needs a mapping'])
        continue
      }
      for (const [k, v] of merged.entries()) {
        if (!out.has(k)) {
          out.set(k, v)
          out.keyLines.set(k, merged.keyLines.get(k) ?? lineNum)
        }
      }
    }
  }

  _parseInlineValue(firstRest, startLine, parentIndent) {
    const stripped = firstRest.trimStart()
    if (stripped.startsWith('{') || stripped.startsWith('[')) {
      return this._parseFlowFromCurrent(firstRest, startLine)
    }
    if (stripped.startsWith('*')) {
      const noComment = stripInlineComment(stripped).trim()
      const m = /^\*([^\s,[\]{}]+)$/.exec(noComment)
      if (!m) throw new YamlError(startLine, `invalid alias: ${noComment}`)
      if (!this.anchors.has(m[1])) throw new YamlError(startLine, `found undefined alias '${m[1]}'`)
      this.idx++
      return cloneNode(this.anchors.get(m[1]))
    }
    if (stripped.startsWith('"')) {
      return this._parseQuotedMultiline('"', stripped, startLine)
    }
    if (stripped.startsWith("'")) {
      return this._parseQuotedMultiline("'", stripped, startLine)
    }
    const parts = [stripInlineComment(stripped).trim()]
    this.idx++
    // Plain multiline continuation lines
    while (this.idx < this.lines.length) {
      const next = this.lines[this.idx]
      if (this._isEmptyOrComment(next)) {
        let peek = this.idx
        while (peek < this.lines.length && this._isEmptyOrComment(this.lines[peek])) peek++
        if (peek < this.lines.length && this._indentOf(this.lines[peek]) > parentIndent) {
          const pRest = this.lines[peek].slice(this._indentOf(this.lines[peek]))
          if (findBlockMappingColon(pRest) >= 0 || pRest === '-' || pRest.startsWith('- ')) break
          parts.push('')
          this.idx = peek
          continue
        }
        break
      }
      const nextIndent = this._indentOf(next)
      if (nextIndent <= parentIndent) break
      const nextRest = next.slice(nextIndent)
      if (findBlockMappingColon(nextRest) >= 0 || nextRest === '-' || nextRest.startsWith('- ') || /^---(?:\s|$)/.test(nextRest) || /^\.\.\.(?:\s|$)/.test(nextRest)) {
        break
      }
      parts.push(stripInlineComment(nextRest).trim())
      this.idx++
    }
    const joined = parts.join(' ').replace(/\s* \s*/g, ' ').trim()
    return parsePlainScalar(joined)
  }

  _parseQuotedMultiline(quote, startText, startLine) {
    let raw = ''
    let text = startText
    let i = 1
    let line = startLine
    while (true) {
      while (i < text.length) {
        const ch = text[i]
        if (quote === '"' && ch === '\\') {
          if (i + 1 < text.length) {
            raw += text.slice(i, i + 2)
            i += 2
          } else {
            raw += '\n'
            i++
          }
          continue
        }
        if (quote === "'" && ch === "'" && text[i + 1] === "'") {
          raw += "''"
          i += 2
          continue
        }
        if (ch === quote) {
          const rest = stripInlineComment(text.slice(i + 1)).trim()
          if (rest !== '') {
            throw new YamlError(line, `unexpected content after closing quote: ${rest}`)
          }
          this.idx++
          return quote === '"' ? decodeDoubleQuoted(raw) : raw.replaceAll("''", "'")
        }
        raw += ch
        i++
      }
      this.idx++
      if (this.idx >= this.lines.length) {
        throw new YamlError(startLine, `found unexpected end of stream in quoted scalar`)
      }
      line = this.idx + 1
      const next = this.lines[this.idx]
      if (next.trim() === '') {
        raw += '\n'
        text = ''
        i = 0
      } else {
        raw += ' '
        text = next.trimStart()
        i = 0
      }
    }
  }

  _parseValueText(text, lineNum, parentIndent, { advanceLine }) {
    const saved = this.idx
    if (!advanceLine) {
      return this._parseInlineValue(text, lineNum, parentIndent)
    }
    const val = this._parseInlineValue(text, lineNum, parentIndent)
    if (this.idx === saved) this.idx++
    return val
  }

  _parseFlowFromCurrent(firstRest, startLine) {
    // Combine lines starting from firstRest until balanced, keeping line numbers.
    const startColOffset = this.lines[this.idx].length - firstRest.length
    const startIdx = this.idx
    const text = this.lines.slice(startIdx).join('\n')
    let pos = startColOffset
    const lineAt = (p) => startIdx + 1 + countNewlines(text, p)

    const skipWs = () => {
      while (pos < text.length) {
        const ch = text[pos]
        if (ch === ' ' || ch === '\t' || ch === '\n') { pos++; continue }
        if (ch === '#') {
          while (pos < text.length && text[pos] !== '\n') pos++
          continue
        }
        break
      }
    }

    const parseFlowValue = () => {
      skipWs()
      if (pos >= text.length) throw new YamlError(lineAt(pos), 'expected flow node, got end of stream')
      const startPos = pos
      const line = lineAt(pos)
      let anchor = null
      while (text[pos] === '&' || text[pos] === '!') {
        if (text[pos] === '&') {
          pos++
          const s = pos
          while (pos < text.length && !/[\s,[\]{}]/.test(text[pos])) pos++
          anchor = text.slice(s, pos)
        } else {
          pos++
          while (pos < text.length && !/[\s,[\]{}]/.test(text[pos])) pos++
        }
        skipWs()
      }
      const ch = text[pos]
      let val
      if (ch === '{') val = parseFlowMap()
      else if (ch === '[') val = parseFlowSeq()
      else if (ch === '"' || ch === "'") val = parseFlowQuoted(ch)
      else if (ch === '*') {
        pos++
        const s = pos
        while (pos < text.length && !/[\s,[\]{}:]/.test(text[pos])) pos++
        const alias = text.slice(s, pos)
        if (!this.anchors.has(alias)) throw new YamlError(line, `found undefined alias '${alias}'`)
        val = cloneNode(this.anchors.get(alias))
      } else {
        val = parseFlowPlain(true)
      }
      if (anchor) this.anchors.set(anchor, val)
      return [val, lineAt(startPos)]
    }

    const parseFlowQuoted = (quote) => {
      const startL = lineAt(pos)
      pos++
      let raw = ''
      while (pos < text.length) {
        const ch = text[pos]
        if (quote === '"' && ch === '\\') {
          raw += text.slice(pos, pos + 2)
          pos += 2
          continue
        }
        if (quote === "'" && ch === "'" && text[pos + 1] === "'") {
          raw += "''"
          pos += 2
          continue
        }
        if (ch === quote) {
          pos++
          return quote === '"' ? decodeDoubleQuoted(raw) : raw.replaceAll("''", "'")
        }
        raw += ch
        pos++
      }
      throw new YamlError(startL, 'found unexpected end of stream in quoted scalar')
    }

    const parseFlowPlain = (stopAtColon) => {
      const s = pos
      while (pos < text.length) {
        const ch = text[pos]
        if (ch === ',' || ch === ']' || ch === '}') break
        if (ch === '\n') break
        if (ch === '#' && pos > s && (text[pos - 1] === ' ' || text[pos - 1] === '\t')) break
        if (stopAtColon && ch === ':' && (pos + 1 >= text.length || /[\s,[\]{}]/.test(text[pos + 1]))) break
        pos++
      }
      const raw = text.slice(s, pos).trim()
      return parsePlainScalar(raw)
    }

    const parseFlowSeq = () => {
      const seqLine = lineAt(pos)
      const list = new YList(seqLine)
      pos++
      skipWs()
      if (pos < text.length && text[pos] === ']') {
        pos++
        return list
      }
      while (true) {
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), 'did not find expected \',\' or \']\'')
        if (text[pos] === ']') {
          pos++
          return list
        }
        const [val, vline] = parseFlowValue()
        list.push(val)
        list.itemLines.push(vline)
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), 'did not find expected \',\' or \']\'')
        if (text[pos] === ',') { pos++; continue }
        if (text[pos] === ']') { pos++; return list }
        throw new YamlError(lineAt(pos), `did not find expected ',' or ']', got '${text[pos]}'`)
      }
    }

    const parseFlowMap = () => {
      const mapLine = lineAt(pos)
      const map = new YMap(mapLine)
      const merges = []
      pos++
      skipWs()
      if (pos < text.length && text[pos] === '}') {
        pos++
        return map
      }
      while (true) {
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), 'did not find expected \',\' or \'}\'')
        if (text[pos] === '}') {
          pos++
          for (const [src, ml] of merges) this._applyMerge(map, src, ml)
          return map
        }
        const kline = lineAt(pos)
        let key
        if (text[pos] === '"' || text[pos] === "'") {
          key = parseFlowQuoted(text[pos])
        } else {
          key = parseFlowPlain(true)
        }
        skipWs()
        let val = null
        let implicitEmpty = false
        if (pos < text.length && text[pos] === ':') {
          pos++
          skipWs()
          if (pos >= text.length || text[pos] === ',' || text[pos] === '}') {
            val = null
            implicitEmpty = true
          } else {
            ;[val] = parseFlowValue()
          }
        } else if (pos < text.length && (text[pos] === ',' || text[pos] === '}')) {
          val = null
          implicitEmpty = true
        } else {
          throw new YamlError(lineAt(pos), 'did not find expected \':\', \',\' or \'}\'')
        }
        if (key === '<<') {
          merges.push([val, kline])
        } else {
          const mapKey = this._normalizeKey(key === null ? 'null' : key)
          if (map.has(mapKey)) {
            this.problems.push([kline, `duplicate key '${mapKey}' (first at line ${map.keyLines.get(mapKey)})`])
          }
          if (implicitEmpty) {
            this.problems.push([kline, `flow mapping key '${mapKey}' has no value (unquoted comma?)`])
          }
          map.set(mapKey, val)
          if (!map.keyLines.has(mapKey)) map.keyLines.set(mapKey, kline)
        }
        skipWs()
        if (pos >= text.length) throw new YamlError(lineAt(pos), 'did not find expected \',\' or \'}\'')
        if (text[pos] === ',') { pos++; continue }
        if (text[pos] === '}') {
          pos++
          for (const [src, ml] of merges) this._applyMerge(map, src, ml)
          return map
        }
        throw new YamlError(lineAt(pos), `did not find expected ',' or '}', got '${text[pos]}'`)
      }
    }

    const [result] = parseFlowValue()
    // Ensure nothing left on closing line except whitespace/comment
    const lineEnd = text.indexOf('\n', pos)
    const tail = stripInlineComment(text.slice(pos, lineEnd < 0 ? text.length : lineEnd)).trim()
    if (tail !== '') {
      throw new YamlError(lineAt(pos), `unexpected trailing content: ${tail}`)
    }
    this.idx = startIdx + countNewlines(text, pos) + 1
    return result
  }
}

// ---------------------------------------------------------------- Lua lexing

export function luaLex(text) {
  const strings = []
  const code = []
  const spans = []
  let i = 0
  const n = text.length
  let line = 1

  const longBracket = (pos) => {
    const m = /^\[(=*)\[/.exec(text.slice(pos, pos + 64))
    return m ? [m[1], m[0].length] : [null, 0]
  }

  while (i < n) {
    const c = text[i]
    if (c === '-' && text.startsWith('--', i)) {
      const [level, size] = longBracket(i + 2)
      let end
      if (level !== null) {
        const close = ']' + level + ']'
        end = text.indexOf(close, i + 2 + size)
        end = end < 0 ? n : end + close.length
      } else {
        end = text.indexOf('\n', i)
        end = end < 0 ? n : end
      }
      const chunk = text.slice(i, end)
      line += countNewlines(chunk)
      code.push(chunk.replace(/[^\n]/g, ' '))
      i = end
      continue
    }
    if (c === '[') {
      const [level, size] = longBracket(i)
      if (level !== null) {
        const close = ']' + level + ']'
        const found = text.indexOf(close, i + size)
        const end = found < 0 ? n : found
        const content = text.slice(i + size, end)
        strings.push([line, content])
        spans.push([i, end + close.length])
        const chunk = text.slice(i, end + close.length)
        line += countNewlines(chunk)
        code.push(chunk.replace(/[^\n]/g, ' '))
        i = end + close.length
        continue
      }
    }
    if (c === '"' || c === "'") {
      let j = i + 1
      let buf = ''
      while (j < n && text[j] !== c && text[j] !== '\n') {
        if (text[j] === '\\' && j + 1 < n) {
          buf += text.slice(j, j + 2)
          j += 2
          continue
        }
        buf += text[j]
        j++
      }
      strings.push([line, buf])
      spans.push([i, j + 1])
      code.push(' '.repeat(j + 1 - i))
      i = j + 1
      continue
    }
    if (c === '\n') line++
    code.push(c)
    i++
  }
  return [strings, code.join(''), spans]
}

function* sqlStatements(strings) {
  for (let idx = 0; idx < strings.length; idx++) {
    const [line, s] = strings[idx]
    const m = SQL_START_RE.exec(s)
    if (!m) continue
    if (m[0] === 'SELECT') {
      const window = strings.slice(idx, idx + 6).filter(([ln]) => ln - line <= 8).map(([, t]) => t).join(' ')
      if (!/\bFROM\b/.test(window)) continue
    }
    yield [line + countNewlines(s, m.index), s]
  }
}

function cteNames(strings) {
  const out = new Set()
  for (const [, s] of strings) {
    CTE_RE.lastIndex = 0
    let m
    while ((m = CTE_RE.exec(s)) !== null) {
      out.add(m[1].toLowerCase())
    }
  }
  return out
}

function* tableRefs(sql, ctes) {
  TABLE_REF_RE.lastIndex = 0
  let m
  while ((m = TABLE_REF_RE.exec(sql)) !== null) {
    const [, kw, name, call] = m
    if (call || SQL_WORDS.has(name.toUpperCase())) continue
    const before = sql.slice(Math.max(0, m.index - 60), m.index)
    if (kw === 'FROM') {
      if (/\bDISTINCT\s*$/.test(before)) continue
      if (/\b(?:EXTRACT|SUBSTRING|SUBSTR|TRIM|OVERLAY|POSITION)\s*\([^()]*$/.test(before)) continue
    }
    const low = name.toLowerCase()
    if (ctes.has(low) || SYSTEM_TABLES.has(low) || low.startsWith('pg_') || low.startsWith('json')) continue
    yield [m.index + m[0].indexOf(name, kw.length), name]
  }
}

// ---------------------------------------------------------------- module model

class Entry {
  constructor(ns, name, kind, data, yamlRel, line) {
    this.ns = ns
    this.name = name
    this.kind = kind
    this.data = data
    this.yamlRel = yamlRel
    this.line = line
    this.sourceRel = null
  }

  get id() {
    return `${this.ns}:${this.name}`
  }

  get location() {
    return srcFolder(this.sourceRel || this.yamlRel)
  }

  metaType() {
    const meta = yget(this.data, 'meta')
    return meta instanceof YMap ? yget(meta, 'type') : null
  }

  modules() {
    const mods = yget(this.data, 'modules')
    return Array.isArray(mods) ? mods.map(String) : []
  }

  *imports() {
    const imps = yget(this.data, 'imports')
    if (imps instanceof YMap) {
      for (const [alias, target] of imps.entries()) {
        if (typeof target === 'string') {
          yield [alias, target, lineOf(imps, alias)]
        }
      }
    }
  }
}

function tablePrefix(tables) {
  if (tables.size === 0) return null
  if (tables.size === 1) return [...tables][0] + '_'
  const prefix = commonPrefix([...tables])
  const cut = prefix.lastIndexOf('_')
  return cut > 0 ? prefix.slice(0, cut + 1) : null
}

function srcFolder(rel) {
  const parts = rel.split('/')
  return parts.slice(1, -1).join('/')
}

function topLayer(folder) {
  return folder ? folder.split('/')[0] : ''
}

function* findGroups(value) {
  if (value instanceof YMap) {
    for (const [k, v] of value.entries()) {
      if (k === 'groups' && v instanceof YList) {
        yield [v.filter(g => typeof g === 'string'), lineOf(value, k)]
      } else if (k === 'groups' && typeof v === 'string') {
        yield [[v], lineOf(value, k)]
      } else {
        yield* findGroups(v)
      }
    }
  } else if (value instanceof YList) {
    for (const v of value) yield* findGroups(v)
  }
}

export class Module {
  constructor(modulePath) {
    this.path = path.resolve(modulePath)
    this.name = path.basename(this.path)
    this.src = path.join(this.path, 'src')
    this.findings = []
    this.yamlDocs = new Map()
    this.entries = []
    this.luaFiles = []
    this.luaCache = new Map()
    this.rootNs = null
    this.namespaces = new Set()
    this.tables = new Set()
    this.tablePrefix = null
    this._load()
  }

  add(rule, rel, line, message) {
    this.findings.push(new Finding(rule, rel, line, message))
  }

  rel(absPath) {
    return toPosix(path.relative(this.path, absPath))
  }

  *_walk() {
    const visit = (dirPath) => {
      const entries = fs.readdirSync(dirPath, { withFileTypes: true }).sort((a, b) => cmpStr(a.name, b.name))
      const dirs = []
      const files = []
      for (const entry of entries) {
        if (entry.isDirectory()) {
          if (entry.name !== 'node_modules' && entry.name !== '.wippy') dirs.push(path.join(dirPath, entry.name))
        } else if (entry.isFile()) {
          files.push(entry.name)
        }
      }
      return { dirPath, dirs, files }
    }
    const stack = [this.src]
    while (stack.length > 0) {
      const current = stack.shift()
      const { dirPath, dirs, files } = visit(current)
      yield [dirPath, files]
      stack.unshift(...dirs)
    }
  }

  _load() {
    if (!isDir(this.src)) {
      throw new Error(`${this.path}: no src/ directory`)
    }
    const targets = []
    for (const [dirPath, filenames] of this._walk()) {
      for (const f of filenames) {
        const full = path.join(dirPath, f)
        if (f.endsWith('.yaml') || f.endsWith('.yml')) targets.push(full)
        else if (f.endsWith('.lua')) this.luaFiles.push(this.rel(full))
      }
    }
    const manifest = path.join(this.path, 'wippy.yaml')
    if (isFile(manifest)) targets.push(manifest)
    for (const full of targets) {
      const rel = this.rel(full)
      const parser = new StrictYaml()
      let doc
      try {
        doc = parser.load(fs.readFileSync(full, 'utf8'))
      } catch (exc) {
        if (exc instanceof YamlError) {
          this.add('S5', rel, exc.line, `YAML does not parse: ${exc.problem}`)
          continue
        }
        throw exc
      }
      for (const [line, msg] of parser.problems) {
        this.add('S5', rel, line, msg)
      }
      this.yamlDocs.set(rel, doc)
    }
    for (const [rel, doc] of this.yamlDocs.entries()) {
      if (!rel.startsWith('src/') || !(doc instanceof YMap)) continue
      const ns = yget(doc, 'namespace')
      const entries = yget(doc, 'entries')
      if (typeof ns === 'string') this.namespaces.add(ns)
      if (!(entries instanceof YList)) continue
      for (let idx = 0; idx < entries.length; idx++) {
        const e = entries[idx]
        if (!(e instanceof YMap)) continue
        const entry = new Entry(String(ns), String(yget(e, 'name')), String(yget(e, 'kind')), e, rel, entries.itemLines[idx] || e.line)
        const src = yget(e, 'source')
        if (typeof src === 'string' && src.startsWith('file://')) {
          const full = path.normalize(path.join(this.path, path.dirname(rel), src.slice('file://'.length)))
          entry.sourceRel = this.rel(full)
        }
        this.entries.push(entry)
        if (entry.kind === 'ns.definition' && rel === 'src/_index.yaml') {
          this.rootNs = entry.ns
        }
      }
    }
    if (this.rootNs === null) {
      const doc = this.yamlDocs.get('src/_index.yaml')
      if (doc instanceof YMap && typeof yget(doc, 'namespace') === 'string') {
        this.rootNs = yget(doc, 'namespace')
      }
    }
    this.byId = new Map(this.entries.map(e => [e.id, e]))
    this.migrationSources = new Set(this.luaFiles.filter(r => topLayer(srcFolder(r)) === 'migrations'))
    for (const e of this.entries) {
      if (e.metaType() === 'migration' && e.sourceRel && isFile(path.join(this.path, e.sourceRel))) {
        this.migrationSources.add(e.sourceRel)
      }
    }
    for (const rel of this.migrationSources) {
      for (const [, stmt] of this.lua(rel)[0]) {
        CREATE_TABLE_RE.lastIndex = 0
        let m
        while ((m = CREATE_TABLE_RE.exec(stmt)) !== null) this.tables.add(m[1].toLowerCase())
      }
    }
    this.tablePrefix = tablePrefix(this.tables)
    const manifestDoc = this.yamlDocs.get('wippy.yaml')
    this.component = null
    if (manifestDoc instanceof YMap && yget(manifestDoc, 'organization') && yget(manifestDoc, 'module')) {
      this.component = `${yget(manifestDoc, 'organization')}/${yget(manifestDoc, 'module')}`
    }
    this.dependencies = new Set()
    for (const e of this.entries) {
      if (e.kind === 'ns.dependency' && typeof yget(e.data, 'component') === 'string') {
        this.dependencies.add(yget(e.data, 'component'))
      }
    }
    this.publicGroups = new Set()
    for (const e of this.entries) {
      if (e.kind === 'security.policy') {
        for (const [groups] of findGroups(e.data)) {
          for (const g of groups) {
            if (g.includes(':') && this.own(g.split(':', 1)[0])) this.publicGroups.add(g)
          }
        }
      }
    }
    this.hasCommand = isDir(path.join(this.src, 'command')) ||
      [...this.namespaces].some(ns => this.layerOfNs(ns) === 'command')
    this.levels = new Map()
    for (const [level, folders] of LAYER_ORDER) {
      for (const folder of folders) this.levels.set(folder, level)
    }
    const modLayers = MODULE_RULES[this.rootNs]?.layers
    if (modLayers) {
      for (const [folder, level] of Object.entries(modLayers)) this.levels.set(folder, level)
    }
    const bindsMailTransport = this.entries.some(entry => {
      if (entry.kind !== 'contract.binding' || entry.ns !== this.rootNs) return false
      const contracts = yget(entry.data, 'contracts')
      if (!Array.isArray(contracts)) return false
      return contracts.some(b => b instanceof YMap && yget(b, 'contract') === 'kickside.mail:transport')
    })
    if (bindsMailTransport) this.levels.set('transport', TRANSPORT_LEVEL)
  }

  lua(rel) {
    if (!this.luaCache.has(rel)) {
      this.luaCache.set(rel, luaLex(fs.readFileSync(path.join(this.path, rel), 'utf8')))
    }
    return this.luaCache.get(rel)
  }

  own(ns) {
    return this.namespaces.has(ns)
  }

  layerOfNs(ns) {
    if (ns === this.rootNs) return ''
    if (this.rootNs && ns.startsWith(this.rootNs + '.')) {
      return ns.slice(this.rootNs.length + 1).split('.')[0]
    }
    return null
  }

  level(layer) {
    return this.levels.has(layer) ? this.levels.get(layer) : null
  }

  isTestFile(rel) {
    const base = path.posix.basename(rel)
    if (base.endsWith('_test.lua')) return true
    const parts = new Set(srcFolder(rel).split('/'))
    if (parts.has('test') || parts.has('tests')) return true
    return this.entries.some(e => e.sourceRel === rel && TEST_META_TYPES.has(e.metaType()))
  }

  requirementTargets() {
    const out = new Map()
    for (const e of this.entries) {
      if (e.kind !== 'ns.requirement') continue
      const targets = yget(e.data, 'targets')
      if (!Array.isArray(targets)) continue
      for (const t of targets) {
        if (t instanceof YMap && typeof yget(t, 'entry') === 'string') {
          const entryId = yget(t, 'entry')
          if (!out.has(entryId)) out.set(entryId, new Set())
          out.get(entryId).add(String(yget(t, 'path') ?? '').replace(' +=', '').trim())
        }
      }
    }
    return out
  }
}

// ---------------------------------------------------------------- platform index (S17)

class PlatformEntry {
  constructor(module, root, entry) {
    const meta = yget(entry.data, 'meta') instanceof YMap ? yget(entry.data, 'meta') : new YMap()
    this.id = entry.id
    this.kind = entry.kind
    this.module = module
    this.private = yget(meta, 'private') === true
    this.serviceOnly = yget(meta, 'service_only') === true
    this.intent = yget(meta, 'intent')
    this.file = toPosix(path.relative(root, path.join(module.path, entry.yamlRel)))
    this.line = entry.line
    const rel = entry.ns.startsWith(module.rootNs + '.') ? entry.ns.slice(module.rootNs.length + 1).split('.') : []
    this.segment = rel.find(seg => PRIVATE_SEGMENTS.has(seg)) || null
    this.handlerOf = null
    this.defaultBinding = false
    this.componentKind = false
    this.publishedPort = false
    if (entry.kind === 'library.lua' && entry.ns === module.rootNs && PUBLIC_NAMES.has(entry.name)) {
      this.role = 'public library'
    } else if (entry.kind === 'library.lua') {
      this.role = 'library'
    } else if (entry.kind === 'security.policy') {
      this.role = this.intent === 'module_access' ? 'module_access policy' : 'policy'
    } else if (entry.kind === 'http.endpoint') {
      this.role = 'endpoint'
    } else if (yget(meta, 'type') === 'kickside.settings:definition') {
      this.role = 'setting'
    } else if (entry.kind === 'function.lua' && rel.includes('binding')) {
      this.role = 'binding function'
    } else {
      this.role = entry.kind
    }
  }

  get where() {
    return `${this.file}:${this.line}`
  }

  // The binding an automation port publishes.
  get portBinding() {
    const entry = this.module.byId.get(this.id)
    const meta = yget(entry.data, 'meta')
    if (!(meta instanceof YMap) || yget(meta, 'type') !== 'kickside.automation.port') return null
    return yget(entry.data, 'binding')
  }
}

export class Platform {
  constructor(roots) {
    this.modules = []
    this.entries = new Map()
    this.nsOwner = new Map()
    for (const rootRaw of roots) {
      const root = path.resolve(rootRaw)
      const stack = [root]
      while (stack.length > 0) {
        const dirPath = stack.shift()
        if (isFile(path.join(dirPath, 'src', '_index.yaml'))) {
          this._index(new Module(dirPath), root)
          continue
        }
        let children
        try {
          children = fs.readdirSync(dirPath, { withFileTypes: true }).sort((a, b) => cmpStr(a.name, b.name))
        } catch {
          continue
        }
        const sub = []
        for (const c of children) {
          if (c.isDirectory() && c.name !== 'node_modules' && c.name !== '.wippy' && c.name !== '.git') {
            sub.push(path.join(dirPath, c.name))
          }
        }
        stack.unshift(...sub)
      }
    }
    for (const pe of this.entries.values()) {
      if (pe.kind === 'contract.binding') this._bind(pe)
      if (pe.portBinding !== null) {
        const binding = this.entries.get(pe.portBinding)
        if (binding && binding.module === pe.module) binding.publishedPort = true
      }
    }
  }

  _index(module, root) {
    if (!module.rootNs) return
    this.modules.push(module)
    for (const ns of module.namespaces) {
      if (!this.nsOwner.has(ns)) this.nsOwner.set(ns, module)
    }
    for (const e of module.entries) {
      if (!this.entries.has(e.id)) this.entries.set(e.id, new PlatformEntry(module, root, e))
    }
    for (const e of module.entries) {
      if (e.kind === 'http.endpoint' && typeof yget(e.data, 'func') === 'string') {
        this._handler(e.ns, yget(e.data, 'func'), `endpoint ${e.id}`)
      }
    }
  }

  _bind(pe) {
    const entry = pe.module.byId.get(pe.id)
    const contracts = yget(entry.data, 'contracts')
    if (!(contracts instanceof YList)) return
    for (const item of contracts) {
      if (!(item instanceof YMap)) continue
      if (yget(item, 'default') === true) pe.defaultBinding = true
      if (yget(item, 'contract') === 'kickside.contract:component') pe.componentKind = true
      const methods = yget(item, 'methods')
      if (methods instanceof YMap) {
        for (const [method, func] of methods.entries()) {
          if (typeof func === 'string') this._handler(entry.ns, func, `${pe.id} method ${method}`)
        }
      }
    }
  }

  _handler(ns, func, owner) {
    const id = func.includes(':') ? func : `${ns}:${func}`
    const target = this.entries.get(id)
    if (target && target.kind === 'function.lua' && target.handlerOf === null) {
      target.handlerOf = owner
    }
  }

  // Whether a published port's binding maps a method to this function.
  publishesHandler(ref) {
    const pe = this.entries.get(ref)
    if (!pe || pe.private || pe.handlerOf === null) return false
    const binding = this.entries.get(pe.handlerOf.split(' ')[0])
    return Boolean(binding && binding.publishedPort)
  }

  owner(ns) {
    if (this.nsOwner.has(ns)) return this.nsOwner.get(ns)
    let best = null
    for (const p of this.modules) {
      if (ns.startsWith(p.rootNs + '.')) {
        if (!best || p.rootNs.length > best.rootNs.length) best = p
      }
    }
    return best
  }

  resolve(ref) {
    if (this.entries.has(ref)) return this.entries.get(ref)
    const idx = ref.indexOf(':')
    const ns = ref.slice(0, idx)
    const name = ref.slice(idx + 1)
    if (name.includes('.')) return this.entries.get(`${ns}:${name.split('.')[0]}`) || null
    return null
  }
}

function platformAllowlisted(ref, pe) {
  const ns = ref.slice(0, ref.indexOf(':'))
  return PLATFORM_PUBLIC.has(ref) || (pe !== null && PLATFORM_PUBLIC.has(pe.id)) || PLATFORM_PUBLIC.has(`${ns}:*`)
}

export function platformPrivate(platform, ref, asResource) {
  const idx = ref.indexOf(':')
  const ns = ref.slice(0, idx)
  const owner = platform.owner(ns)
  if (!owner) return null
  const pe = platform.resolve(ref)
  if (!pe) {
    const rel = ns.startsWith(owner.rootNs + '.') ? ns.slice(owner.rootNs.length + 1).split('.') : []
    const seg = rel.find(s => PRIVATE_SEGMENTS.has(s))
    if (seg && !platformAllowlisted(ref, null)) {
      return `namespace ${ns} is ${owner.name}'s private '${seg}' namespace (no such entry declared)`
    }
    return null
  }
  if (pe.private) return `${pe.kind} ${pe.id} is meta.private: true (${pe.where})`
  if (platformAllowlisted(ref, pe)) return null
  if (pe.serviceOnly) return `${pe.kind} ${pe.id} is meta.service_only: true (${pe.where})`
  if (pe.kind === 'security.policy' && pe.id.slice(pe.id.indexOf(':') + 1) === 'module_runtime') {
    return `${pe.id} is ${owner.name}'s runtime policy, included by its module_access (rulebook I2) (${pe.where})`
  }
  if (pe.segment) return `${pe.role} ${pe.id} sits in ${owner.name}'s private '${pe.segment}' namespace (${pe.where})`
  if (pe.role === 'binding function') return `${pe.id} is a function in ${owner.name}'s binding namespace (${pe.where})`
  if (pe.handlerOf) return `function ${pe.id} is the handler of ${pe.handlerOf} (${pe.where})`
  if (pe.kind === 'contract.binding' && !(pe.defaultBinding || pe.componentKind || pe.publishedPort)) {
    return `contract binding ${pe.id} is neither a contract's default binding, a component kind nor a published port (${pe.where})`
  }
  if (pe.kind === 'http.endpoint' && asResource) {
    return `HTTP endpoint ${pe.id} of ${owner.name} used as a policy resource (${pe.where})`
  }
  return null
}

// ---------------------------------------------------------------- rules

function checkS1(m) {
  for (const e of m.entries) {
    if (e.modules().includes('sql') && !SQL_LAYERS.has(topLayer(e.location))) {
      m.add('S1', e.yamlRel, lineOf(e.data, 'modules'), `${e.id} lists the sql module outside persist/migrations`)
    }
  }
  for (const rel of m.luaFiles) {
    if (SQL_LAYERS.has(topLayer(srcFolder(rel)))) continue
    const [strings, code] = m.lua(rel)
    for (const [line, s] of sqlStatements(strings)) {
      const stmt = SQL_START_RE.exec(s)[0].split(/\s+/)[0]
      m.add('S1', rel, line, `SQL statement (${stmt}) outside persist/migrations`)
    }
    SQL_BUILDER_RE.lastIndex = 0
    let mt
    while ((mt = SQL_BUILDER_RE.exec(code)) !== null) {
      m.add('S1', rel, lineno(code, mt.index), 'sql.builder query outside persist/migrations')
    }
  }
}

function* importEdges(m) {
  for (const e of m.entries) {
    for (const [, target, line] of e.imports()) {
      const idx = target.indexOf(':')
      if (idx < 0) continue
      const ns = target.slice(0, idx)
      const name = target.slice(idx + 1)
      if (m.own(ns)) yield [e.ns, ns, name, e, line]
    }
  }
}

function tarjan(graph) {
  const index = new Map()
  const low = new Map()
  const stack = []
  const onStack = new Set()
  const out = []
  let counter = 0
  const nodes = new Set(graph.keys())
  for (const bs of graph.values()) {
    for (const b of bs) nodes.add(b)
  }

  const strong = (start) => {
    const work = [[start, [...(graph.get(start) || [])].sort(cmpStr), 0]]
    index.set(start, counter)
    low.set(start, counter)
    counter++
    stack.push(start)
    onStack.add(start)
    while (work.length > 0) {
      const top = work[work.length - 1]
      const [node, neighbors] = top
      let advanced = false
      while (top[2] < neighbors.length) {
        const w = neighbors[top[2]++]
        if (!index.has(w)) {
          index.set(w, counter)
          low.set(w, counter)
          counter++
          stack.push(w)
          onStack.add(w)
          work.push([w, [...(graph.get(w) || [])].sort(cmpStr), 0])
          advanced = true
          break
        }
        if (onStack.has(w)) {
          low.set(node, Math.min(low.get(node), index.get(w)))
        }
      }
      if (advanced) continue
      work.pop()
      if (work.length > 0) {
        const parent = work[work.length - 1][0]
        low.set(parent, Math.min(low.get(parent), low.get(node)))
      }
      if (low.get(node) === index.get(node)) {
        const comp = new Set()
        while (true) {
          const w = stack.pop()
          onStack.delete(w)
          comp.add(w)
          if (w === node) break
        }
        out.push(comp)
      }
    }
  }

  for (const v of [...nodes].sort(cmpStr)) {
    if (!index.has(v)) strong(v)
  }
  return out
}

function checkS2(m) {
  const node = (ns, name) => ns === m.rootNs ? `${ns}:${name}` : ns
  const graph = new Map()
  const edgeLine = new Map()
  for (const [srcNs, dstNs, dstName, e, line] of importEdges(m)) {
    const a = node(srcNs, e.name)
    const b = node(dstNs, dstName)
    if (a !== b) {
      if (!graph.has(a)) graph.set(a, new Set())
      graph.get(a).add(b)
      const ek = `${a}\0${b}`
      if (!edgeLine.has(ek)) edgeLine.set(ek, [e.yamlRel, line])
    }
    const sl = m.layerOfNs(srcNs)
    const dl = m.layerOfNs(dstNs)
    if (srcNs === dstNs || sl === null || dl === null || sl === dl) continue
    const ls = m.level(sl)
    const ld = m.level(dl)
    if (ld === TRANSPORT_LEVEL) {
      m.add('S2', e.yamlRel, line, `${e.id} imports transport namespace ${dstNs}:${dstName}`)
    } else if (sl === 'domain' && dl === '' && dstName !== 'types') {
      m.add('S2', e.yamlRel, line, `domain entry ${e.id} imports root ${dstNs}:${dstName} (domain imports only root types)`)
    } else if (ls && ld && LEVEL_RANK[ls] < LEVEL_RANK[ld]) {
      m.add('S2', e.yamlRel, line, `upward import: ${sl || 'root'} entry ${e.id} imports ${dl || 'root'} ${dstNs}:${dstName}`)
    }
  }
  for (const scc of tarjan(graph)) {
    if (scc.size < 2) continue
    const members = [...scc].sort(cmpStr)
    let best = null
    for (const a of scc) {
      for (const b of graph.get(a) || []) {
        if (!scc.has(b)) continue
        const pair = edgeLine.get(`${a}\0${b}`)
        if (!best || cmpStr(pair[0], best[0]) < 0 || (pair[0] === best[0] && pair[1] < best[1])) {
          best = pair
        }
      }
    }
    m.add('S2', best[0], best[1], `import cycle among ${members.length} nodes: ${members.join(', ')}`)
  }
}

function checkS3(m) {
  for (const rel of m.luaFiles) {
    if (srcFolder(rel) === '' && !ROOT_LUA_ALLOWED.has(path.posix.basename(rel))) {
      m.add('S3', rel, 1, 'Lua file directly in src/ (only client.lua and types.lua belong there)')
    }
  }
}

function checkS4(m) {
  const seenFolders = new Set()
  for (const [dirPath, filenames] of m._walk()) {
    const relDir = m.rel(dirPath)
    const hasLua = filenames.some(f => f.endsWith('.lua'))
    const hasEntries = filenames.some(f => {
      if (!f.endsWith('.yaml') && !f.endsWith('.yml')) return false
      const doc = m.yamlDocs.get(`${relDir}/${f}`)
      return doc instanceof YMap && yhas(doc, 'entries')
    })
    const folder = srcFolder(`${relDir}/_index.yaml`).split('/')[0]
    const rules = MODULE_RULES[m.rootNs] || {}
    const allowedFolders = new Set([...LAYOUT_FOLDERS, ...m.levels.keys(), ...(rules.folders || [])])
    if (folder && filenames.length > 0 && !allowedFolders.has(folder)) {
      if (!seenFolders.has(folder)) {
        seenFolders.add(folder)
        m.add('S4', `${relDir}/${[...filenames].sort(cmpStr)[0]}`, 1, `folder src/${folder}/ is not part of the module layout`)
      }
    }
    if ((hasLua || hasEntries) && !filenames.includes('_index.yaml')) {
      const first = filenames.find(f => f.endsWith('.lua') || f.endsWith('.yaml') || f.endsWith('.yml'))
      m.add('S4', `${relDir}/${first}`, 1, `folder ${relDir}/ holds Lua or entries but has no _index.yaml`)
    }
  }
  for (const [rel, doc] of m.yamlDocs.entries()) {
    if (!rel.startsWith('src/') || !(doc instanceof YMap)) continue
    if (yhas(doc, 'entries') && path.posix.basename(rel) !== '_index.yaml') {
      m.add('S4', rel, lineOf(doc, 'entries'), 'entry file other than _index.yaml')
    }
    const ns = yget(doc, 'namespace')
    if (yhas(doc, 'entries') && m.rootNs) {
      const folder = srcFolder(rel)
      const expected = m.rootNs + (folder ? '.' + folder.replaceAll('/', '.') : '')
      if (ns !== expected) {
        m.add('S4', rel, lineOf(doc, 'namespace'), `namespace '${ns}' should be '${expected}'`)
      }
    }
  }
}

function checkS5(m) {
  const registered = new Map()
  for (const e of m.entries) {
    const src = yget(e.data, 'source')
    if (typeof src !== 'string' || !src.startsWith('file://')) continue
    const line = lineOf(e.data, 'source')
    const p = src.slice('file://'.length)
    const full = path.join(m.path, e.sourceRel)
    if (!isFile(full)) {
      m.add('S5', e.yamlRel, line, `${e.id} source ${src} does not exist`)
    }
    if (p.split('/').includes('..')) {
      m.add('S5', e.yamlRel, line, `${e.id} source ${src} leaves its folder`)
    } else if (p.replace(/^\.\//, '').includes('/')) {
      m.add('S5', e.yamlRel, line, `${e.id} source ${src} reaches into a subfolder`)
    }
    if (!registered.has(e.sourceRel)) registered.set(e.sourceRel, [])
    registered.get(e.sourceRel).push(e)
  }
  for (const rel of m.luaFiles) {
    const entries = registered.get(rel)
    if (!entries || entries.length === 0) {
      m.add('S5', rel, 1, 'Lua file is not registered by any entry')
      continue
    }
    const nss = [...new Set(entries.map(e => e.ns))].sort(cmpStr)
    if (nss.length > 1) {
      const first = entries[0]
      m.add('S5', first.yamlRel, lineOf(first.data, 'source'), `${rel} registered under ${nss.length} namespaces: ${nss.join(', ')}`)
    }
  }
}

function owningPeer(ns, peers) {
  for (const peer of peers) {
    if (peer.own(ns)) return peer
  }
  let best = null
  for (const p of peers) {
    if (p.rootNs && (ns === p.rootNs || ns.startsWith(p.rootNs + '.'))) {
      if (!best || p.rootNs.length > best.rootNs.length) best = p
    }
  }
  return best
}

function publishedEvent(owner, ref, entry) {
  const meta = yget(entry.data, 'meta')
  if (!(meta instanceof YMap) || !String(yget(meta, 'type') ?? '').endsWith('threads.event')) return false
  for (const e of owner.byId.values()) {
    if (e.data instanceof YMap && yget(e.data, 'event') === ref) return true
  }
  return false
}

function bindable(entry) {
  if (!entry || entry.kind !== 'registry.entry') return false
  const meta = yget(entry.data, 'meta')
  return meta instanceof YMap && BINDABLE_TYPES.has(yget(meta, 'type'))
}

export function foreignPrivate(m, ref, peers, key = null) {
  const idx = ref.indexOf(':')
  const ns = ref.slice(0, idx)
  const name = ref.slice(idx + 1)
  if (m.own(ns) || (OVERLAY_NAMESPACES[m.rootNs] && Object.hasOwn(OVERLAY_NAMESPACES[m.rootNs], ns))) {
    return null
  }
  const owner = owningPeer(ns, peers)
  if (owner) {
    const entry = owner.byId.get(ref) || null
    const publicLibs = MODULE_RULES[owner.rootNs]?.public_libraries
    if (publicLibs && publicLibs.has(ref) && entry && entry.kind === 'library.lua') {
      const meta = yget(entry.data, 'meta')
      if (!(meta instanceof YMap) || !yget(meta, 'private')) return null
    }
    if (MODULE_RULES[owner.rootNs]?.public_files?.has(ref) && entry && entry.kind === 'fs.directory') return null
    if (ns === owner.rootNs) {
      if (PUBLIC_NAMES.has(name) || (entry && entry.kind === 'contract.definition') || bindable(entry)) {
        return null
      }
      return `${owner.name} root entry ${ref} is not its contract, client, types or a bindable declaration`
    }
    if (entry && publishedEvent(owner, ref, entry)) return null
    if (owner.publicGroups.has(ref)) {
      if (key === 'groups') return null
      return `public policy group of ${owner.name} referenced outside a groups list`
    }
    return `private namespace ${ns} of ${owner.name}`
  }
  if (m.rootNs && ns.startsWith(m.rootNs + '.')) {
    return `namespace ${ns} is under this module's root but not declared by it`
  }
  const segs = ns.split('.')
  const hit = segs.slice(2).filter(s => PRIVATE_SEGMENTS.has(s))
  if (hit.length > 0) {
    return `private namespace ${ns} of another module (segment '${hit[0]}')`
  }
  return null
}

function dependents(m, peers) {
  return peers.filter(p => m.component && p.dependencies.has(m.component))
}

function settingsTabEndpoint(m, entry, ref, line, key, peers) {
  const meta = yget(entry.data, 'meta')
  if (
    entry.kind !== 'registry.entry' || !(meta instanceof YMap) ||
    yget(meta, 'type') !== 'ui.settings_tab' || key !== 'access' ||
    yget(entry.data, 'access') !== ref || line !== lineOf(entry.data, 'access')
  ) {
    return false
  }
  const owner = owningPeer(ref.slice(0, ref.indexOf(':')), peers)
  if (!owner || !m.dependencies.has(owner.component)) return false
  const target = owner.byId.get(ref)
  if (!target || target.kind !== 'http.endpoint') return false
  const tmeta = yget(target.data, 'meta')
  return !(tmeta instanceof YMap) || !yget(tmeta, 'private')
}

function pimEventPortBinding(m, entry, ref, line, key, peers) {
  if (
    ref !== 'kickside.pim.binding:catalog' || key !== 'binding' ||
    entry.kind !== 'registry.entry' || entry.metaType() !== 'kickside.automation.port' ||
    yget(entry.data, 'binding') !== ref || line !== lineOf(entry.data, 'binding')
  ) {
    return false
  }
  const owner = owningPeer('kickside.pim.binding', peers)
  if (!owner || !m.dependencies.has(owner.component) || !owner.byId.has(ref)) return false
  const eventId = yget(entry.data, 'event')
  const event = typeof eventId === 'string' ? m.byId.get(eventId) : null
  return event !== null && event !== undefined && event.kind === 'registry.entry' && event.metaType() === 'kickside.core.threads.event'
}

function checkS6(m, peers, platform = null) {
  const seen = new Set()
  const named = dependents(m, peers)

  const report = (rel, line, ref, reason, where) => {
    const key = `${rel}\0${line}\0${ref}`
    if (!seen.has(key)) {
      seen.add(key)
      m.add('S6', rel, line, `${where} ${ref}: ${reason}`)
    }
  }

  const checkRef = (rel, line, ref, key, where) => {
    const ns = ref.slice(0, ref.indexOf(':'))
    const owner = owningPeer(ns, peers)
    if (owner && named.includes(owner)) return
    if (!owner && platform && platform.owner(ns)) return
    const reason = foreignPrivate(m, ref, peers, key)
    if (reason) report(rel, line, ref, reason, where)
  }

  for (const e of m.entries) {
    if (e.kind === 'ns.requirement') {
      const targets = yget(e.data, 'targets')
      if (targets instanceof YList) {
        for (const t of targets) {
          if (t instanceof YMap && typeof yget(t, 'entry') === 'string' && yget(t, 'entry').includes(':')) {
            const targetEntry = yget(t, 'entry')
            const ns = targetEntry.slice(0, targetEntry.indexOf(':'))
            if (!m.own(ns)) {
              const owner = owningPeer(ns, peers)
              const whose = owner ? owner.name : 'another module'
              report(e.yamlRel, lineOf(t, 'entry'), targetEntry, `requirement ${e.id} targets an entry of ${whose}`, 'requirement target')
            }
          }
        }
      }
    }
    for (const [s, line, key] of walkStrings(e.data)) {
      if (PROSE_KEYS.has(key)) continue
      if (pimEventPortBinding(m, e, s, line, key, peers)) continue
      if (REF_RE.test(s) && !settingsTabEndpoint(m, e, s, line, key, peers)) {
        checkRef(e.yamlRel, line, s, key, 'reference')
      }
    }
  }

  const peerTables = new Map()
  for (const peer of peers) {
    for (const t of peer.tables) {
      if (!peerTables.has(t)) peerTables.set(t, peer.name)
    }
  }
  const ctes = new Set()
  for (const rel of m.luaFiles) {
    for (const c of cteNames(m.lua(rel)[0])) ctes.add(c)
  }
  for (const rel of m.luaFiles) {
    const [strings] = m.lua(rel)
    for (const [line, s] of strings) {
      if (REF_RE.test(s)) checkRef(rel, line, s, null, 'string reference')
    }
    for (const [line, s] of strings) {
      if (!SQL_START_RE.test(s) && !/\b(?:FROM|JOIN)\b/.test(s)) continue
      for (const [off, table] of tableRefs(s, ctes)) {
        const low = table.toLowerCase()
        const tline = line + countNewlines(s, off)
        if (m.tables.has(low)) continue
        if (peerTables.has(low)) {
          report(rel, tline, table, `table owned by ${peerTables.get(low)}`, 'SQL table')
        } else if (m.tablePrefix && !low.startsWith(m.tablePrefix)) {
          report(rel, tline, table, 'table not created by this module\'s migrations', 'SQL table')
        } else if (m.tables.size === 0) {
          report(rel, tline, table, 'module has no migrations that create it', 'SQL table')
        }
      }
    }
  }
}

function checkS7(m, peers, platform = null) {
  const targets = m.requirementTargets()
  for (const e of m.entries) {
    const paths = targets.get(e.id) || new Set()
    if (HOST_KINDS.has(e.kind)) {
      m.add('S7', e.yamlRel, e.line, `${e.id} declares a host resource (${e.kind}) in module source`)
    }
    if (e.kind === 'http.endpoint' && !paths.has('.meta.router')) {
      m.add('S7', e.yamlRel, e.line, `endpoint ${e.id} router is not supplied by an ns.requirement`)
    }
    if (e.kind === 'http.static' && !paths.has('.meta.server')) {
      m.add('S7', e.yamlRel, e.line, `static ${e.id} server is not supplied by an ns.requirement`)
    }
    if (e.metaType() === 'migration' && !paths.has('.meta.target_db')) {
      m.add('S7', e.yamlRel, e.line, `migration ${e.id} target_db is not supplied by an ns.requirement`)
    }
    if (e.kind === 'process.service' && !paths.has('.host')) {
      m.add('S7', e.yamlRel, lineOf(e.data, 'host'), `process service ${e.id} host is not supplied by an ns.requirement`)
    }
    for (const [groups, line] of findGroups(e.data)) {
      for (const g of groups) {
        if (!g.includes(':')) continue
        const ns = g.slice(0, g.indexOf(':'))
        if (m.own(ns) || ns.startsWith('wippy.') || ns === 'app' || ns.startsWith('app.')) continue
        if (owningPeer(ns, peers)) continue
        const owner = platform ? platform.owner(ns) : null
        if (owner) {
          if (!owner.publicGroups.has(g)) {
            m.add('S7', e.yamlRel, line, `${e.id} names platform group ${g}, which no policy of ${owner.name} publishes`)
          }
          continue
        }
        m.add('S7', e.yamlRel, line, `${e.id} names host security group ${g} in source`)
      }
    }
  }
}

function checkS8(m) {
  for (const e of m.entries) {
    if (topLayer(e.location) !== 'domain') continue
    const bad = [...new Set(e.modules().filter(mod => DOMAIN_FORBIDDEN_MODULES.has(mod)))].sort(cmpStr)
    if (bad.length > 0) {
      m.add('S8', e.yamlRel, lineOf(e.data, 'modules'), `domain entry ${e.id} lists modules ${bad.join(', ')}`)
    }
    for (const [, target, line] of e.imports()) {
      const idx = target.indexOf(':')
      if (idx >= 0 && !m.own(target.slice(0, idx)) && target.slice(idx + 1) === 'client') {
        m.add('S8', e.yamlRel, line, `domain entry ${e.id} imports contract client ${target}`)
      }
    }
  }
}

function checkS9(m) {
  if (!m.hasCommand) return
  for (const [srcNs, dstNs, dstName, e, line] of importEdges(m)) {
    if (S9_TRANSPORT.has(m.layerOfNs(srcNs)) && m.layerOfNs(dstNs) === 'persist') {
      m.add('S9', e.yamlRel, line, `${e.id} imports persist ${dstNs}:${dstName}`)
    }
  }
}

function checkS10(m, greenfield) {
  if (!greenfield.has(m.name) && !greenfield.has(m.rootNs)) return
  const migs = m.entries.filter(e => e.metaType() === 'migration')
  const registered = new Set(migs.map(e => e.sourceRel))
  const files = m.luaFiles.filter(r => topLayer(srcFolder(r)) === 'migrations' && !registered.has(r))
  const total = migs.length + files.length
  if (total > 1) {
    const names = [...migs.map(e => e.id), ...files]
    const anchor = migs.length > 1 ? migs[1] : null
    const rel = anchor ? anchor.yamlRel : files[0]
    const line = anchor ? anchor.line : 1
    m.add('S10', rel, line, `greenfield module has ${total} migrations: ${names.join(', ')}`)
  }
}

function checkS11(m) {
  if (!m.hasCommand) return
  for (const [srcNs, dstNs, dstName, e, line] of importEdges(m)) {
    const sl = m.layerOfNs(srcNs)
    const dl = m.layerOfNs(dstNs)
    if (!S9_TRANSPORT.has(sl) || dl === null || dl === sl) continue
    if (dl === '' && PUBLIC_NAMES.has(dstName)) continue
    if (dl === 'persist' || m.level(dl) === TRANSPORT_LEVEL) continue
    m.add('S11', e.yamlRel, line, `${e.id} imports ${dl || 'root'} ${dstNs}:${dstName}; transport reaches logic through ${m.rootNs}:client`)
  }
}

function ownCallsOnly(m, e) {
  if (!e.sourceRel || !isFile(path.join(m.path, e.sourceRel))) return false
  const refs = m.lua(e.sourceRel)[0].map(([, s]) => s).filter(s => REF_RE.test(s))
  return refs.length > 0 && refs.every(r => m.own(r.slice(0, r.indexOf(':'))))
}

function checkS12(m) {
  for (const e of m.entries) {
    if (topLayer(e.location) !== 'persist') continue
    let bad = new Set(e.modules().filter(mod => PERSIST_FORBIDDEN_MODULES.has(mod)))
    if (bad.size === 1 && bad.has('funcs') && e.metaType() === 'projection.worker' && ownCallsOnly(m, e)) {
      bad = new Set()
    }
    if (bad.size > 0) {
      m.add('S12', e.yamlRel, lineOf(e.data, 'modules'), `persist entry ${e.id} lists modules ${[...bad].sort(cmpStr).join(', ')}`)
    }
    for (const [, target, line] of e.imports()) {
      const idx = target.indexOf(':')
      if (idx >= 0 && !m.own(target.slice(0, idx)) && target.slice(idx + 1) === 'client') {
        m.add('S12', e.yamlRel, line, `persist entry ${e.id} imports contract client ${target}`)
      }
    }
  }
}

function checkS13(m, peers) {
  const named = dependents(m, peers)
  if (named.length === 0) return
  const nsList = named.filter(p => p.rootNs).map(p => escapeRegExp(p.rootNs))
  const pattern = new RegExp(`(?<![\\w.])(${nsList.join('|')})(?:[.:][\\w.-]+)?(?![\\w])`, 'g')
  const owner = new Map(named.map(p => [p.rootNs, p.name]))
  const seen = new Set()

  const scan = (rel, line, s) => {
    pattern.lastIndex = 0
    let mt
    while ((mt = pattern.exec(s)) !== null) {
      const key = `${rel}\0${line}\0${mt[0]}`
      if (!seen.has(key)) {
        seen.add(key)
        m.add('S13', rel, line, `names ${mt[0]} of dependent module ${owner.get(mt[1])}`)
      }
    }
  }

  for (const [rel, doc] of m.yamlDocs.entries()) {
    if (rel.startsWith('src/')) {
      for (const [s, line, key] of walkStrings(doc)) {
        if (!PROSE_KEYS.has(key)) scan(rel, line, s)
      }
    }
  }
  for (const rel of m.luaFiles) {
    for (const [line, s] of m.lua(rel)[0]) scan(rel, line, s)
  }
}

function identityPolicy(m, e, meta, rule, actions) {
  const producers = asList(yget(meta, 'producers'))
  return (
    yget(rule, 'effect') === 'allow' &&
    yget(meta, 'private') === true &&
    yget(meta, 'service_only') === true &&
    actions.length > 0 &&
    actions.every(a => IDENTITY_ACTIONS.has(a)) &&
    asList(yget(e.data, 'groups')).length === 0 &&
    producers.length > 0 &&
    producers.every(p => typeof p === 'string' && REF_RE.test(p) && m.own(p.slice(0, p.indexOf(':'))))
  )
}

function* resourceItems(rule, key = 'resources') {
  const res = yget(rule, key)
  if (typeof res === 'string') {
    yield [res, lineOf(rule, key)]
  } else if (res instanceof YList) {
    for (let i = 0; i < res.length; i++) {
      if (typeof res[i] === 'string') yield [res[i], res.itemLines[i] || res.line]
    }
  }
}

function checkRequirementPolicyResources(m) {
  for (const requirement of m.entries) {
    if (requirement.kind !== 'ns.requirement') continue
    const targets = yget(requirement.data, 'targets')
    if (!(targets instanceof YList)) continue
    for (const target of targets) {
      if (!(target instanceof YMap)) continue
      let p = yget(target, 'path')
      if (typeof p !== 'string') continue
      p = p.trim()
      if (p.endsWith('+=')) p = p.slice(0, -2)
      p = p.trimEnd()
      if (p.startsWith('.')) p = p.slice(1)
      if (p.startsWith('data.')) p = p.slice(5)
      if (p !== 'policy.resources') continue
      const entryId = yget(target, 'entry')
      if (typeof entryId !== 'string') continue
      const policyId = entryId.includes(':') ? entryId : `${requirement.ns}:${entryId}`
      const policy = m.byId.get(policyId)
      if (!policy || policy.kind !== 'security.policy') continue
      const rule = yget(policy.data, 'policy')
      const actions = rule instanceof YMap ? yget(rule, 'actions') : null
      const ownHttp = m.own(requirement.ns) && m.own(policy.ns) && (
        actions === 'http_client.request' ||
        (Array.isArray(actions) && actions.length === 1 && actions[0] === 'http_client.request')
      )
      for (const [resource, line] of resourceItems(requirement.data, 'default')) {
        if (resource.includes('*') && !(ownHttp && HTTP_URL_PREFIX.test(resource))) {
          m.add('S14', requirement.yamlRel, line, `requirement ${requirement.id} resource ${resource} is not an exact id for policy ${policy.id}`)
        }
      }
    }
  }
}

export function checkS14(m) {
  checkRequirementPolicyResources(m)
  const overlayNamespaces = OVERLAY_NAMESPACES[m.rootNs] || {}
  const access = m.entries.filter(e => {
    if (e.kind !== 'security.policy') return false
    const meta = yget(e.data, 'meta')
    return meta instanceof YMap && yget(meta, 'intent') === 'module_access'
  })
  const includes = new Set()
  for (const e of access) {
    for (const inc of asList(yget(yget(e.data, 'meta'), 'includes'))) includes.add(inc)
  }
  for (const e of m.entries) {
    if (e.kind !== 'security.policy') continue
    const meta = yget(e.data, 'meta') instanceof YMap ? yget(e.data, 'meta') : new YMap()
    const rawRules = yget(e.data, 'policy')
    const rules = rawRules instanceof YList ? rawRules : [rawRules]
    for (const rule of rules) {
      if (!(rule instanceof YMap)) continue
      const actions = asList(yget(rule, 'actions'))
      const conditions = yget(rule, 'conditions') instanceof YList ? yget(rule, 'conditions') : []
      let allowedActions = null
      if (access.includes(e)) allowedActions = MODULE_ACCESS_ACTIONS
      else if (includes.has(e.id) && yget(meta, 'private') === true) allowedActions = RUNTIME_ACTIONS

      let exactConditions = conditions.length > 0
      for (const c of conditions) {
        const op = c instanceof YMap ? yget(c, 'operator') : null
        const value = c instanceof YMap ? yget(c, 'value') : null
        if (!EXACT_OPERATORS.has(op)) {
          m.add('S14', e.yamlRel, lineOf(c, 'operator'), `policy ${e.id} condition operator ${op} is not an exact match`)
          exactConditions = false
        } else if (!(typeof value === 'string' && REF_RE.test(value) && m.own(value.slice(0, value.indexOf(':'))))) {
          exactConditions = false
        }
      }
      let ownWildcards = false
      for (const [res, line] of resourceItems(rule)) {
        if (!res.includes('*')) continue
        if (res === '*' && exactConditions) continue
        if (res === '*' && identityPolicy(m, e, meta, rule, actions)) continue
        const ns = res.endsWith(':*') ? res.slice(0, -2) : null
        if (ns && Object.hasOwn(overlayNamespaces, ns)) {
          if (actions.length > 0 && actions.every(a => OVERLAY_ENTRY_ACTION.test(a) || overlayNamespaces[ns].has(a))) {
            continue
          }
        } else if (ns && m.own(ns) && allowedActions !== null) {
          ownWildcards = true
          continue
        }
        m.add('S14', e.yamlRel, line, `policy ${e.id} resource ${res} is not an exact id`)
      }
      if (ownWildcards) {
        const extra = [...new Set(actions.filter(a => !allowedActions.has(a)))].sort(cmpStr)
        if (extra.length > 0) {
          const ruleId = allowedActions === MODULE_ACCESS_ACTIONS ? 'I1' : 'I2'
          m.add(
            'S14',
            e.yamlRel,
            lineOf(rule, 'actions'),
            `policy ${e.id} grants ${extra.join(', ')} on own-namespace wildcards (rulebook ${ruleId} allows only ${[...allowedActions].sort(cmpStr).join(', ')})`,
          )
        }
      }
    }
  }
}

function checkS15(m) {
  for (const [rel, doc] of m.yamlDocs.entries()) {
    if (!rel.startsWith('src/')) continue
    for (const [s, line, key] of walkStrings(doc)) {
      if (PROSE_KEYS.has(key)) continue
      if (key === 'default' && HOST_DEFAULTS.has(s)) continue
      APP_ID_RE.lastIndex = 0
      let mt
      while ((mt = APP_ID_RE.exec(s)) !== null) {
        const where = key === 'default' ? 'requirement default' : 'host id'
        m.add('S15', rel, line, `${where} ${mt[0]} in source`)
      }
    }
  }
  for (const rel of m.luaFiles) {
    for (const [line, s] of m.lua(rel)[0]) {
      APP_ID_RE.lastIndex = 0
      let mt
      while ((mt = APP_ID_RE.exec(s)) !== null) {
        m.add('S15', rel, line, `host id ${mt[0]} in source`)
      }
    }
  }
}

function checkS16(m) {
  for (const rel of m.luaFiles) {
    if (m.isTestFile(rel)) continue
    const [, code] = m.lua(rel)
    PCALL_RE.lastIndex = 0
    let mt
    while ((mt = PCALL_RE.exec(code)) !== null) {
      m.add('S16', rel, lineno(code, mt.index), `${mt[0]} in source`)
    }
  }
}

function policyResourceKeys(e) {
  if (e.kind === 'security.policy') return new Set(['resources'])
  if (e.kind === 'ns.requirement') {
    const targets = yget(e.data, 'targets')
    if (targets instanceof YList) {
      for (const t of targets) {
        if (t instanceof YMap && typeof yget(t, 'path') === 'string' && yget(t, 'path').includes('policy.resources')) {
          return new Set(['default'])
        }
      }
    }
  }
  return new Set()
}

// The functions an entry declares under meta.uses (developer guide 02, Declare Runtime Uses).
function declaredUses(e) {
  const meta = yget(e.data, 'meta')
  const uses = meta instanceof YMap ? yget(meta, 'uses') : null
  if (!(uses instanceof YList)) return new Set()
  return new Set([...uses].map(use => (use instanceof YMap ? yget(use, 'function') : null)).filter(Boolean))
}

function checkS17(m, platform, peers) {
  if (!platform) return
  const seen = new Set()
  const judge = (rel, line, ref, asResource) => {
    const ns = ref.slice(0, ref.indexOf(':'))
    if (m.own(ns) || (OVERLAY_NAMESPACES[m.rootNs] && Object.hasOwn(OVERLAY_NAMESPACES[m.rootNs], ns)) || owningPeer(ns, peers)) {
      return
    }
    const reason = platformPrivate(platform, ref, asResource)
    const key = `${rel}\0${line}\0${ref}`
    if (reason && !seen.has(key)) {
      seen.add(key)
      m.add('S17', rel, line, `platform reference ${ref}: ${reason}`)
    }
  }
  for (const e of m.entries) {
    const resKeys = policyResourceKeys(e)
    const uses = declaredUses(e)
    for (const [s, line, key] of walkStrings(e.data)) {
      if (!PROSE_KEYS.has(key) && REF_RE.test(s)) {
        if (key === 'function' && uses.has(s) && platform.publishesHandler(s)) continue
        judge(e.yamlRel, line, s, resKeys.has(key))
      }
    }
  }
  for (const rel of m.luaFiles) {
    for (const [line, s] of m.lua(rel)[0]) {
      if (REF_RE.test(s)) judge(rel, line, s, false)
    }
  }
}

function checkS18(m) {
  if (!m.rootNs || !m.rootNs.startsWith('kickside.')) return
  const prefix = m.rootNs.replaceAll('.', '_') + '_'
  for (const rel of m.migrationSources) {
    for (const [line, rawStatement] of m.lua(rel)[0]) {
      const statement = rawStatement.replaceAll('\\"', '"')
      CREATE_OBJECT_RE.lastIndex = 0
      let match
      while ((match = CREATE_OBJECT_RE.exec(statement)) !== null) {
        const [, kind, identifier] = match
        const name = (identifier[0] === '"' || identifier[0] === '`' || identifier[0] === '[')
          ? identifier.slice(1, -1)
          : identifier
        if (!name.startsWith(prefix)) {
          m.add('S18', rel, line + countNewlines(statement, match.index), `${kind.toLowerCase()} ${name} must start with ${prefix}`)
        }
      }
    }
  }
  for (const rel of m.luaFiles) {
    if (!rel.startsWith('src/persist/')) continue
    const [strings, code, spans] = m.lua(rel)
    for (let i = 0; i < strings.length; i++) {
      const [line, name] = strings[i]
      const [start, end] = spans[i]
      if (name.startsWith(prefix) || !GENERATED_PREFIX_RE.test(name)) continue
      const lineStart = code.lastIndexOf('\n', start - 1) + 1
      if (GENERATED_BASE_RE.test(code.slice(lineStart, start)) && LUA_CONCAT_RE.test(code.slice(end))) {
        m.add('S18', rel, line, `generated table base ${name} must start with ${prefix}`)
      }
    }
  }
}

export function run(moduleDir, greenfield = [], peerDirs = [], platform = null) {
  const m = new Module(moduleDir)
  const peers = peerDirs.filter(p => path.resolve(p) !== m.path).map(p => new Module(p))
  let plat = platform
  if (plat && !(plat instanceof Platform)) {
    plat = plat.length > 0 ? new Platform(plat) : null
  }
  checkS1(m)
  checkS2(m)
  checkS3(m)
  checkS4(m)
  checkS5(m)
  checkS6(m, peers, plat)
  checkS7(m, peers, plat)
  checkS8(m)
  checkS9(m)
  checkS10(m, new Set(greenfield))
  checkS11(m)
  checkS12(m)
  checkS13(m, peers)
  checkS14(m)
  checkS15(m)
  checkS16(m)
  checkS17(m, plat, peers)
  checkS18(m)
  m.findings.sort((a, b) => (
    RULE_ORDER[a.rule] - RULE_ORDER[b.rule] ||
    cmpStr(a.file, b.file) ||
    a.line - b.line ||
    cmpStr(a.message, b.message)
  ))
  return m
}

function parseCliArgs(argv) {
  let moduleDir = null
  let asJson = false
  const greenfield = []
  const peer = []
  const platform = []
  const unknown = []
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--json') asJson = true
    else if (arg === '--greenfield' && i + 1 < argv.length) greenfield.push(argv[++i])
    else if (arg.startsWith('--greenfield=')) greenfield.push(arg.slice('--greenfield='.length))
    else if (arg === '--peer' && i + 1 < argv.length) peer.push(argv[++i])
    else if (arg.startsWith('--peer=')) peer.push(arg.slice('--peer='.length))
    else if (arg === '--platform' && i + 1 < argv.length) platform.push(argv[++i])
    else if (arg.startsWith('--platform=')) platform.push(arg.slice('--platform='.length))
    else if (arg.startsWith('-')) unknown.push(arg)
    else if (moduleDir === null) moduleDir = arg
    else unknown.push(arg)
  }
  if (unknown.length > 0) {
    process.stderr.write(`usage: check_structure.mjs <module_dir> [--json] [--greenfield NAME] [--peer DIR] [--platform DIR]\ncheck_structure.mjs: error: unrecognized arguments: ${unknown.join(' ')}\n`)
    process.exit(2)
  }
  if (!moduleDir) {
    process.stderr.write('usage: check_structure.mjs <module_dir> [--json] [--greenfield NAME] [--peer DIR] [--platform DIR]\ncheck_structure.mjs: error: the following arguments are required: module_dir\n')
    process.exit(2)
  }
  return { moduleDir, asJson, greenfield, peer, platform }
}

function main(argv = process.argv.slice(2)) {
  const args = parseCliArgs(argv)
  const greenfield = args.greenfield.flatMap(item => item.split(',')).map(g => g.trim()).filter(Boolean)
  const m = run(args.moduleDir, greenfield, args.peer, args.platform.length > 0 ? new Platform(args.platform) : null)
  if (args.asJson) {
    process.stdout.write(JSON.stringify({
      module: m.name,
      root_namespace: m.rootNs,
      findings: m.findings.map(f => f.asDict()),
    }, null, 2) + '\n')
  } else {
    for (const f of m.findings) console.log(String(f))
    const counts = new Map()
    for (const f of m.findings) counts.set(f.rule, (counts.get(f.rule) || 0) + 1)
    const parts = Object.keys(RULES).filter(r => counts.has(r)).map(r => `${r}=${counts.get(r)}`)
    const summary = parts.length > 0 ? parts.join(', ') : 'clean'
    console.log(`${m.name} (${m.rootNs}): ${m.findings.length} findings: ${summary}`)
  }
  return m.findings.length > 0 ? 1 : 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exit(main())
  } catch (err) {
    process.stderr.write(`${err.message}\n`)
    process.exit(2)
  }
}
