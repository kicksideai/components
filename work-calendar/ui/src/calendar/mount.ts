// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import type { App } from 'vue'
import CalendarRoot from './CalendarRoot.vue'

// The date picker begins its weeks on Monday, like the month.
const mondayWeeks = {
  install(app: App) {
    app.config.globalProperties.$primevue.config.locale!.firstDayOfWeek = 1
  },
}

export const config = { rootComponent: CalendarRoot, plugins: [PrimeVuePlugin, mondayWeeks] }
