<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
defineProps<{ offset: number; more?: boolean; size: number; busy: boolean; label: string }>()
defineEmits<{ change: [offset: number] }>()
</script>
<template>
  <nav v-if="offset || more" :aria-label="label" class="line">
    <button class="kx-btn kx-btn-ghost" :disabled="busy || !offset" @click="$emit('change', offset - size)">
      Previous
    </button>
    <small>Page {{ 1 + Math.floor(offset / size) }}</small>
    <button class="kx-btn kx-btn-ghost" :disabled="busy || !more" @click="$emit('change', offset + size)">
      Next
    </button>
  </nav>
</template>
