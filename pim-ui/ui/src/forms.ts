// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Value formatting and parsing per attribute form, and the words the pages
// use for schema codes. Canonical values are what the engine stores; edit
// values are what a person types or picks.
import type { AttributeView, Family, SchemaView } from './types'

export type Dec = { m: number; e: number }
export type Quantity = { v: Dec; u: string }
export type Ref = { ref: [string, string] }

// when formats a stored RFC 3339 time for the reader's locale.
export function when(at: string): string {
  const date = new Date(at)
  return Number.isNaN(date.getTime()) ? at : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

// readable keeps a server label for display unless it is an opaque id.
export function readable(value: string | undefined, fallback: string): string {
  return !value || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(value) ? fallback : value
}

export function decimalText(d: Dec): string {
  const digits = Math.abs(d.m).toString()
  const sign = d.m < 0 ? '-' : ''
  if (d.e >= 0) return sign + digits + '0'.repeat(d.e)
  const scale = -d.e
  const padded = digits.padStart(scale + 1, '0')
  return sign + padded.slice(0, padded.length - scale) + '.' + padded.slice(padded.length - scale)
}

// humanize turns an attribute or term code into a label: "net_weight" -> "Net weight".
export function humanize(code: string): string {
  const last = code.includes('.') ? code.slice(code.indexOf('.') + 1) : code
  const words = last.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim()
  return words ? words[0].toUpperCase() + words.slice(1) : code
}

export function termCode(r: Ref): string {
  const [kind, id] = r.ref
  return kind === 'term' ? id.slice(id.indexOf(':') + 1) : id
}

export function target(a: AttributeView): string {
  const t = a.config?.target
  return typeof t === 'string' ? t : a.form === 'ref' ? (a.vocabulary ? 'term' : 'product') : ''
}

export function unitsOf(a: AttributeView): string[] {
  const units = (a.config?.units ?? {}) as Record<string, string>
  const canonical = a.config?.canonical
  const names = Object.keys(units)
  if (typeof canonical === 'string' && names.includes(canonical)) return [canonical, ...names.filter((n) => n !== canonical)]
  return names
}

// requiredIn lists the requirement sets of a family that require the attribute.
export function requiredIn(family: Family | undefined, code: string): string[] {
  return (family?.requirements ?? []).filter((r) => r.require.includes(code) || r.authored.includes(code)).map((r) => r.id)
}

// channelsNeeding lists the channels whose requirement sets include one of sets.
export function channelsNeeding(schema: SchemaView, sets: string[]): string[] {
  return Object.values(schema.channels).filter((c) => c.requirements.some((s) => sets.includes(s))).map((c) => c.id)
}

export function isDate(a: AttributeView): boolean {
  return a.type.endsWith(':date')
}

export function members(a: AttributeView, v: unknown): unknown[] {
  if (v === undefined || v === null) return []
  if (a.cardinality === 'one') return [v]
  return Array.isArray(v) ? v : []
}

// display renders a canonical value for a cell or a history row.
export function display(v: unknown, terms?: Record<string, { code: string; labels: Record<string, string> }[]>): string {
  if (v === null || v === undefined) return ''
  const one = (x: unknown): string => {
    if (x === null || x === undefined) return ''
    if (typeof x === 'object' && 'ref' in (x as Ref)) {
      const r = x as Ref
      if (r.ref[0] === 'term') {
        const code = termCode(r)
        const vocabulary = r.ref[1].slice(0, r.ref[1].indexOf(':'))
        const t = terms?.[vocabulary]?.find((t) => t.code === code)
        return t ? termLabel(t) : code
      }
      return 'Linked ' + humanize(r.ref[0]).toLocaleLowerCase()
    }
    if (typeof x === 'object' && 'v' in (x as Quantity)) { const q = x as Quantity; return decimalText(q.v) + ' ' + q.u }
    if (typeof x === 'object' && 'm' in (x as Dec)) return decimalText(x as Dec)
    if (typeof x === 'boolean') return x ? 'Yes' : 'No'
    if (typeof x === 'object') return JSON.stringify(x)
    return readable(String(x), 'Linked record')
  }
  if (Array.isArray(v)) return v.map(one).join(', ')
  return one(v)
}



export function termLabel(term: { code: string; labels: Record<string, string> }): string {
  return term.labels.en ?? Object.values(term.labels)[0] ?? term.code
}

export function attributeChange(name: string, beforeValue: unknown, afterValue: unknown): string {
  const before = display(beforeValue)
  const after = display(afterValue)
  if (!after && before) return `${name} cleared (was ${before})`
  return before ? `${name}: ${before} → ${after}` : `${name} set to ${after}`
}
