// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

// Component tests of the artifact tile: the real component, the real tile helper and the real watcher that turns the
// state of the optional input `main` into the tile's own state, with the Host proxy mocked. The HTTP layer is the
// proxy's `api`, so the helper reads through it as it does in the Host.

const hoisted = vi.hoisted(() => ({
  props: null as unknown,
  events: [] as Array<{ name: string, detail: Record<string, unknown> }>,
  get: null as unknown as (url: string) => { status: number, data: unknown },
  loaded: [] as string[],
}))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => hoisted.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => {
    hoisted.events.push({ name, detail })
  },
}))

vi.mock('@wippy-fe/proxy', () => ({
  api: {
    get: (url: string) => Promise.resolve(hoisted.get(url)),
    post: () => Promise.reject(new Error('unused')),
  },
  on: () => () => {},
  loadByTagName: (tag: string) => {
    hoisted.loaded.push(tag)
    return Promise.resolve()
  },
}))

const { default: DashArtifact } = await import('./dash-artifact.vue')
const { MARKDOWN_ATTRIBUTES, MARKDOWN_TAGS } = await import('../lib/markdown')

const ready = (data: unknown) => ({ status: 200, data: { state: 'ready', data } })
const failed = (error: Record<string, unknown>) => ({ status: 200, data: { state: 'failed', error } })

const MAIN_SOURCE = { main: { url: '/pts/main', args: {}, refresh_ms: null, live_topic: null, required: false } }

/** The `render-state` events of the tile, in order. */
const states = () => hoisted.events.filter(e => e.name === 'render-state').map(e => e.detail)

function mountTile(attrs: Record<string, unknown>) {
  const props = ref<Record<string, unknown>>({ 'tile-id': 'art', 'request-id': 'r1:art', ...attrs })
  hoisted.props = props as Ref<Record<string, unknown>>
  const wrapper = mount(DashArtifact)
  return { wrapper, props }
}

async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 20))
  await flushPromises()
}

beforeEach(() => {
  hoisted.events.length = 0
  hoisted.loaded.length = 0
  hoisted.get = () => ({ status: 404, data: null })
})

afterEach(() => {
  document.body.replaceChildren()
})

describe('the artifact tile', () => {
  it('an artifact tile whose optional input main answers failed with invalid_options reports status error with the code and the field, and not partial', async () => {
    hoisted.get = () => failed({ code: 'invalid_options', message: 'The record has no artifact_id.', input: 'main', field: 'artifact_id' })
    const { wrapper } = mountTile({ 'options': { artifact_type: 'page' }, 'data-sources': MAIN_SOURCE })
    await settle()
    const last = states()[states().length - 1]
    expect(last.status).toBe('error')
    expect(last.error).toEqual({ code: 'invalid_options', message: 'The record has no artifact_id.', field: 'artifact_id' })
    expect(last.completeness).toBeUndefined()
    expect(last.missing_inputs).toBeUndefined()
    // Nothing is shown for the artifact.
    expect(wrapper.find('w-artifact').exists()).toBe(false)
    wrapper.unmount()
  })

  it('shows the artifact that the record of main names, and reports ready', async () => {
    hoisted.get = () => ready({ artifact_id: 'app.views:iframe-demo' })
    const { wrapper } = mountTile({ 'options': { artifact_type: 'page' }, 'data-sources': MAIN_SOURCE })
    await settle()
    expect(wrapper.find('w-artifact').attributes('id')).toBe('app.views:iframe-demo')
    expect(wrapper.find('w-artifact').attributes('type')).toBe('page')
    expect(states()[states().length - 1].status).toBe('ready')
    wrapper.unmount()
  })

  it('clears the failure when main is read again and is ready', async () => {
    let calls = 0
    hoisted.get = () => (calls++ === 0
      ? failed({ code: 'invalid_options', message: 'The record has no artifact_id.', field: 'artifact_id' })
      : ready({ artifact_id: 'a-2' }))
    const { wrapper, props } = mountTile({ 'options': { artifact_type: 'page' }, 'data-sources': MAIN_SOURCE })
    await settle()
    expect(states()[states().length - 1].status).toBe('error')
    // The board asks main to read again (a refresh): a new request-id and a higher counter.
    props.value = { ...props.value, 'request-id': 'r2:art', 'data-sources': { main: { ...MAIN_SOURCE.main, refresh: 1 } } }
    await settle()
    expect(states()[states().length - 1].status).toBe('ready')
    expect(wrapper.find('w-artifact').attributes('id')).toBe('a-2')
    wrapper.unmount()
  })

  it('an artifact tile whose artifact_id parameter has no value shows the empty state', async () => {
    const { wrapper, props } = mountTile({ 'options': { artifact_id: { $param: 'pick' }, artifact_type: 'page' }, 'params': { pick: null } })
    await settle()
    expect(states()[states().length - 1]).toEqual({ request_id: 'r1:art', status: 'empty', has_data: false })
    expect(wrapper.find('w-artifact').exists()).toBe(false)
    // A value arrives: the tile shows that artifact.
    props.value = { ...props.value, 'params': { pick: 'app.views:iframe-demo' } }
    await settle()
    expect(wrapper.find('w-artifact').attributes('id')).toBe('app.views:iframe-demo')
    expect(states()[states().length - 1].status).toBe('ready')
    wrapper.unmount()
  })

  it('an artifact tile whose props parameter has no value shows the empty state and loads no component', async () => {
    const { wrapper, props } = mountTile({
      'options': { tag: 'wc-thread-picker', props: { 'thread-id': { $param: 'thread' }, 'mode': 'a' } },
      'params': { thread: null },
    })
    await settle()
    expect(states()[states().length - 1]).toEqual({ request_id: 'r1:art', status: 'empty', has_data: false })
    expect(hoisted.loaded).toEqual([])
    expect(wrapper.find('[data-artifact-kind="none"]').exists()).toBe(true)
    // With the value, the component loads.
    props.value = { ...props.value, 'params': { thread: '42' } }
    await settle()
    expect(hoisted.loaded).toEqual(['wc-thread-picker'])
    expect(states()[states().length - 1].status).toBe('ready')
    wrapper.unmount()
  })

  it('reports an invalid option of its own as status error with the field', async () => {
    const { wrapper } = mountTile({ options: { artifact_id: 'a', artifact_type: 'widget' } })
    await settle()
    const last = states()[states().length - 1]
    expect(last.status).toBe('error')
    expect(last.error).toMatchObject({ code: 'invalid_options', field: 'artifact_type' })
    wrapper.unmount()
  })

  it('gives the markdown component the tags and attributes of the text tile', async () => {
    const { wrapper } = mountTile({ options: { tag: 'wippy-markdown', props: { 'content': '**A note**', 'allowed-tags': ['p'], 'Allowed-Attributes': { p: ['id'] } } } })
    await settle()
    const shown = wrapper.element.querySelector('wippy-markdown')!
    expect(shown.getAttribute('content')).toBe('**A note**')
    expect(shown.getAttribute('allowed-tags')).toBe(MARKDOWN_TAGS)
    expect(shown.getAttribute('allowed-attributes')).toBe(MARKDOWN_ATTRIBUTES)
    wrapper.unmount()
  })

  it('shows the error state for a component of the dashboards, and loads nothing', async () => {
    const { wrapper } = mountTile({ options: { tag: 'dash-kpi' } })
    await settle()
    expect(hoisted.loaded).toEqual([])
    expect(states()[states().length - 1]).toMatchObject({ status: 'error', error: { code: 'invalid_options', field: 'tag' } })
    wrapper.unmount()
  })
})
