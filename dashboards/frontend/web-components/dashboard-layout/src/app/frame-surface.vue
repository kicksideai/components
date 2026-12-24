<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Card from 'primevue/card'
import type { SurfaceBase } from '../types'

// `base` is the core drawing of the tile's surface type. `plain` keeps the body, content and footer of the
// card and draws no Card, so the frame has the same box, content area and footer area (research D2).
withDefaults(defineProps<{ inline?: boolean, base?: SurfaceBase }>(), { inline: false, base: 'card' })
</script>

<template>
  <div
    v-if="inline"
    class="frame__content"
  >
    <slot />
  </div>
  <div v-else-if="base === 'plain'">
    <div class="frame__body">
      <div class="frame__content">
        <slot />
      </div>
      <div
        v-if="$slots.footer"
        class="frame__footer"
      >
        <slot name="footer" />
      </div>
    </div>
  </div>
  <Card
    v-else
    class="frame__card"
    :pt="{ body: { class: 'frame__body' }, content: { class: 'frame__content' }, footer: { class: 'frame__footer' } }"
  >
    <template #content>
      <slot />
    </template>
    <template #footer>
      <slot name="footer" />
    </template>
  </Card>
</template>
