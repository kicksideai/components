// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { activity } from './api'
import { originText } from './copy'
import { calls, get, message, ok, serve } from './test/fixtures'

const origin = (id: string) => ({ kind: 'agent', id, label: 'Agent' })
const history = get('/api/v1/mail/activity', () => ok({ items: [
  message('one', { origin: origin('user_agent:desk') }), message('two', { origin: origin('user_agent:removed') }),
  message('three', { origin: origin('user_agent:desk') }), message('four'),
] }))
const names = (reply: () => Promise<unknown>) => get('/api/v1/agents/by-name', reply)
const shown = async () => (await activity.list({})).items.map(item => originText(item.origin))

describe('the agent named in mail history', () => {
  it('is read by id where history is shown, once per agent', async () => {
    serve([history, names(() => Promise.resolve({ data: { success: true, agents: { 'user_agent:desk': 'Dispatch desk' } } }))])
    expect(await shown()).toEqual(['Agent · Dispatch desk', 'Agent', 'Agent · Dispatch desk', ''])
    expect(calls('get').filter(([path]) => path.endsWith('/agents/by-name')).map(([, options]) => options))
      .toEqual([{ params: { agents: 'user_agent:desk,user_agent:removed' } }])
  })

  it('stays "Agent" when names cannot be read, and history is still shown', async () => {
    serve([history])
    expect(await shown()).toEqual(['Agent', 'Agent', 'Agent', ''])
  })
})
