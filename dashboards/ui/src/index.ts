// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps } from './types'
import stylesText from './styles.css?inline'
import pkg from '../package.json'

class DashboardPageElement extends WippyVueElement<ComponentProps, Record<string, never>> {
  static get wippyConfig(): WippyElementConfig<ComponentProps> {
    return { propsSchema: pkg.wippy.props as WippyPropsSchema, hostCssKeys: ['themeConfigUrl'], inlineCss: stylesText }
  }

  static get vueConfig() {
    return { lazyConfig: () => import('./lazy-mount').then(module => module.mountConfig) }
  }
}

export async function webComponent() { return DashboardPageElement }
define(import.meta.url, DashboardPageElement)
