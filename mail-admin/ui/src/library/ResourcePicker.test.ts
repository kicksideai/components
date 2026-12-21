// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { createApp, h, nextTick, provide, ref } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { mailContextKey, type MailContext } from '../context'
import { ApiError } from '../api'
import type { LibraryPage, LibraryRow, ResourceKind } from '../types'
import ResourcePicker from './ResourcePicker.vue'

interface Deferred {
  answer: (page: Pick<LibraryPage, 'items' | 'next_cursor'>) => void
  fail: (error: unknown) => void
}

const frame = () => new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
const settle = async () => {
  await new Promise(resolve => setTimeout(resolve, 0))
  await frame()
  await frame()
  for (let turn = 0; turn < 20; turn++) {
    await nextTick()
    await Promise.resolve()
  }
}

const standard: LibraryRow = {
  kind: 'base',
  name: 'standard',
  title: 'Standard frame',
  description: '',
  state: 'customized',
  revision: 1,
}
const compact: LibraryRow = {
  kind: 'base',
  name: 'compact',
  title: 'Compact frame',
  description: '',
  state: 'created',
  revision: 1,
}

let close = () => {}
afterEach(() => {
  close()
  close = () => {}
  vi.clearAllMocks()
})

function mountPicker(options: {
  kind?: ResourceKind
  label?: string
  initial?: string | null
  known?: LibraryRow[]
} = {}) {
  const reads: Deferred[] = []
  const titles = new Map<string, string>((options.known ?? []).map(row => [`${row.kind}/${row.name}`, row.title]))
  const model = ref<string | null | undefined>(options.initial ?? null)
  const library = {
    search: vi.fn(
      () =>
        new Promise<LibraryPage>((resolve, reject) => {
          reads.push({
            answer: page => {
              for (const item of page.items) titles.set(`${item.kind}/${item.name}`, item.title)
              resolve(page as LibraryPage)
            },
            fail: error => reject(error),
          })
        }),
    ),
    title: vi.fn((kind: ResourceKind, name: string) => titles.get(`${kind}/${name}`)),
    find: vi.fn(),
    exists: vi.fn(),
    remember: vi.fn(),
    patch: vi.fn(),
    refresh: vi.fn(),
    lookupError: ref(''),
  }
  const context = {
    library,
    capabilities: ref(undefined),
    delivery: ref(undefined),
    go: vi.fn(),
    create: vi.fn(),
    upload: vi.fn(),
    setDirty: vi.fn(),
    setTitle: vi.fn(),
  } as unknown as MailContext

  const root = document.createElement('div')
  document.body.append(root)
  const app = createApp({
    setup() {
      provide(mailContextKey, context)
      return () =>
        h(ResourcePicker, {
          kind: options.kind ?? 'base',
          label: options.label ?? 'Base template',
          placeholder: 'Choose a base template…',
          modelValue: model.value,
          'onUpdate:modelValue': (value: string | null | undefined) => {
            model.value = value
          },
        })
    },
  }).use(PrimeVuePlugin)
  app.mount(root)
  close = () => {
    app.unmount()
    root.remove()
  }
  return {
    reads,
    click: () => root.querySelector<HTMLElement>('[role=combobox]')!.click(),
    triggerText: () => root.querySelector('.p-select-label')?.textContent?.trim() ?? '',
    overlay: () => root.querySelector<HTMLElement>('.p-select-overlay'),
    overlayText: () => root.querySelector('.p-select-overlay')?.textContent ?? '',
  }
}

describe('ResourcePicker', () => {
  it('opens at the first click, closes at the second while loading, and shows rows when they arrive', async () => {
    const picker = mountPicker()
    await settle()

    picker.click()
    await settle()
    expect(picker.reads).toHaveLength(1)
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading base templates…')
    expect(picker.overlayText()).not.toContain('Nothing to choose yet.')

    picker.click()
    await settle()
    expect(picker.overlay()).toBeNull()

    picker.click()
    await settle()
    expect(picker.reads).toHaveLength(1)
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading base templates…')

    picker.reads[0]!.answer({ items: [standard, compact] })
    await settle()
    expect(picker.overlayText()).toContain('Standard frame')
    expect(picker.overlayText()).toContain('Compact frame')
    expect(picker.overlayText()).not.toContain('Loading base templates…')
  })

  it('keeps the chosen value visible and reports loading and errors when a resource is already chosen', async () => {
    const picker = mountPicker({ initial: 'standard', known: [standard] })
    await settle()
    expect(picker.triggerText()).toContain('Standard frame')

    picker.click()
    await settle()
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading base templates…')
    expect(picker.triggerText()).toContain('Standard frame')

    picker.click()
    await settle()
    expect(picker.overlay()).toBeNull()
    expect(picker.triggerText()).toContain('Standard frame')

    picker.click()
    await settle()
    picker.reads[0]!.fail(new ApiError({ error: 'The mail library is offline.' }, 'List library', 503))
    await settle()
    expect(picker.overlayText()).toContain('The choices could not be loaded. Try again in a moment.')
    expect(picker.overlayText()).not.toContain('Loading base templates…')
    expect(picker.triggerText()).toContain('Standard frame')

    const retry = [...picker.overlay()!.querySelectorAll<HTMLElement>('button')].find(
      node => node.textContent?.trim() === 'Retry',
    )
    expect(retry).toBeDefined()
    retry!.click()
    await settle()
    expect(picker.reads).toHaveLength(2)
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading base templates…')
    expect(picker.triggerText()).toContain('Standard frame')

    picker.reads[1]!.answer({ items: [standard, compact] })
    await settle()
    expect(picker.overlayText()).toContain('Compact frame')
    expect(picker.overlayText()).not.toContain('Loading base templates…')
    expect(picker.triggerText()).toContain('Standard frame')
  })

  it('shows the failure reason and retries when the list has no chosen value', async () => {
    const picker = mountPicker()
    await settle()

    picker.click()
    await settle()
    picker.reads[0]!.fail(new ApiError({ error: 'Access denied', details: { code: 'mail_library_denied' } }, 'List library', 403))
    await settle()
    expect(picker.overlayText()).toContain('Ask an administrator to grant you access to the mail library.')
    expect(picker.overlayText()).not.toContain('Loading base templates…')
    expect(picker.overlayText()).not.toContain('Nothing to choose yet.')

    const retry = [...picker.overlay()!.querySelectorAll<HTMLElement>('button')].find(
      node => node.textContent?.trim() === 'Retry',
    )
    expect(retry).toBeDefined()
    retry!.click()
    await settle()
    expect(picker.reads).toHaveLength(2)
    expect(picker.overlay()).not.toBeNull()
    expect(picker.overlayText()).toContain('Loading base templates…')
  })

  it('shows nothing to choose only after an answer without rows', async () => {
    const picker = mountPicker()
    await settle()

    picker.click()
    await settle()
    expect(picker.overlayText()).toContain('Loading base templates…')
    expect(picker.overlayText()).not.toContain('Nothing to choose yet.')

    picker.reads[0]!.answer({ items: [] })
    await settle()
    expect(picker.overlayText()).toContain('Nothing to choose yet.')
    expect(picker.overlayText()).not.toContain('Loading base templates…')
  })
})
