<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Button from 'primevue/button'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onUnmounted, ref } from 'vue'
import { on } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { Icon } from '@iconify/vue'
import { pim } from '../api'
import { emptySlots, slotsOf } from '../placements'
import type { SchemaView, Slots } from '../types'
import { follow, go } from './route'
import { ensureTag } from './mount'
import ProductsGrid from './ProductsGrid.vue'

const props = defineProps<{ catalogId: string }>()

const schema = ref<SchemaView | null>(null)
const slots = ref<Slots>(emptySlots())
const title = ref('')
const error = ref('')
const mounted = ref<string[]>([])
const begin = latestRequest()

// Catalog-level plugin actions mount in the header once their tag loads.
const catalogActions = computed(() => slots.value.actions.filter(a => a.target === 'catalog'))
async function mountActions(current: () => boolean) {
  const ok = await Promise.all(catalogActions.value.map(async a => ((await ensureTag(a.tag)) ? a.tag : null)))
  if (current()) mounted.value = ok.filter((t): t is string => t !== null)
}

async function load() {
  const current = begin()
  error.value = ''
  try {
    const [view, catalog] = await Promise.all([pim.schema(props.catalogId), pim.catalogSummary(props.catalogId)])
    if (!current()) return
    schema.value = view
    slots.value = slotsOf(view)
    title.value = catalog.title || 'Untitled catalog'
    void mountActions(current)
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load the catalog.'
  }
}

const unsubscribe = on(`component.${props.catalogId}`, () => { void load() })
useHostVisibilityRefresh(load)
onUnmounted(() => { unsubscribe(); begin() })
</script>

<template>
  <ProductsGrid v-if="schema" :catalog-id="catalogId" :schema="schema" :slots="slots" :title="title">
    <template v-for="a in catalogActions" :key="a.tag">
      <component :is="a.tag" v-if="mounted.includes(a.tag)" :catalog-id="catalogId" product-ids="[]" target="catalog" @done="load" @navigate="follow" />
    </template>
  </ProductsGrid>
  <template v-else>
    <header class="kx-head">
      <Button type="button" text severity="secondary" size="small" aria-label="Back to catalogs" @click="go({ name: 'catalogs' })"><Icon icon="tabler:arrow-left" aria-hidden="true" /></Button>
      <div class="kx-head-icon"><Icon icon="tabler:packages" aria-hidden="true" /></div>
      <div class="kx-head-text"><h1 class="kx-title">{{ title || 'Catalog' }}</h1><p class="kx-head-sub">Products</p></div>
    </header>
    <div v-if="error" class="kx-err" role="alert">{{ error }} <Button type="button" @click="load" severity="secondary" outlined size="small"><Icon icon="tabler:refresh" aria-hidden="true" /> Retry</Button></div>
    <div v-else class="kx-loading" role="status">Loading…</div>
  </template>
</template>
