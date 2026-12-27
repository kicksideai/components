<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onUnmounted, ref } from 'vue'
import { on } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { Icon } from '@iconify/vue'
import { pim } from '../api'
import type { CatalogRow } from '../types'
import { administrationReachable, go, openSettings } from './route'

type Summary = { attributes: number; families: number; products?: number } | { error: string }

const administration = administrationReachable()
const search = ref('')
const catalogs = ref<CatalogRow[]>([])
const summaries = ref<Record<string, Summary>>({})
const loading = ref(true)
const error = ref('')
const next = ref<number>()
const begin = latestRequest()
const visible = computed(() => catalogs.value.filter(c => c.title.toLocaleLowerCase().includes(search.value.trim().toLocaleLowerCase())))

function plural(n: number, one: string, many = one + 's'): string { return `${n.toLocaleString()} ${n === 1 ? one : many}` }
function meta(c: CatalogRow): string {
  const s = summaries.value[c.catalog_id]
  if (s && 'error' in s) return 'Counts unavailable: ' + s.error
  const products = c.product_count ?? s?.products
  return [
    products === undefined ? '' : plural(products, 'product'),
    s ? plural(s.attributes, 'field') : '',
    s ? plural(s.families, 'family', 'families') : '',
  ].filter(Boolean).join(' · ')
}

async function summarize(c: CatalogRow): Promise<[string, Summary]> {
  try {
    const [schema, count] = await Promise.all([
      pim.schema(c.catalog_id),
      c.product_count === undefined ? pim.query(c.catalog_id, { limit: 1, count: true, columns: [] }) : undefined,
    ])
    return [c.catalog_id, { attributes: Object.keys(schema.attributes).length, families: Object.keys(schema.families).filter(code => code !== 'generic').length, products: c.product_count ?? count?.total }]
  } catch (e) {
    return [c.catalog_id, { error: e instanceof Error ? e.message : 'the catalog could not be read' }]
  }
}

function isDefaultCatalog(c: CatalogRow): boolean {
  return typeof c.ui_app !== 'string' || c.ui_app.trim() === ''
}

async function load(after?: number) {
  const current = begin()
  loading.value = true
  error.value = ''
  try {
    const collected: CatalogRow[] = []
    let cursor = after
    let nextCursor: number | undefined
    while (true) {
      const page = await pim.listCatalogs(cursor)
      if (!current()) return
      collected.push(...page.catalogs.filter(isDefaultCatalog))
      nextCursor = page.after != null && page.after !== cursor ? page.after : undefined
      if (collected.length > 0 || nextCursor == null) break
      cursor = nextCursor
    }
    const counts = await Promise.all(collected.map(summarize))
    if (!current()) return
    catalogs.value = after == null ? collected : [...catalogs.value, ...collected]
    next.value = nextCursor
    summaries.value = { ...(after == null ? {} : summaries.value), ...Object.fromEntries(counts) }
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load catalogs.'
  } finally {
    if (current()) loading.value = false
  }
}

const unsubscribe = on('component.meta.changed', () => { void load() })
useHostVisibilityRefresh(load)
onUnmounted(() => { unsubscribe(); begin() })
</script>

<template>
  <header class="kx-head">
    <div class="kx-head-icon"><Icon icon="tabler:packages" aria-hidden="true" /></div>
    <div class="kx-head-text">
      <h1 class="kx-title">Products</h1>
      <p class="kx-head-sub" title="Browse each catalog's products and edit their values.">Browse each catalog's products and edit their values.</p>
    </div>
    <div class="kx-head-actions">
      <span class="muted small">{{ plural(catalogs.length, 'catalog') }}</span>
      <InputText v-model="search" class="search" type="search" aria-label="Search catalogs" placeholder="Search catalogs" />
    </div>
  </header>

  <div v-if="loading && !catalogs.length" class="kx-loading" role="status">Loading…</div>
  <div v-else-if="error" class="kx-err" role="alert">{{ error }} <Button type="button" @click="load()" severity="secondary" outlined size="small"><Icon icon="tabler:refresh" aria-hidden="true" /> Retry</Button></div>
  <EmptyState v-else-if="catalogs.length === 0" icon="tabler:packages" title="No catalogs yet" hint="An administrator creates catalogs in System → Catalogs." />
  <div v-else class="pim-entity-grid">
    <article v-for="c in visible" :key="c.catalog_id" class="kx-card pim-entity-card">
      <Button unstyled type="button" class="pim-interactive pim-card-open" :aria-label="'Open ' + (c.title || 'Untitled catalog')" @click="go({ name: 'catalog', id: c.catalog_id })">
        <span class="pim-card-heading"><span class="pim-card-icon"><Icon icon="tabler:packages" aria-hidden="true" /></span><span class="kx-card-name pim-one-line" :title="c.title">{{ c.title || 'Untitled catalog' }}</span></span>
        <span v-if="c.description" class="pim-card-desc pim-one-line" :title="c.description">{{ c.description }}</span>
        <span class="pim-card-meta pim-one-line" :title="meta(c)">{{ meta(c) || 'Counting…' }}</span>
      </Button>
      <Button v-if="c.access.admin && administration" text severity="secondary" size="small" class="pim-card-settings" :aria-label="'Settings for ' + (c.title || 'Untitled catalog')" title="Catalog settings" @click="openSettings(c.catalog_id)"><Icon icon="tabler:settings" aria-hidden="true" /></Button>
    </article>
    <EmptyState v-if="!visible.length" class="pim-grid-empty" icon="tabler:search" title="No catalogs match your search" />
  </div>

  <div v-if="next != null" class="pim-more">
    <Button type="button" :disabled="loading" @click="load(next)" severity="secondary" outlined size="small"><Icon icon="tabler:chevron-down" aria-hidden="true" /> Load more catalogs</Button>
  </div>
</template>
