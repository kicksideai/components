// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import { reactive } from 'vue'
import type { Origin } from './types'

// Mail records the id of a sending agent. Its title is read here, under the person's own access, and shown when it
// arrives. An agent that is gone or that the person cannot see has no title.
export const agentTitles = reactive<Record<string, string>>({})

export async function nameAgents(carriers: { origin?: Origin }[]): Promise<void> {
  const ids = [...new Set(carriers.flatMap(carrier => carrier.origin?.kind === 'agent' ? [carrier.origin.id] : []))]
  if (!ids.length) return
  try {
    const { data } = await api.get('/api/v1/agents/by-name', { params: { agents: ids.join(',') } })
    for (const id of ids) {
      const title = data?.agents?.[id]
      if (title) agentTitles[id] = title
      else delete agentTitles[id]
    }
  } catch (failure) {
    console.warn('Mail could not read agent names', failure)
  }
}
