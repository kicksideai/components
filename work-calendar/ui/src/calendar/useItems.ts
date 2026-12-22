// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onScopeDispose, ref, shallowRef } from 'vue'
import { entryOf } from '../model'
import type { Dates, Entry, Item, Schema } from '../types'
import { queryItems } from '../work'

const pageSize = 200

// The items of one selection, read page by page up to a limit. The rows stay until a newer read replaces them.
export function useItems(options: {
  board: () => string
  schema: () => Schema
  dates: () => Dates
  where: () => unknown
  limit: number
  failed: (error: unknown) => void
}) {
  const items = shallowRef<Item[]>([])
  const pending = ref(false)
  const loaded = ref(false)
  const cut = ref(false)
  const error = shallowRef<unknown>()
  const begin = latestRequest()
  const entries = computed<Entry[]>(() => items.value.map(item => entryOf(options.schema(), options.dates(), item)))

  // Answers true when its rows are the ones on screen.
  async function load(sequence?: number) {
    const current = begin()
    const where = options.where()
    pending.value = true
    error.value = undefined
    try {
      const rows = new Map<string, Item>()
      let after: unknown
      do {
        const page = await queryItems(options.board(), {
          where, order: [{ field: options.dates().due.code }], limit: Math.min(pageSize, options.limit - rows.size),
          ...(sequence === undefined ? {} : { min_seq: sequence }), ...(after === undefined ? {} : { after }),
        })
        if (!current()) return false
        for (const item of page.rows) rows.set(item.id, item)
        after = page.rows.length ? page.after : undefined
      } while (after !== undefined && rows.size < options.limit)
      items.value = [...rows.values()]
      cut.value = after !== undefined
      loaded.value = true
      return true
    } catch (problem) {
      if (!current()) return false
      error.value = problem
      options.failed(problem)
      return false
    } finally {
      if (current()) pending.value = false
    }
  }

  function clear() {
    begin()
    items.value = []
    pending.value = loaded.value = cut.value = false
    error.value = undefined
  }

  onScopeDispose(begin)
  return { entries, pending, loaded, cut, error, load, clear }
}
