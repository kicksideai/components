// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { FieldDescriptor } from '../presentation/context'
import type { Json } from '../presentation/query'
import { dateText } from '../presentation/date'

// Columns of a Backlog view saved before views carried their columns.
export const defaultColumns = ['title', 'state', 'priority', 'assignee', 'story_points']

export type ColumnKind = 'issue' | 'status' | 'priority' | 'principal' | 'number' | 'text'
export interface TableColumn { code: string, header: string, kind: ColumnKind, field?: FieldDescriptor }

export function tableColumns(codes: readonly string[] | undefined, fields: readonly FieldDescriptor[], item = 'Issue'): TableColumn[] {
  const byCode = new Map(fields.map(field => [field.code, field]))
  const requested = codes?.length ? codes : defaultColumns
  const columns: TableColumn[] = [{ code: 'title', header: item, kind: 'issue' }]
  for (const code of requested) {
    if (code === 'title' || columns.some(column => column.code === code)) continue
    if (code === 'state') {
      columns.push({ code, header: 'Status', kind: 'status' })
      continue
    }
    const field = byCode.get(code)
    if (!field) continue
    const header = field.title ?? code
    if (code === 'priority' && field.type === 'option') columns.push({ code, header, kind: 'priority', field })
    else if (field.type === 'principal') columns.push({ code, header, kind: 'principal', field })
    else if (field.form === 'int' || field.form === 'float') columns.push({ code, header, kind: 'number', field })
    else columns.push({ code, header, kind: 'text', field })
  }
  return columns
}

function label(field: FieldDescriptor | undefined, value: Json): string {
  if (value === null) return ''
  if (typeof value === 'string' && field?.form === 'time') return dateText(value)
  if (typeof value === 'string') return field?.options?.find(option => option.id === value)?.label ?? value
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return value.map(part => label(field, part)).filter(Boolean).join(', ')
  return JSON.stringify(value)
}

// One-line text of a value: option labels, list values joined, dates as in the issue panel.
export function cellText(column: TableColumn, value: Json | undefined): string {
  return value === undefined ? '' : label(column.field, value)
}
