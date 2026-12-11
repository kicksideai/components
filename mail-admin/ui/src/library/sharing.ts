// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { Capabilities, LibraryGrant, Principal, ShareRequest, ShareSubject, ShareSubjectType } from '../types'

export type ShareLevel = 'view' | 'edit'

// Mail shares the library at two levels: read, or read and write.
const READ = 1, WRITE = 2
const levelMasks: Record<ShareLevel, number> = { view: READ, edit: READ | WRITE }

export const levelLabels: Record<ShareLevel, string> = { view: 'Can view', edit: 'Can edit' }
export const levelOptions = (['view', 'edit'] as const).map(value => ({ value, label: levelLabels[value] }))
export const subjectLabels: Record<ShareSubjectType, string> = { user: 'Person', group: 'Role' }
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

// A share as the dialog shows it. A person or role the directory cannot name keeps its ID beside a neutral label,
// so `title` stays distinct for every row.
export interface SharedWith extends ShareSubject { level: ShareLevel; label: string; detail: string; known: boolean; title: string }

// Each share with the directory's name for its person or role; editors first, then by name. IDs pass through exactly
// as Mail lists them.
export function sharedWith(grants: readonly LibraryGrant[], names: readonly Principal[]): SharedWith[] {
  const byKey = new Map(names.map(name => [name.type + ':' + name.id, name]))
  return grants.map(grant => {
    const name = byKey.get(grant.subject_type + ':' + grant.subject_id)
    const known = !!name?.label.trim()
    const label = name && known ? name.label : unknownLabels[grant.subject_type]
    return {
      subject_id: grant.subject_id, subject_type: grant.subject_type, level: levelOf(grant.access_mask), label, known,
      detail: name?.sublabel || subjectLabels[grant.subject_type], title: known ? label : `${label} ${grant.subject_id}`,
    }
  }).sort((a, b) => Number(b.level === 'edit') - Number(a.level === 'edit') || Number(b.known) - Number(a.known)
    || a.label.localeCompare(b.label) || a.subject_id.localeCompare(b.subject_id))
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
