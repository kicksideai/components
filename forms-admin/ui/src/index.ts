// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define, lazyVueConfig, type WippyElementConfig } from '@wippy-fe/webcomponent-vue'
import stylesText from './style.css?inline'
import pkg from '../package.json'

class FormsElement extends WippyVueElement {
  static get wippyConfig(): WippyElementConfig {
    return {
      propsSchema: pkg.wippy.props,
      hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl'] as const,
      containerClasses: ['forms-mount'],
      inlineCss: stylesText,
    }
  }
  static get vueConfig() {
    return lazyVueConfig(() => import('./lazy-mount').then((module) => module.mountConfig), {
      surface: 'page',
      loading: 'Loading Forms…',
      failed: 'Could not load Forms. Reload to try again.',
      timeout: 30000,
    })
  }
}
export async function webComponent() {
  return FormsElement
}
define(import.meta.url, FormsElement)
