<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import type { Delta } from '../lib/kpi'

// The change of a reading. The arrow shows its direction, so only a screen reader gets the sign.
// A number card and a summary strip show the same chip.
const props = defineProps<{
  delta: Delta
  /** The earlier reading, for a chip that stands without it. */
  previous?: string
}>()
const arrow = computed(() => ({ up: '↑', down: '↓', flat: '→' })[props.delta.direction])
const words = computed(() => props.delta.words ?? { up: 'Increase', down: 'Decrease', flat: 'No change' }[props.delta.direction])
</script>

<template>
  <span
    class="dash-kpi__delta"
    part="delta"
    :class="`dash-kpi__delta--${delta.tone}`"
    :title="previous ? `Previous: ${previous}` : undefined"
  >
    <span aria-hidden="true">{{ arrow }}</span>
    <span
      v-if="!delta.words"
      class="dash-sr-only"
    >{{ delta.sign }}</span><span
      data-amount
      :aria-hidden="delta.words ? 'true' : undefined"
    >{{ delta.amount }}</span>
    <span class="dash-sr-only">{{ words }}{{ previous ? `, previous ${previous}` : '' }}</span>
  </span>
</template>
