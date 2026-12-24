// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'

const host = vi.hoisted(() => ({ props: null as unknown, text: '' as unknown, markdown: 'ready' as 'ready' | 'failed' }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => () => {},
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: { text: host.text } } }) },
  on: () => () => {},
  loadByTagName: () => host.markdown === 'failed' ? Promise.reject(new Error('Markdown unavailable')) : Promise.resolve(),
}))

const { default: DashText } = await import('./dash-text.vue')

const SENTENCE = 'I spent EUR 2,729.62 in November 2026, up 4.21% from October 2026; spending is projected to reach EUR 2,977.33 in December 2026.'

beforeEach(() => {
  host.markdown = 'ready'
})
afterEach(() => vi.restoreAllMocks())

async function show(text: unknown, options: Record<string, unknown> = {}) {
  host.text = text
  host.props = ref({
    'tile-id': 'note', 'request-id': 'r1:note', 'options': options, 'fields': {}, 'data-sources': { main: { url: '/point', args: {} } },
  })
  const wrapper = mount(DashText)
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 10))
  await flushPromises()
  return wrapper
}

describe('the label of the text tile', () => {
  it('shows options.label above the text, with the element and the look of the label of a KPI', async () => {
    const wrapper = await show(SENTENCE, { label: 'State of my finances' })
    const label = wrapper.get('.dash-text__label')
    expect(label.element.tagName).toBe('P')
    expect(label.attributes('part')).toBe('label')
    expect(label.text()).toBe('State of my finances')
    // The label comes before the text.
    const nodes = [...wrapper.get('.dash-text').element.children]
    expect(nodes.indexOf(label.element)).toBeLessThan(nodes.indexOf(wrapper.get('wippy-markdown').element))
    wrapper.unmount()
  })

  it('draws nothing more without a label, or with an empty one', async () => {
    for (const options of [{}, { label: '' }, { label: '   ' }, { label: 5 }]) {
      const wrapper = await show('A note.', options)
      expect(wrapper.find('.dash-text__label').exists(), JSON.stringify(options)).toBe(false)
      expect(wrapper.get('.dash-text').classes()).not.toContain('dash-text--labelled')
      wrapper.unmount()
    }
  })

  it('shows the label above the plain text when the Markdown renderer is missing, and above "No value"', async () => {
    host.markdown = 'failed'
    const plain = await show('A note.', { label: 'Notes' })
    expect(plain.get('.dash-text__label').text()).toBe('Notes')
    expect(plain.get('.dash-text__plain').text()).toBe('A note.')
    plain.unmount()
    const none = await show(null, { label: 'Notes' })
    expect(none.get('.dash-text__label').text()).toBe('Notes')
    expect(none.find('[data-missing]').exists()).toBe(true)
    none.unmount()
  })

  it('shows a heading of the text once, and not the label with it', async () => {
    for (const text of ['# State of my finances\n\nI spent 12.', '## State of my finances ##\nI spent 12.', 'State of my finances\n===\nI spent 12.', '### **State of my finances:**\nI spent 12.']) {
      const wrapper = await show(text, { label: 'State of my finances' })
      expect(wrapper.find('.dash-text__label').exists(), JSON.stringify(text)).toBe(false)
      expect(wrapper.get('wippy-markdown').attributes('content')).toBe(text)
      wrapper.unmount()
    }
  })

  it('keeps the label when the heading says something else', async () => {
    const wrapper = await show('# Spending\n\nI spent 12.', { label: 'State of my finances' })
    expect(wrapper.get('.dash-text__label').text()).toBe('State of my finances')
    wrapper.unmount()
  })
})

describe('the statement of the text tile', () => {
  it('draws one short paragraph as the statement of the page', async () => {
    const wrapper = await show(SENTENCE, { label: 'State of my finances', size: 'note' })
    expect(wrapper.get('.dash-text').classes()).toContain('dash-text--statement')
    wrapper.unmount()
  })

  it('draws a long text, a list, a heading, a table and two paragraphs as before', async () => {
    const texts = [
      `${SENTENCE} ${SENTENCE}`,
      '- rent\n- food',
      '## Spending\nI spent 12.',
      '| a | b |\n|---|---|\n| 1 | 2 |',
      'First.\n\nSecond.',
    ]
    for (const text of texts) {
      const wrapper = await show(text, { label: 'Spending' })
      expect(wrapper.get('.dash-text').classes(), text).not.toContain('dash-text--statement')
      wrapper.unmount()
    }
  })

  it('draws a short text under a label with the statement class also in the plain fallback', async () => {
    host.markdown = 'failed'
    const wrapper = await show('Short.', { label: 'Mood' })
    expect(wrapper.get('.dash-text').classes()).toContain('dash-text--statement')
    expect(wrapper.find('.dash-text__plain').exists()).toBe(true)
    wrapper.unmount()
  })

  it('keeps a short text without a label as it was: a caption or a title is not a statement', async () => {
    for (const markdown of ['ready', 'failed'] as const) {
      host.markdown = markdown
      for (const options of [{}, { label: '' }, { label: '  ' }, { size: 'note' }]) {
        const wrapper = await show('Dates in UTC', options)
        expect(wrapper.get('.dash-text').classes(), `${markdown} ${JSON.stringify(options)}`).not.toContain('dash-text--statement')
        wrapper.unmount()
      }
    }
  })

  it('does not call a missing text a statement', async () => {
    const wrapper = await show(null, {})
    expect(wrapper.get('.dash-text').classes()).not.toContain('dash-text--statement')
    wrapper.unmount()
  })
})
