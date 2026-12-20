// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { shallowRef, watch, onUnmounted, type Ref } from 'vue'
import { inventory } from './api'
import type { StockResult } from './types'

type Page = { data: Ref<StockResult | null>; error: Ref<string>; readers: number }
const pages = new Map<string, Page>()
// Keep comma-separated UUIDs within a short request URL for every gateway.
const BATCH = 48

async function readPage(catalog: string, ids: string[]): Promise<StockResult> {
  const result: StockResult = { stock: [], held: [] }
  for (let start = 0; start < ids.length; start += BATCH) {
    const page = await inventory.stock(catalog, ids.slice(start, start + BATCH))
    result.stock.push(...page.stock)
    result.held.push(...page.held)
  }
  return result
}

// A page owns one stock read; its cells share the result until the last cell leaves.
export function useStockPage(selection: () => { catalog: string; ids: string[]; revision: number }) {
  const page = shallowRef<Page | null>(null)
  let release = () => {}
  watch(() => JSON.stringify(selection()), () => {
    release()
    const { catalog, ids, revision } = selection()
    if (!catalog || !ids.length) { page.value = null; return }
    const key = JSON.stringify([catalog, ids, revision])
    let entry = pages.get(key)
    if (!entry) {
      entry = { data: shallowRef(null), error: shallowRef(''), readers: 0 }
      pages.set(key, entry)
      const current = entry
      void readPage(catalog, ids).then(
        value => { current.data.value = value },
        error => { current.error.value = error instanceof Error ? error.message : 'Could not load stock.' },
      )
    }
    entry.readers++
    page.value = entry
    const held = entry
    release = () => { if (--held.readers === 0) pages.delete(key) }
  }, { immediate: true })
  onUnmounted(() => release())
  return page
}
