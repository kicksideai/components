// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import type { BoardSchema } from '../work/types'
import { presentationContext, statusOf } from './context'

const context = presentationContext({ compiled: {
  item_types: [{ id: 'release', title: 'Release', process: 'release' }],
  processes: [{ id: 'release', states: [{ id: 'planned', name: 'Planned', category: 'unstarted' },
    { id: 'functional_check', name: 'Functional check', category: 'started' }, { id: 'safety_check', name: 'Safety check', category: 'started' }] }],
  fields: [],
} } as unknown as BoardSchema)

it('names the state of an item, and every branch of a parallel stage', () => {
  expect(statusOf(context, 'planned')).toEqual({ label: 'Planned', tone: 'secondary' })
  expect(statusOf(context, { functional: 'functional_check', safety: 'safety_check' })).toEqual({ label: 'Functional check, Safety check', tone: 'info' })
})
