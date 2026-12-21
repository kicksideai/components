// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import type { Origin } from './types'

// Mail records the id of a sending agent. Its title is read here, under the person's own access; an agent that is gone
// or that the person cannot see stays "Agent".
export async function nameAgents(carriers: { origin?: Origin }[]): Promise<void> {
  const origins = carriers.map(carrier => carrier.origin).filter((origin): origin is Origin => origin?.kind === 'agent')
  if (!origins.length) return
  try {
    const { data } = await api.get('/api/v1/agents/by-name', { params: { agents: [...new Set(origins.map(origin => origin.id))].join(',') } })
    for (const origin of origins) origin.label = data?.agents?.[origin.id] ?? origin.label
  } catch (failure) {
    console.warn('Mail could not read agent names', failure)
  }
}
