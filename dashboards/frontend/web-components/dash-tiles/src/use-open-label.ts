// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, ref, watch } from 'vue'

/**
 * The text of the open period in a plot, or its key in the legend when the plot has no free place for it. `state` names the
 * data and the width, and is null while there is no open point or no known size. The key takes height from the plot, so the
 * answer stays the same until the state changes: a chart never jumps between the two forms.
 */
export function useOpenLabel<T>(place: () => T | null, state: () => string | null) {
  const crowded = ref<string | null>(null)
  const placed = computed(place)
  const current = computed(state)
  watch([placed, current], ([label, key]) => {
    if (label === null && key !== null)
      crowded.value = key
  }, { immediate: true, flush: 'sync' })
  const inLegend = computed(() => current.value !== null && crowded.value === current.value)
  return { inLegend, label: computed(() => inLegend.value ? null : placed.value) }
}
