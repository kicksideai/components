// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Each placement view is one element with the host theme and the module stylesheet.
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { WippyVueElement, define } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import type { Component } from 'vue'

export type Props = Record<string, unknown>

export function view(url: string, root: Component, propsSchema: WippyPropsSchema, stylesText: string) {
  class Element extends WippyVueElement<Props, Record<string, unknown>> {
    static get wippyConfig(): WippyElementConfig<Props> {
      return { propsSchema, hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const, inlineCss: stylesText }
    }

    static get vueConfig() {
      return { rootComponent: root, plugins: [PrimeVuePlugin] }
    }
  }
  define(url, Element)
  return Element
}
