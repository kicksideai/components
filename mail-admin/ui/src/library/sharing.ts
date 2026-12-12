// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { Capabilities, LibraryGrant, Principal, ShareRequest, ShareSubject, ShareSubjectType } from '../types'

export type ShareLevel = 'view' | 'edit'

// Mail shares the library at two levels: read, or read and write.
const READ = 1, WRITE = 2
const levelMasks: Record<ShareLevel, number> = { view: READ, edit: READ | WRITE }

export const levelLabels: Record<ShareLevel, string> = { view: 'Can view', edit: 'Can edit' }
export const levelOptions = (['view', 'edit'] as const).map(value => ({ value, label: levelLabels[value] }))
const unknownLabels: Record<ShareSubjectType, string> = { user: 'Unknown person', group: 'Unknown role' }

export function levelOf(mask: number): ShareLevel {
  return (mask & WRITE) === WRITE ? 'edit' : 'view'
}

export function shareRequest(subject: ShareSubject, level: ShareLevel): ShareRequest {
  return { subject: { subject_id: subject.subject_id, subject_type: subject.subject_type }, access_mask: levelMasks[level] }
}

export function revokeRequest(subject: ShareSubject): ShareRequest {
  return { subject: { subject_id: subject.subject_id, subject_type: subject.subject_type } }
}

export function canShare(capabilities: Capabilities | undefined): boolean {
  return capabilities?.share_library === true
}

export interface SharedWith extends ShareSubject { level: ShareLevel; label: string; detail: string; known: boolean }

function roleDetail(count: number | undefined): string {
  if (count === undefined || !Number.isInteger(count) || count < 0) return 'Role'
  return `Role · ${count} ${count === 1 ? 'member' : 'members'}`
}

// Each share with the directory's name for its person or role; editors first, then by name. IDs pass through exactly
// as Mail lists them.
export function sharedWith(grants: readonly LibraryGrant[], names: readonly Principal[]): SharedWith[] {
  const byKey = new Map(names.map(name => [name.type + ':' + name.id, name]))
  const unknown = { user: 0, group: 0 }
  const rows = grants.map(grant => {
    const { subject_type, subject_id } = grant
    const name = byKey.get(subject_type + ':' + subject_id)
    const label = name?.label.trim()
    const email = subject_type === 'user' && name?.sublabel?.includes('@') ? name.sublabel : undefined
    // The directory can echo an unresolved ID as its label. An email from the directory is safe to display.
    const known = !!label && (label !== subject_id || label === email)
    if (!known) unknown[subject_type]++
    return {
      subject_id, subject_type, level: levelOf(grant.access_mask), known,
      label: known ? label : unknownLabels[subject_type],
      detail: subject_type === 'group' ? roleDetail(name?.member_count) : email || 'Person',
    }
  }).sort((a, b) => Number(b.level === 'edit') - Number(a.level === 'edit') || Number(b.known) - Number(a.known)
    || a.label.localeCompare(b.label) || a.subject_id.localeCompare(b.subject_id))
  const numbered = { user: 0, group: 0 }
  for (const row of rows) {
    if (!row.known && unknown[row.subject_type] > 1) row.label += ` ${++numbered[row.subject_type]}`
  }
  return rows
}

// The person or role a principal picker reports, when it is one the library can be shared with.
export function pickedSubject(detail: unknown): Principal | undefined {
  if (!detail || typeof detail !== 'object') return undefined
  const value = detail as Record<string, unknown>
  const id = typeof value.principal_id === 'string' ? value.principal_id : value.id
  const type = value.type
  if (typeof id !== 'string' || !id || (type !== 'user' && type !== 'group')) return undefined
  return { id, type, label: typeof value.label === 'string' ? value.label : '' }
}
