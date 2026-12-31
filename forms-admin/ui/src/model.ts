// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import { api, host } from '@wippy-fe/proxy'
import type { ComponentDeletionState } from '@kickside/ui-kit/useComponentDeletion'
import { errMsg } from '@kickside/ui-kit/errMsg'

export const tools = {
  text: ['Short text', 'tabler:letter-t'],
  email: ['Email', 'tabler:at'],
  textarea: ['Long text', 'tabler:align-left'],
  date: ['Date', 'tabler:calendar'],
  decimal: ['Decimal', 'tabler:decimal'],
  toggle: ['Yes or no', 'tabler:toggle-left'],
  choice: ['Choice', 'tabler:circle-dot'],
  multi: ['Multiple answers', 'tabler:list-check'],
  rating: ['Rating', 'tabler:star'],
  ranking: ['Ranking', 'tabler:list-numbers'],
  lookup: ['Lookup', 'tabler:search'],
  file: ['Attachment', 'tabler:paperclip'],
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
// The rights a person holds on a form, as the component module counts them.
export const EDIT = 2, DELETE = 4, SHARE = 8
export interface Summary extends ComponentDeletionState {
  id: string
  title: string
  access: number
  version: number
  live: number
  responses: number
  changed: string
}
export interface FormData {
  id: string
  access: number
  version: number
  live: number
  audience: string
  frame?: string
  definition: Definition
  older?: boolean
  more?: boolean
  revisions: { revision: number; created: number }[]
  invitations: { id: string; created: number }[]
}
export interface ResponseRow {
  score?: number
  id: string
  seq: number
  created: string
  revision: number
  answers: Record<string, { id: string; values: Record<string, unknown> }[]>
  files: { id: string; label: string; size: number }[]
}
// The public component meta of a form carries text on the realtime path.
export const META = { version: 'integer', live_revision: 'integer', response_count: 'integer' }

export async function command<T>(action: string, payload: object = {}): Promise<T> {
  return (await api.post<T>('/api/v1/forms/admin', { ...payload, action })).data
}
export const copyOf = <T>(value: T): T => JSON.parse(JSON.stringify(value))
export const day = (at: string | number) => new Date(at).toLocaleDateString()
export const moment = (at: string | number) => new Date(at).toLocaleString()
export const agree = (header: string, message: string, accept: string, reject = 'Cancel') =>
  host.confirm({
    header,
    message,
    acceptLabel: accept,
    rejectLabel: reject,
    acceptProps: { severity: 'danger' },
    rejectProps: { severity: 'secondary', outlined: true },
  })
// One operation at a time, with its failure in words.
export function useAction() {
  const busy = ref(false),
    error = ref('')
  async function run(work: () => Promise<void>) {
    if (busy.value) return
    busy.value = true
    error.value = ''
    try {
      await work()
    } catch (e) {
      error.value = errMsg(e, 'Forms cannot be reached.')
    } finally {
      busy.value = false
    }
  }
  return { busy, error, run }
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
export const WIDTHS = [
  { value: 'desktop', label: 'Desktop', icon: 'tabler:device-desktop' },
  { value: 'phone', label: 'Phone', icon: 'tabler:device-mobile' },
]
