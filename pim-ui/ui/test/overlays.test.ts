// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeAll, expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import postcss from 'postcss'
import postcssImport from 'postcss-import'
import tailwind from 'tailwindcss'
import themeConfig from '@wippy-fe/theme/tailwind.config'
import Dialog from 'primevue/dialog'
import Drawer from 'primevue/drawer'
import Select from 'primevue/select'
import MultiSelect from 'primevue/multiselect'
import ConfirmDialog from 'primevue/confirmdialog'
import ConfirmationService from 'primevue/confirmationservice'
import { useConfirm } from 'primevue/useconfirm'

let themeCss = ''
beforeAll(async () => {
  const require = createRequire(import.meta.url)
  const theme = dirname(require.resolve('@wippy-fe/theme/theme-config.css'))
  const input = ['dialog', 'drawer', 'select', 'multiselect', 'confirmdialog'].map(name => `@import '${resolve(theme, 'primevue', name + '.css')}';`).join('\n')
  themeCss = (await postcss([postcssImport(), tailwind({ ...themeConfig, content: [{ raw: '<div class="p-dialog p-drawer p-select-overlay p-confirmdialog" />' }] })]).process(input, { from: undefined })).css
  expect(themeCss).not.toContain('@apply')
})

it.each(['select', 'multiselect', 'dialog', 'drawer', 'confirmdialog'])('opens a themed %s overlay inside its owning shadow root', async kind => {
  const host = document.createElement('div')
  document.body.append(host)
  const shadow = host.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = themeCss
  shadow.append(style)
  const target = document.createElement('div'); shadow.append(target)
  const surface = defineComponent({
    components: { Dialog, Drawer, Select, MultiSelect, ConfirmDialog },
    setup() { return { confirm: useConfirm() } },
    template: `<div><MultiSelect v-if="'${kind}' === 'multiselect'" :options="['First', 'Second']" appendTo="self" /><Select v-if="'${kind}' === 'select'" :options="['First', 'Second']" appendTo="self" /><Dialog v-if="'${kind}' === 'dialog'" :visible="true" header="Details">Item details</Dialog><Drawer v-if="'${kind}' === 'drawer'" :visible="true" header="Filters">Filter fields</Drawer><template v-if="'${kind}' === 'confirmdialog'"><ConfirmDialog /><span @click="confirm.require({ message: 'Apply changes?', header: 'Confirm' })" data-confirm>Open confirmation</span></template></div>`,
  })
  const wrapper = mount(surface, { attachTo: target, global: { plugins: [ConfirmationService] } })
  try {
    await flushPromises()
    if (kind === 'multiselect') await wrapper.get('.p-multiselect').trigger('click')
    if (kind === 'select') await wrapper.get('[role=combobox]').trigger('click')
    if (kind === 'confirmdialog') await wrapper.get('[data-confirm]').trigger('click')
    await flushPromises()
    const selector = kind === 'select' || kind === 'multiselect' ? '.p-' + kind + '-overlay' : '.p-' + kind
    const overlay = shadow.querySelector<HTMLElement>(selector)
    expect(overlay).not.toBeNull()
    expect(overlay!.getRootNode()).toBe(shadow)
    expect(document.querySelector(selector)).toBeNull()
    expect(style.sheet?.cssRules.length).toBeGreaterThan(0)
    expect(getComputedStyle(overlay!).display).not.toBe('none')
    const styledElement = kind === 'drawer' ? overlay!.querySelector('.p-drawer-header')! : overlay!
    const property = kind === 'drawer' ? 'padding' : 'borderRadius'
    expect(getComputedStyle(styledElement)[property]).not.toBe('')
  } finally { wrapper.unmount(); host.remove() }
})
