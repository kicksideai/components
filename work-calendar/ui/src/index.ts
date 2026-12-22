// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyVueElement, define, lazyVueConfig } from '@wippy-fe/webcomponent-vue'
import type { WippyElementConfig, WippyPropsSchema } from '@wippy-fe/webcomponent-vue'
import stylesText from './styles.css?inline'
import type { CalendarEvents, CalendarProps } from './calendar/protocol'

const propsSchema: WippyPropsSchema = {
  type: 'object',
  properties: { 'board-id': { type: 'string' }, 'can-write': { type: 'boolean', default: false }, sequence: { type: 'integer' } },
}

class CalendarElement extends WippyVueElement<CalendarProps, CalendarEvents> {
  static get wippyConfig(): WippyElementConfig<CalendarProps> {
    return { propsSchema, containerClasses: ['calendar-mount'], hostCssKeys: ['themeConfigUrl', 'primeVueCssUrl', 'iframeCssUrl'] as const, inlineCss: stylesText }
  }
  static get vueConfig() {
    return lazyVueConfig(() => import('./calendar/mount').then(module => module.config), { surface: 'compact', loading: 'Loading calendar…', failed: 'Could not load the calendar. Reload the page to try again.', delay: 200, timeout: 30000 })
  }
}
export async function webComponent() { return CalendarElement }
define(import.meta.url, CalendarElement)
