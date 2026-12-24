<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { densePlotMinimum } from '../lib/chart'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const props = defineProps<{ minimum?: number, minimumHeight?: number, wantedHeight?: number, denseLabels?: number, plotClass?: string }>()
const emit = defineEmits<{ measure: [size: { width: number, height: number }] }>()
const viewport = ref<HTMLElement | null>(null)
const width = ref(Infinity)
const minimum = computed(() => props.denseLabels === undefined ? props.minimum ?? 0 : densePlotMinimum(props.denseLabels, width.value))
const scrolls = computed(() => minimum.value > width.value)
let observer: ResizeObserver | undefined
onMounted(() => {
  if (!viewport.value || typeof ResizeObserver === 'undefined')
    return
  observer = new ResizeObserver(([entry]) => { 
    if (!entry)
      return
    width.value = entry.contentRect.width
    emit('measure', { width: entry.contentRect.width, height: entry.contentRect.height ?? 0 })
  })
  observer.observe(viewport.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div
    class="dash-chart__viewport-group"
    :data-plot-wanted="wantedHeight"
    :style="minimumHeight ? { '--dash-plot-minimum': `${minimumHeight}px` } : undefined"
  >
    <div
      ref="viewport"
      class="dash-chart__viewport"
      :class="{ 'dash-chart__viewport--scrolls': scrolls }"
      :tabindex="scrolls ? 0 : undefined"
      :role="scrolls ? 'region' : undefined"
      :aria-label="scrolls ? 'Scrollable chart' : undefined"
    >
      <div
        class="dash-chart__plot"
        part="plot"
        :class="plotClass"
        :style="{ minWidth: `${minimum}px` }"
      >
        <slot />
      </div>
    </div>
    <p
      v-if="scrolls"
      class="dash-chart__scroll-cue"
    >
      Scroll horizontally to see the full chart
    </p>
  </div>
</template>
