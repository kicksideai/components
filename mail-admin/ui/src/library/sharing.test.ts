// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { canShare, levelOf, pickedSubject, revokeRequest, shareRequest, sharedWith } from './sharing'

const dana = { subject_id: 'user-1', subject_type: 'user' as const }
const editors = { subject_id: 'app:editors', subject_type: 'group' as const }

describe('Library sharing', () => {
  it('shares at Can view as read and at Can edit as read and write', () => {
    expect(shareRequest(dana, 'view')).toEqual({ subject: { subject_id: 'user-1', subject_type: 'user' }, access_mask: 1 })
    expect(shareRequest(editors, 'edit')).toEqual({ subject: { subject_id: 'app:editors', subject_type: 'group' }, access_mask: 3 })
  })

  it('removes a share by its person or role alone', () => {
    expect(revokeRequest(dana)).toEqual({ subject: { subject_id: 'user-1', subject_type: 'user' } })
  })

  it('reads any access that includes writing as Can edit, and read access as Can view', () => {
    expect(levelOf(1)).toBe('view')
    expect(levelOf(3)).toBe('edit')
    expect(levelOf(15)).toBe('edit')
  })

  it('offers sharing only when Mail says the person may share', () => {
    expect(canShare(undefined)).toBe(false)
    expect(canShare({ send: true, edit_library: true, share_library: false, administer_delivery: true })).toBe(false)
    expect(canShare({ send: false, edit_library: false, share_library: true, administer_delivery: false })).toBe(true)
  })

  it('names each share from the directory, editors first, and keeps the ID of a person or role it cannot name', () => {
    const rows = sharedWith([
      { ...dana, access_mask: 1 },
      { ...editors, access_mask: 3 },
      { subject_id: 'user-gone', subject_type: 'user', access_mask: 1 },
      { subject_id: 'app:gone', subject_type: 'group', access_mask: 3 },
    ], [
      { type: 'user', id: 'user-1', label: 'Dana Lee', sublabel: 'dana@example.org' },
      { type: 'group', id: 'app:editors', label: 'Editors' },
      { type: 'group', id: 'user-gone', label: 'Wrong kind' },
    ])
    expect(rows.map(row => [row.label, row.detail, row.level, row.known])).toEqual([
      ['Editors', 'Role', 'edit', true],
      ['Unknown role', 'Role', 'edit', false],
      ['Dana Lee', 'dana@example.org', 'view', true],
      ['Unknown person', 'Person', 'view', false],
    ])
    expect(rows.map(row => row.title)).toEqual(['Editors', 'Unknown role app:gone', 'Dana Lee', 'Unknown person user-gone'])
  })

  it('tells apart several people the directory cannot name', () => {
    const rows = sharedWith([
      { subject_id: 'user-b', subject_type: 'user', access_mask: 1 },
      { subject_id: 'user-a', subject_type: 'user', access_mask: 1 },
    ], [])
    expect(rows.map(row => row.title)).toEqual(['Unknown person user-a', 'Unknown person user-b'])
  })

  it('keeps an email-shaped user ID exactly as Mail and the picker give it', () => {
    const id = 'First.Admin@Example.org'
    const [row] = sharedWith([{ subject_id: id, subject_type: 'user', access_mask: 3 }], [{ type: 'user', id, label: 'First Admin' }])
    expect(row).toMatchObject({ subject_id: id, label: 'First Admin', known: true })
    expect(shareRequest(row, 'view')).toEqual({ subject: { subject_id: id, subject_type: 'user' }, access_mask: 1 })
    expect(revokeRequest(row)).toEqual({ subject: { subject_id: id, subject_type: 'user' } })
    expect(pickedSubject({ id, principal_id: id, type: 'user', label: 'First Admin' })?.id).toBe(id)
  })

  it('takes a person or role from the principal picker and ignores anything else', () => {
    expect(pickedSubject({ id: 'user-1', principal_id: 'user-1', type: 'user', label: 'Dana Lee' })).toEqual({ id: 'user-1', type: 'user', label: 'Dana Lee' })
    expect(pickedSubject({ id: 'app:editors', type: 'group', label: 'Editors' })).toEqual({ id: 'app:editors', type: 'group', label: 'Editors' })
    expect(pickedSubject({ id: 'svc', type: 'service' })).toBeUndefined()
    expect(pickedSubject({ type: 'user' })).toBeUndefined()
    expect(pickedSubject(null)).toBeUndefined()
  })
})
