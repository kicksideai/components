// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import { WippyVueElement, define } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps } from './types'
import PimApp from './app/PimApp.vue'
import stylesText from './styles.css?inline'
import pkg from '../package.json'

interface Events { navigate: { route: string } }

class KicksidePimElement extends WippyVueElement<ComponentProps, Events> {
  static get wippyConfig(): WippyElementConfig<ComponentProps> {
    return {
      propsSchema: pkg.wippy.props as WippyPropsSchema,
      hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const,
      inlineCss: stylesText,
    }
  }

  static get vueConfig() {
    return { rootComponent: PimApp, plugins: [PrimeVuePlugin] }
  }
}

export async function webComponent() {
  return KicksidePimElement
}

define(import.meta.url, KicksidePimElement)
