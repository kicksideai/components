// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import {
  Type,
  Star,
  ListOrdered,
  ListTodo,
  AtSign,
  AlignLeft,
  CalendarDays,
  Hash,
  Paperclip,
  CheckSquare2,
  ListChecks,
  Search,
} from 'lucide-vue-next'
export const tools = {
  text: ['Short text', Type],
  email: ['Email', AtSign],
  textarea: ['Long text', AlignLeft],
  date: ['Date', CalendarDays],
  decimal: ['Decimal', Hash],
  toggle: ['Yes or no', CheckSquare2],
  choice: ['Choice', ListChecks],
  multi: ['Multiple answers', ListTodo],
  rating: ['Rating', Star],
  ranking: ['Ranking', ListOrdered],
  lookup: ['Lookup', Search],
  file: ['Attachment', Paperclip],
} as const
export type Kind = keyof typeof tools
export interface Field {
  id: string
  label: string
  type: Kind
  required?: boolean
  help?: string
  wide?: boolean
  max?: number
  options?: string[]
  points?: number[]
  control?: 'cards'
  when?: { field: string; equals: string | boolean }
}
export interface Section {
  id: string
  title: string
  fields: Field[]
  repeated?: boolean
  when?: Field['when']
}
export interface Definition {
  title: string
  description?: string
  theme?: string
  template?: string
  layout?: string
  sections: Section[]
  audience?: string
  placement?: string
  frame?: string
  submit?: string
  thanks?: string
  outcomes?: { minimum: number; message: string }[]
  resume?: boolean
  insights?: boolean
}
export interface Summary {
  id: string
  title: string
  version: number
  live: number
  changed: number
  seq: number
}
export interface FormData {
  id: string
  version: number
  live: number
  definition: Definition
  older?: boolean
  more?: boolean
  revisions: { revision: number; created: number }[]
  invitations: { id: string; expires: number; state: string }[]
}
export interface ResponseRow {
  score?: number
  erased: number
  id: string
  seq: number
  created: string
  revision: number
  answers: Record<string, { id: string; values: Record<string, unknown> }[]>
  files: { id: string; label: string }[]
}
export async function command<T>(action: string, payload: object = {}): Promise<T> {
  try {
    return (await api.post<T>('/api/v1/forms/admin', { ...payload, action })).data
  } catch (error) {
    const r = (error as { response?: { status: number; data?: { message: string } } }).response
    throw Error(
      r?.data?.message ??
        (r?.status === 403
          ? 'Manage Forms permission required.'
          : 'Unable to reach Forms. Your draft is unchanged.'),
    )
  }
}
export const uid = () => 'f' + crypto.randomUUID().slice(0, 8)
export function field(type: Kind): Field {
  const f: Field = { id: uid(), label: tools[type][0], type }
  if (type === 'rating') f.options = ['1', '2', '3', '4', '5']
  if (['choice', 'lookup', 'ranking', 'multi'].includes(type)) f.options = ['First option', 'Second option']
  return f
}
export function starter(type: string): Definition {
  const doc: Definition = {
    title: 'Untitled form',
    description: '',
    layout: 'grid',
    theme: 'forest',
    audience: 'internal',
    sections: [
      {
        id: 'contact',
        title: 'Contact details',
        fields: [
          { id: 'name', label: 'Full name', type: 'text', required: true },
          { id: 'email', label: 'Email address', type: 'email', required: true },
        ],
      },
    ],
  }
  if (type === 'review') {
    doc.title = 'Property review'
    doc.description = 'Tell us about your property so we can prepare your review.'
    doc.sections.push({
      id: 'property',
      title: 'Property details',
      repeated: true,
      fields: [
        { id: 'parcel', label: 'Parcel number', type: 'text', required: true },
        { id: 'amount', label: 'Assessed value', type: 'decimal' },
        {
          id: 'use',
          label: 'Property use',
          type: 'choice',
          required: true,
          wide: true,
          control: 'cards',
          options: ['Residential', 'Commercial'],
        },
        {
          id: 'company',
          label: 'Company name',
          type: 'text',
          required: true,
          when: { field: 'use', equals: 'Commercial' },
        },
      ],
    })
  } else if (type === 'feedback') {
    doc.title = 'Share feedback'
    doc.theme = 'indigo'
    doc.sections = [
      {
        id: 'experience',
        title: 'Your experience',
        fields: [
          {
            id: 'rating',
            label: 'How did we do?',
            type: 'choice',
            control: 'cards',
            options: ['Great', 'Okay', 'Needs work'],
            wide: true,
            required: true,
          },
          { id: 'notes', label: 'What could we improve?', type: 'textarea' },
        ],
      },
    ]
  } else if (type === 'blank') doc.sections = [{ id: 'details', title: 'Details', fields: [field('text')] }]
  return doc
}
