<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
// A scope's filters as the shared schema form from kickside/widgets.
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Message from 'primevue/message'
import { onMounted, ref } from 'vue'
import { ensureTag } from './mount'

const props = defineProps<{ schema: Record<string, unknown>; modelValue: Record<string, unknown> }>()
const emit = defineEmits<{ 'update:modelValue': [value: Record<string, unknown>] }>()
const state = ref<'pending' | 'failed' | 'ready'>('pending')
async function load() {
  state.value = 'pending'
  state.value = await ensureTag('wc-schema-form') ? 'ready' : 'failed'
}
onMounted(load)
function change(event: Event) {
  const value: unknown = (event as CustomEvent).detail
  if (value && typeof value === 'object' && !Array.isArray(value)) emit('update:modelValue', value as Record<string, unknown>)
}
</script>

<template>
  <div class="pim-stack tight">
    <wc-schema-form v-if="state === 'ready'" :schema="JSON.stringify(props.schema)" :config="JSON.stringify(modelValue)" @config-changed="change" />
    <span v-else-if="state === 'pending'" class="muted small" role="status">Filters are loading.</span>
    <Message v-else role="alert" severity="error">Filters could not be loaded. <Button type="button" @click="load" severity="secondary" outlined size="small">Retry</Button></Message>
    <Button type="button" class="pim-filter-clear" :disabled="!Object.keys(modelValue).length" @click="emit('update:modelValue', {})" severity="secondary" text size="small"><Icon icon="tabler:filter-off" aria-hidden="true" /> Clear filters</Button>
  </div>
</template>
