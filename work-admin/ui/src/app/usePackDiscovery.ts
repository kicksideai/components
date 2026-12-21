// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { ref } from 'vue'
import { work } from '../api'
import type { Pack } from '../packs'
import type { BoardApp } from '../types'
import { formatApiError } from '../transport'

export function usePackDiscovery() {
  const packs = ref<Pack[]>([])
  const apps = ref<BoardApp[]>([])
  const loading = ref(false), error = ref('')
  const beginRead = latestRequest()

  async function load(stillOpen: () => boolean = () => true) {
    const current = beginRead()
    error.value = ''
    loading.value = true
    try {
      const catalog = await work.packs()
      if (current() && stillOpen()) {
        packs.value = catalog.packs
        apps.value = catalog.ui_apps
      }
    } catch (e) {
      if (current() && stillOpen()) error.value = formatApiError(e, 'Could not load packs.')
    } finally {
      if (current()) loading.value = false
    }
  }

  function reset() {
    beginRead()
    packs.value = []
    apps.value = []
    error.value = ''
    loading.value = false
  }

  return { packs, apps, loading, error, load, reset }
}
