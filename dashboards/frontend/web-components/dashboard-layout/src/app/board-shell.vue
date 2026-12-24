<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, h, ref, watch } from 'vue'
import type { FunctionalComponent } from 'vue'
import { useComponentProps } from '../constants'
import { parseInspectWidth } from '../lib/inspect'
import DashboardBoard from './dashboard-board.vue'

// Inspect mode wraps the board so it can scroll sideways at a fixed width.
// A width outside 364 to 3840 is no inspect mode.
const props = useComponentProps()
const boardLayer = ref<HTMLElement | null>(null)
const inspecting = computed(() => parseInspectWidth(props.value.inspectWidth) !== null)

// The page CSS (contracts/page-css.md). The compiler has put `.board ` in front of every selector. The text goes in
// as the text of one style element in this shadow root, so it never reaches the document. A Vue template drops a
// style tag, so a render function makes the element. It comes after the board in the mount point, and so after every
// style that the element added to the shadow root before it: a page rule wins over a board default of equal weight.
const pageCss = computed(() => {
  const css = props.value.pageCss
  return typeof css === 'string' && css.trim() !== '' ? css : ''
})
watch([pageCss, () => props.value.pageRevision], () => {
  boardLayer.value?.getRootNode().dispatchEvent(new Event('dash-page-colors'))
}, { flush: 'post' })

const PageCssStyle: FunctionalComponent<{ css: string }> = attrs => h('style', { 'data-page-css': '' }, attrs.css)
PageCssStyle.props = ['css']
</script>

<template>
  <div
    v-if="inspecting"
    class="board-inspect"
    data-inspect-shell
  >
    <DashboardBoard :board-layer="boardLayer" />
  </div>
  <DashboardBoard v-else :board-layer="boardLayer" />
  <PageCssStyle
    v-if="pageCss"
    :css="pageCss"
  />
  <div ref="boardLayer" class="board-layer" />
</template>
