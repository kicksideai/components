// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import type { ComponentProps } from '../types'

// Component tests of the page CSS (Wave 2.0, task T204): the real board shell and the real board. The style element
// of the page CSS sits in the root of the board (the shadow root of the element in the app), never in the document.
// Only the layout package (it needs a real canvas) and the Host proxy are replaced, as in refresh.component.test.ts.

const hoisted = vi.hoisted(() => ({ props: null as unknown }))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => hoisted.props,
  useEvents: () => () => {},
  usePropsErrors: () => ref([]),
}))

vi.mock('@wippy-fe/proxy', () => ({
  loadByTagName: () => Promise.resolve(),
}))

vi.mock('../../vendor/layout', async () => {
  const vue = await import('vue')
  class LayoutManager {
    activeBreakpoint = 'default'
    declaration: { panels: Record<string, { component: unknown, props: Record<string, unknown> }> }
    constructor(declaration: LayoutManager['declaration']) {
      this.declaration = declaration
    }

    setLayout(declaration: LayoutManager['declaration']) {
      this.declaration = declaration
    }

    on() {
      return () => {}
    }
  }
  class LayoutValidationError extends Error {
    issues: Array<{ message: string }> = []
  }
  const LayoutManagerView = vue.defineComponent({
    props: { manager: { type: Object, required: true } },
    setup(props) {
      return () => vue.h('div', Object.entries((props.manager as LayoutManager).declaration.panels).map(
        ([id, entry]) => vue.h(entry.component as never, { ...entry.props, key: id }),
      ))
    },
  })
  return { LayoutManager, LayoutManagerView, LayoutValidationError }
})

const { default: BoardShell } = await import('./board-shell.vue')

const RULE = '.board [data-tile-name="x"] { outline: 3px solid red }'

function pageProps(extra: Partial<ComponentProps> = {}): ComponentProps {
  return {
    pageUrl: '/p/x',
    pageName: 'demo',
    params: {},
    layout: { layouts: { default: { direction: 'vertical', children: [{ panel: 'a', size: '200px' }] } } },
    tiles: { a: { name: 'x', tag: 'test-tile', data: {} } },
    ...extra,
  }
}

function mountShell(props: ComponentProps) {
  const state = ref(props) as Ref<ComponentProps>
  hoisted.props = state
  const wrapper = mount(BoardShell, { attachTo: document.body, global: { plugins: [[PrimeVue, { unstyled: true }]] } })
  return { wrapper, state }
}

afterEach(() => {
  document.body.replaceChildren()
  document.head.replaceChildren()
})

describe('the page CSS of the board', () => {
  it('draws one style element with the given text, after the board', async () => {
    const { wrapper } = mountShell(pageProps({ pageCss: RULE }))
    await flushPromises()
    const styles = wrapper.element.parentElement!.querySelectorAll('style[data-page-css]')
    expect(styles).toHaveLength(1)
    expect(styles[0].textContent).toBe(RULE)
    expect(document.head.querySelectorAll('style[data-page-css]')).toHaveLength(0)
    expect(document.head.textContent).not.toContain('outline')
    // It follows the board in the same root, so it comes after every style that the element put in before.
    expect(styles[0].previousElementSibling?.classList.contains('board')).toBe(true)
    wrapper.unmount()
  })

  it('also draws it in inspect mode, beside the shell', async () => {
    const { wrapper } = mountShell(pageProps({ pageCss: RULE, inspectWidth: '768' }))
    await flushPromises()
    expect(wrapper.find('[data-inspect-shell]').exists()).toBe(true)
    expect(wrapper.element.parentElement!.querySelectorAll('style[data-page-css]')).toHaveLength(1)
    wrapper.unmount()
  })

  it('changes the text with the prop and keeps one element', async () => {
    const { wrapper, state } = mountShell(pageProps({ pageCss: RULE }))
    await flushPromises()
    const next = '.board { color: blue }'
    state.value = { ...state.value, pageCss: next }
    await nextTick()
    const styles = wrapper.element.parentElement!.querySelectorAll('style[data-page-css]')
    expect(styles).toHaveLength(1)
    expect(styles[0].textContent).toBe(next)
    wrapper.unmount()
  })

  it.each([['an empty text', ''], ['a text of spaces', '  \n '], ['a missing prop', undefined]])('draws no style element for %s', async (_label, css) => {
    const { wrapper } = mountShell(pageProps({ pageCss: css }))
    await flushPromises()
    expect(wrapper.element.parentElement!.querySelectorAll('style[data-page-css]')).toHaveLength(0)
    wrapper.unmount()
  })

  it('removes the element when the prop becomes empty, and brings it back', async () => {
    const { wrapper, state } = mountShell(pageProps({ pageCss: RULE }))
    await flushPromises()
    const query = () => wrapper.element.parentElement!.querySelectorAll('style[data-page-css]')
    expect(query()).toHaveLength(1)
    state.value = { ...state.value, pageCss: '' }
    await nextTick()
    expect(query()).toHaveLength(0)
    state.value = { ...state.value, pageCss: RULE }
    await nextTick()
    expect(query()).toHaveLength(1)
    wrapper.unmount()
  })

  it('keeps text that looks like markup as text, and puts nothing in the document head', async () => {
    const tricky = '.board::after { content: "</style><script>window.__pwned = 1</script>" }'
    const { wrapper } = mountShell(pageProps({ pageCss: tricky }))
    await flushPromises()
    const styles = wrapper.element.parentElement!.querySelectorAll('style[data-page-css]')
    expect(styles).toHaveLength(1)
    expect(styles[0].textContent).toBe(tricky)
    expect(wrapper.element.parentElement!.querySelectorAll('script')).toHaveLength(0)
    // PrimeVue may add its own style element to the head. None of it carries the page CSS.
    expect(document.head.querySelectorAll('style[data-page-css]')).toHaveLength(0)
    expect(document.head.textContent).not.toContain('pwned')
    wrapper.unmount()
  })
})
