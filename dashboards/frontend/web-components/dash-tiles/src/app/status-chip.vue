<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import type { StatusTone } from '../lib/table'

// The chip of a status. A table and a summary strip show the same one.
defineProps<{ text: string, tone: StatusTone }>()
</script>

<template>
  <span
    class="dash-table__status"
    part="status"
    :data-tone="tone"
    :title="text"
  ><span
    class="dash-table__status-dot"
    aria-hidden="true"
  /><span class="dash-table__status-text">{{ text }}</span></span>
</template>
