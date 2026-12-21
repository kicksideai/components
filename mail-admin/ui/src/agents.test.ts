// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { activity } from './api'
import { originText } from './copy'
import { calls, get, message, ok, serve } from './test/fixtures'

const registered = 'app.agents:writer'
const own = 'user_agent:01890000-0000-7000-8000-000000000001'
const removed = 'user_agent:01890000-0000-7000-8000-000000000002'
const origin = (id: string) => ({ kind: 'agent', id, label: 'Agent' })
const history = get('/api/v1/mail/activity', () => ok({ items: [
  message('one', { origin: origin(registered) }), message('two', { origin: origin(own) }),
  message('three', { origin: origin(removed) }), message('four', { origin: origin(own) }), message('five'),
] }))
const names = (reply: () => Promise<unknown>) => get('/api/v1/agents/by-name', reply)
// The platform's answer: titles keyed by the identifiers that were asked for.
const titles = { data: { success: true, agents: { [registered]: 'Writer', [own]: 'Dispatch desk' } } }

describe('the agent named in mail history', () => {
  it('is shown after the page, by the title read for its id', async () => {
    let answer: (value: unknown) => void = () => {}
    serve([history, names(() => new Promise(resolve => { answer = resolve }))])
    const page = await activity.list({})
    const shown = () => page.items.map(item => originText(item.origin))
    expect(shown()).toEqual(['Agent', 'Agent', 'Agent', 'Agent', ''])
    answer(titles)
    await flushPromises()
    expect(shown()).toEqual(['Agent · Writer', 'Agent · Dispatch desk', 'Agent', 'Agent · Dispatch desk', ''])
    expect(calls('get').filter(([path]) => path.endsWith('/agents/by-name')).map(([, options]) => options))
      .toEqual([{ params: { agents: [registered, own, removed].join(',') } }])
  })

  it('stays "Agent" for an agent that is gone, though it had a title before', async () => {
    serve([history, names(() => Promise.resolve(titles))])
    await activity.list({})
    await flushPromises()
    serve([history, names(() => Promise.resolve({ data: { success: true, agents: {} } }))])
    const page = await activity.list({})
    await flushPromises()
    expect(page.items.map(item => originText(item.origin))).toEqual(['Agent', 'Agent', 'Agent', 'Agent', ''])
  })

  it('stays "Agent" when names cannot be read, and history is still shown', async () => {
    serve([get('/api/v1/mail/activity', () => ok({ items: [message('one', { origin: origin('app.agents:unread') })] }))])
    const page = await activity.list({})
    await flushPromises()
    expect(page.items.map(item => originText(item.origin))).toEqual(['Agent'])
  })
})
