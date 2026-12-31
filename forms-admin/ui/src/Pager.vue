<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
defineProps<{ page: number; more?: boolean; busy: boolean; label: string }>()
defineEmits<{ change: [page: number] }>()
</script>
<template>
  <nav v-if="page || more" :aria-label="label" class="line pager">
    <button class="kx-btn kx-btn-ghost sm" :disabled="busy || !page" @click="$emit('change', page - 1)">
      Previous
    </button>
    <small>Page {{ page + 1 }}</small>
    <button class="kx-btn kx-btn-ghost sm" :disabled="busy || !more" @click="$emit('change', page + 1)">
      Next
    </button>
  </nav>
</template>
