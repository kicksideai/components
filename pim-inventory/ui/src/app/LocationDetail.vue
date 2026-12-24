<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Tag from 'primevue/tag'
import { computed, onUnmounted, ref, watch } from 'vue'
import { on } from '@wippy-fe/proxy'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { useProps, useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { inventory } from '../api'
import type { Location } from '../types'

// The location a link points at: its title and code, or that it is gone.
const props = useProps<{ catalogId?: string; kind?: string; target?: string }>()
const locations = ref<Location[]>([])
const loaded = ref(false)
const error = ref('')
const begin = latestRequest()
const found = computed(() => locations.value.find((l) => l.location_id === props.value.target))

async function load() {
  const current = begin(), catalog = props.value.catalogId
  if (!catalog) { locations.value = []; return }
  error.value = ''
  loaded.value = false
  try {
    const result = await inventory.locations(catalog)
    if (current()) locations.value = result
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load locations.'
  } finally { if (current()) loaded.value = true }
}
let stop = () => {}
watch(() => props.value.catalogId, (catalog, previous) => {
  stop()
  stop = catalog ? on(`component.${catalog}`, () => { void load() }) : () => {}
  if (previous !== undefined) void load()
}, { immediate: true })
useHostVisibilityRefresh(load)
onUnmounted(() => { stop(); begin() })
</script>

<template>
  <span v-if="error" class="kx-err" role="alert">{{ error }}</span>
  <span v-else-if="found">{{ found.title }} <span class="muted small mono">{{ found.code }}</span><Tag v-if="!found.active" class="kx-tag-sm" style="margin-left: 6px" severity="warn">inactive</Tag></span>
  <Tag v-else-if="loaded" class="kx-tag-sm" severity="danger">unavailable</Tag>
  <span v-else class="muted">…</span>
</template>
