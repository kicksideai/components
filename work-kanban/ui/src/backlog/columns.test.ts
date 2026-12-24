// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { FieldDescriptor } from '../presentation/context'
import { cellText, tableColumns } from './columns'

const field = (code: string, patch: Partial<FieldDescriptor> = {}): FieldDescriptor =>
  ({ code, title: code[0].toUpperCase() + code.slice(1), type: 'string', form: 'text', index: 'key', cardinality: 'one', ...patch })
const fields = [
  field('priority', { type: 'option', options: [{ id: 'high', label: 'High' }] }),
  field('assignee', { type: 'principal' }),
  field('channel', { type: 'option', options: [{ id: 'email', label: 'Email' }] }),
  field('labels', { cardinality: 'set' }),
  field('story_points', { title: 'Story points', form: 'int' }),
  field('version'),
]

describe('table columns', () => {
  it('follows the view columns after the issue column and skips unknown fields', () => {
    expect(tableColumns(['title', 'version', 'state', 'channel', 'missing', 'assignee'], fields).map(column => [column.code, column.header, column.kind]))
      .toEqual([['title', 'Issue', 'issue'], ['version', 'Version', 'text'], ['state', 'Status', 'status'],
        ['channel', 'Channel', 'text'], ['assignee', 'Assignee', 'principal']])
  })

  it('keeps the Backlog columns for views saved without columns', () => {
    expect(tableColumns(undefined, fields).map(column => column.kind)).toEqual(['issue', 'status', 'priority', 'principal', 'number'])
  })

  it('shows a date as the issue panel does', () => {
    const [, due] = tableColumns(['due'], [...fields, { code: 'due', title: 'Due date', type: 'time', form: 'time', index: 'number', cardinality: 'one' }])
    expect(cellText(due, '2026-12-18')).toBe(new Date(2026, 11, 18).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }))
    expect(cellText(due, 'soon')).toBe('soon')
  })

  it('shows option labels and joins list values on one line', () => {
    const [, channel, labels] = tableColumns(['channel', 'labels'], fields)
    expect(cellText(channel, 'email')).toBe('Email')
    expect(cellText(labels, ['ui', 'beta'])).toBe('ui, beta')
    expect(cellText(labels, undefined)).toBe('')
    expect(cellText(labels, null)).toBe('')
  })
})
