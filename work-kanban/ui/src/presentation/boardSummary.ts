// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onScopeDispose, shallowRef, watch } from 'vue'
import { statusSeverity, type StatusDescriptor } from './context'

export interface StateCount { state: string, count: number }

export function summaryText(counts: readonly StateCount[], statuses: readonly StatusDescriptor[]): string {
  const tones = new Map(statuses.map(status => [status.id, statusSeverity(status)]))
  let open = 0
  let started = 0
  let blocked = 0
  for (const { count, state } of counts) {
    const tone = tones.get(state)
    if (tone !== 'success') open += count
    if (tone === 'info') started += count
    if (tone === 'danger') blocked += count
  }
  return `${open.toLocaleString()} open · ${started.toLocaleString()} in progress · ${blocked.toLocaleString()} blocked`
}

interface Options {
  board: () => string
  statuses: () => readonly StatusDescriptor[]
  // The counts of the columns the Board tab shows, when it shows the whole board.
  counted: () => readonly StateCount[] | undefined
  // The state of the board another tab shows; its counts are read from there.
  seen: () => number | undefined
  read: (sequence: number) => Promise<readonly StateCount[]>
}

// useBoardSummary is the line under the board's name, the same on every tab.
export function useBoardSummary(options: Options) {
  const counts = shallowRef<readonly StateCount[]>()
  const begin = latestRequest()
  watch(options.board, () => { begin(); counts.value = undefined }, { flush: 'sync' })
  watch(options.counted, shown => {
    if (!shown) return
    begin()
    counts.value = shown
  }, { immediate: true })
  watch(options.seen, async sequence => {
    if (sequence === undefined) return
    const current = begin()
    try {
      const read = await options.read(sequence)
      if (current()) counts.value = read
    } catch {
      // The tab reports a board it cannot read; the line then makes no claim about it.
      if (current()) counts.value = undefined
    }
  }, { immediate: true })
  onScopeDispose(() => begin())
  return computed(() => counts.value && summaryText(counts.value, options.statuses()))
}
