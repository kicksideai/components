// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
import stylesText from './style.css?inline'
import pkg from '../package.json'

class FormsElement extends WippyVueElement {
  static get wippyConfig() {
    return {
      propsSchema: pkg.wippy.props,
      hostCssKeys: ['themeConfigUrl' as const],
      containerClasses: ['forms-mount'],
      inlineCss: stylesText,
    }
  }
  static get vueConfig() {
    return lazyVueConfig(
      () =>
        import('./App.vue').then(({ default: rootComponent }) => ({
          rootComponent,
        })),
      {
        surface: 'page',
        loading: 'Loading Forms…',
        failed: 'Could not load Forms. Reload to try again.',
        timeout: 30000,
      },
    )
  }
}
export async function webComponent() {
  return FormsElement
}
define(import.meta.url, FormsElement)
