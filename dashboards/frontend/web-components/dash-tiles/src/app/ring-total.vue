<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { ringTotal } from '../lib/chart'
import type { ChartData } from '../lib/chart'
import { useFitText } from '../use-fit-text'

const props = defineProps<{ chart: ChartData, options: Record<string, unknown> }>()
const total = computed(() => ringTotal(props.chart, props.options))
const value = ref<HTMLElement | null>(null)
// A long number gets smaller, so that it never touches the ring.
useFitText(value, () => total.value?.text)
</script>

<template>
  <p
    v-if="total"
    class="dash-ring__centre dash-ring__total"
    part="total"
    :title="total.exact"
  >
    <strong
      ref="value"
      class="dash-ring__percentage"
    >{{ total.text }}</strong>{{ ' ' }}<span class="dash-ring__caption">{{ total.caption }}</span>
  </p>
</template>
