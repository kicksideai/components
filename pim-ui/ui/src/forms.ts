// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Value formatting and parsing per attribute form, and the words the pages
// use for schema codes. Canonical values are what the engine stores; edit
// values are what a person types or picks.
import type { AttributeView, Family, Finding, SchemaView } from './types'

export type Dec = { m: number; e: number }
export type Quantity = { v: Dec; u: string }
export type Ref = { ref: [string, string] }

// when formats a stored RFC 3339 time for the reader's locale.
export function when(at: string): string {
  const date = new Date(at)
  return Number.isNaN(date.getTime()) ? at : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

// dateText shows a calendar date without shifting it across time zones, and an instant in the reader's locale.
export function dateText(value: string, dateOnly: boolean): string {
  if (!value) return ''
  if (!dateOnly) return when(value)
  const date = new Date(value.slice(0, 10) + 'T00:00:00')
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, { dateStyle: 'medium' })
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

// isNumeric reports whether an attribute holds one number, so its column aligns at the end.
export function isNumeric(a: AttributeView | undefined): boolean {
  return !!a && a.cardinality === 'one' && (a.form === 'int' || a.form === 'dec' || a.form === 'quantity')
}

export function currencyOf(a: AttributeView | undefined): string {
  const currency = a?.type.endsWith(':money') ? a.config?.currency : undefined
  return typeof currency === 'string' ? currency : ''
}

// decimalValue shows a decimal as its attribute declares it: money with its currency, the declared
// decimals at least, and every digit the value holds.
function decimalValue(d: Dec, a?: AttributeView): string {
  const declared = typeof a?.config?.scale === 'number' ? a.config.scale : undefined
  const money = a?.type.endsWith(':money') ?? false
  if (!money && declared === undefined) return decimalText(d)
  const held = Math.max(0, -d.e)
  const digits = { ...(declared === undefined ? {} : { minimumFractionDigits: declared }), ...(declared === undefined && !held ? {} : { maximumFractionDigits: Math.max(declared ?? 0, held) }) }
  const amount = Number(decimalText(d))
  const currency = currencyOf(a)
  if (!currency) return new Intl.NumberFormat(undefined, { ...digits, useGrouping: money }).format(amount)
  if (!/^[A-Za-z]{3}$/.test(currency)) return new Intl.NumberFormat(undefined, digits).format(amount) + ' ' + currency
  return new Intl.NumberFormat(undefined, { style: 'currency', currency, ...digits }).format(amount)
}

// The words a person reads for a product's status.
const statusLabels: Record<string, string> = { active: 'Active', draft: 'Draft', archived: 'Archived' }
export function statusLabel(status: string): string {
  return statusLabels[status] ?? humanize(status)
}
export function statusTone(status: string): string {
  return status === 'active' ? 'success' : status === 'draft' ? 'warn' : 'secondary'
}

// humanize turns an attribute or term code into a label: "net_weight" -> "Net weight".
export function humanize(code: string): string {
  const last = code.includes('.') ? code.slice(code.indexOf('.') + 1) : code
  const words = last.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim()
  return words ? words[0].toUpperCase() + words.slice(1) : code
}

const NUMBER = /^\s*[-+]?(\d+(\.\d*)?|\.\d+)\s*$/
// refusal is the catalog's reason as a sentence, without the attribute code it starts with. Letters in a
// number field are asked for as a number.
export function refusal(f: Finding, a?: AttributeView, value?: unknown): string {
  if ((a?.form === 'int' || a?.form === 'dec') && typeof value === 'string' && !NUMBER.test(value)) return 'Enter a number.'
  const message = f.message ?? f.code ?? 'The catalog did not accept this value.'
  const text = f.attribute && message.startsWith(f.attribute + ': ') ? message.slice(f.attribute.length + 2) : message
  return text[0].toUpperCase() + text.slice(1)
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

// declaredOrder compares aspects and attribute codes in the order the catalog declares them; what the declaration
// does not list, such as a plugin's fields, follows by name.
export function declaredOrder(schema: SchemaView): (x: string, y: string) => number {
  const order = new Map<string, number>()
  for (const aspect of schema.declaration.aspects ?? []) {
    order.set(aspect.namespace, order.size)
    for (const attribute of aspect.attributes ?? []) order.set(aspect.namespace + '.' + attribute.code, order.size)
  }
  const rank = (code: string) => order.get(code) ?? Number.MAX_SAFE_INTEGER
  return (x, y) => rank(x) - rank(y) || x.localeCompare(y)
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

// display renders a canonical value for a cell or a history row, in the form its attribute declares.
export function display(v: unknown, terms?: Record<string, { code: string; labels: Record<string, string> }[]>, attribute?: AttributeView): string {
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
    if (typeof x === 'object' && 'm' in (x as Dec)) return decimalValue(x as Dec, attribute)
    if (typeof x === 'boolean') return x ? 'Yes' : 'No'
    if (typeof x === 'object') return JSON.stringify(x)
    if (attribute?.form === 'time') return dateText(String(x), isDate(attribute))
    return readable(String(x), 'Linked record')
  }
  if (Array.isArray(v)) return v.map(one).join(', ')
  return one(v)
}



export function termLabel(term: { code: string; labels: Record<string, string> }): string {
  return term.labels.en ?? Object.values(term.labels)[0] ?? term.code
}

export function attributeChange(name: string, beforeValue: unknown, afterValue: unknown, attribute?: AttributeView, terms?: Parameters<typeof display>[1]): string {
  const before = display(beforeValue, terms, attribute)
  const after = display(afterValue, terms, attribute)
  if (!after && before) return `${name} cleared (was ${before})`
  return before ? `${name}: ${before} → ${after}` : `${name} set to ${after}`
}
