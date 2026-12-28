<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Drawer from 'primevue/drawer'
import Dialog from 'primevue/dialog'

import Tag from 'primevue/tag'
import Checkbox from 'primevue/checkbox'
import Button from 'primevue/button'
import Select from 'primevue/select'
import InputText from 'primevue/inputtext'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import ScopeFilterForm from './ScopeFilterForm.vue'
import { Icon } from '@iconify/vue'
import { pim } from '../api'
import type { AssetMeta, ComponentMeta, Cursor, ProductLabel, ProductRow, QueryRequest, ResolvedRefs, SchemaView, ScopeOption, Slots, TermRow } from '../types'
import { declaredOrder, display, humanize, isNumeric, members, readable, statusLabel, statusTone, type Ref } from '../forms'
import { administrationReachable, go, openSettings } from './route'
import { ensureTag } from './mount'

const props = defineProps<{ catalogId: string; schema: SchemaView; slots: Slots; title?: string }>()
const administration = administrationReachable()

function plural(n: number, one: string, many = one + 's'): string { return n + ' ' + (n === 1 ? one : many) }
const subtitle = computed(() => [plural(Object.keys(props.schema.attributes).length, 'field'), plural(Object.keys(props.schema.families).filter(f => f !== 'generic').length, 'family', 'families'), props.schema.rebuilding ? 'Search is catching up' : ''].filter(Boolean).join(' · '))
const items = ref<ProductRow[]>([])
const total = ref<number | undefined>()
const footCount = computed(() => total.value === undefined ? items.value.length + ' on this page' : plural(total.value, 'product') + ' · ' + items.value.length + ' on this page')
const loading = ref(true)
const error = ref('')
const text = ref('')
const family = ref('')
const status = ref('')
const scopeFilters = ref(false)
const creating = ref(false)
const newSku = ref('')
const newFamily = ref('')
const busy = ref(false)
const columns = ref<string[]>([])
const after = ref<Cursor>()
const nextCursor = ref<Cursor>()
const revision = ref(0)
const selected = ref<string[]>([])
const actions = ref<string[]>([])
const scopeOptions = ref<ScopeOption[]>([])
const scopeValues = ref<Record<string, Record<string, unknown>>>({})
const begin = latestRequest()
const pageIds = computed(() => items.value.map(item => item.product_id))
const selectionActions = computed(() => props.slots.actions.filter(action => action.target === 'selection'))
const adoptedScopes = computed(() => scopeOptions.value.filter(scope => props.schema.declaration.scopes?.includes(scope.id)))

function scopeSchema(scope: ScopeOption) {
  return { type: 'object', properties: Object.fromEntries(Object.entries(scope.filters).flatMap(([name, filter]) => filter.ops.map(op => [name + '.' + op, {
    title: humanize(name) + ' ' + op,
    ...(op === 'in' ? { type: 'array', items: { type: filter.type === 'integer' ? 'integer' : 'string' } } : { type: filter.type === 'integer' ? 'integer' : 'string' }),
  }]))) }
}
function scopeQueries() {
  return adoptedScopes.value.flatMap(scope => {
    const where: Record<string, Record<string, unknown>> = {}
    for (const [key, value] of Object.entries(scopeValues.value[scope.id] ?? {})) {
      if (value === undefined || value === '') continue
      const [name, op] = key.split('.')
      const filter = scope.filters[name]
      if (!filter || !filter.ops.includes(op)) throw new Error('Unsupported scope filter: ' + key)
      const values = op === 'in' ? value : [value]
      if (!Array.isArray(values) || !values.length || values.some(v => filter.type === 'integer' ? !Number.isSafeInteger(v) : typeof v !== 'string')) throw new Error('Invalid scope filter: ' + key)
      ;(where[name] ??= {})[op] = value
    }
    return Object.keys(where).length ? [{ id: scope.id, where }] : []
  })
}
function setScope(id: string, value: Record<string, unknown>) {
  scopeValues.value = { ...scopeValues.value, [id]: value }
  resetPage()
}
function resetPage() { after.value = undefined; nextCursor.value = undefined; selected.value = []; void load() }
function nextPage() { after.value = nextCursor.value; selected.value = []; void load() }
function select(id: string, checked: boolean) { selected.value = checked ? [...selected.value, id] : selected.value.filter(value => value !== id) }


const narrowed = ref(false)
const families = computed(() => Object.keys(props.schema.families).filter((f) => f !== 'generic').sort())
const statusOptions = [{ value: '', label: 'Any status' }, { value: 'active', label: 'Active' }, { value: 'draft', label: 'Draft' }, { value: 'archived', label: 'Archived' }]

// Column choice is a per-viewer convenience kept in the browser; the default
// shows the first four indexed fields the catalog itself declares; the version and a plugin's fields are a choice.
const versionColumn = 'version'
const storageKey = `pim.columns.${props.catalogId}`
const attributeCodes = computed(() => Object.keys(props.schema.attributes).sort(declaredOrder(props.schema)))
const aspects = computed(() => {
  const groups = new Map<string, string[]>()
  for (const code of attributeCodes.value) {
    const aspect = code.slice(0, code.indexOf('.'))
    groups.set(aspect, [...(groups.get(aspect) ?? []), code])
  }
  return [...groups.entries()].map(([aspect, codes]) => ({ aspect, codes }))
})
function defaultColumns(): string[] {
  const declared = new Set((props.schema.declaration.aspects ?? []).flatMap(aspect => (aspect.attributes ?? []).map(attribute => aspect.namespace + '.' + attribute.code)))
  return attributeCodes.value.filter((c) => declared.has(c) && props.schema.attributes[c].index !== 'none').slice(0, 4)
}
function storedColumns(): string[] | null {
  try {
    const raw = localStorage.getItem(storageKey)
    const parsed = raw ? (JSON.parse(raw) as unknown) : null
    return Array.isArray(parsed) ? parsed.filter((c): c is string => typeof c === 'string' && (c === versionColumn || c in props.schema.attributes)) : null
  } catch { return null }
}
const stored = storedColumns()
const columnsChosen = ref<string[]>(stored?.filter(c => c !== versionColumn) ?? defaultColumns())
const versionShown = ref(!!stored?.includes(versionColumn))
const choosing = ref(false)
const terms = ref<Record<string, TermRow[]>>({})
const resolvedRefs = ref<ResolvedRefs>({ assets: {}, products: {}, components: {} })
function toggleColumn(code: string, on: boolean) {
  const next = columnsChosen.value.filter((c) => c !== code)
  if (on) next.push(code)
  columnsChosen.value = attributeCodes.value.filter((c) => next.includes(c)).slice(0, 12)
  if (sort.value && !columnsChosen.value.includes(sort.value.field)) sort.value = undefined
  storeColumns()
  resetPage()
}
function toggleVersion(on: boolean) {
  versionShown.value = on
  storeColumns()
}
function storeColumns() {
  try { localStorage.setItem(storageKey, JSON.stringify([...columnsChosen.value, ...(versionShown.value ? [versionColumn] : [])])) } catch { /* per-viewer convenience only */ }
}
const context = computed(() => Object.fromEntries(props.schema.dimensions.map((d) => [d.name, d.members[0]])))
// The catalog sorts by one key or number it indexes in the context the grid shows.
function sortable(code: string): boolean {
  const a = props.schema.attributes[code]
  if (!a || a.cardinality !== 'one' || !['key', 'number'].includes(a.index)) return false
  if (!a.scope.length) return true
  const shown = props.schema.dimensions.filter(d => a.scope.includes(d.name)).map(d => d.name + '=' + context.value[d.name]).join(';')
  return a.index_contexts.includes(shown)
}
const sort = ref<{ field: string; dir: 'asc' | 'desc' }>()
function sortBy(code: string) {
  sort.value = sort.value?.field !== code ? { field: code, dir: 'asc' } : sort.value.dir === 'asc' ? { field: code, dir: 'desc' } : undefined
  resetPage()
}
function sortContext(code: string) {
  const scope = props.schema.attributes[code].scope
  return scope.length ? { ctx: Object.fromEntries(scope.map(name => [name, context.value[name]])) } : {}
}
function cell(p: ProductRow, code: string): string {
  return display(p.values?.[code], terms.value, props.schema.attributes[code], resolvedRefs.value)
}
async function resolveVisibleRefs(rows: ProductRow[], current: () => boolean) {
  const assetIds = new Set<string>()
  const productIds = new Set<string>()
  const componentIds = new Set<string>()
  for (const row of rows) {
    for (const code of columnsChosen.value) {
      const attr = props.schema.attributes[code]
      if (!attr || attr.form !== 'ref') continue
      for (const item of members(attr, row.values?.[code])) {
        if (!item || typeof item !== 'object' || !('ref' in (item as Ref))) continue
        const [kind, id] = (item as Ref).ref
        if (kind === 'asset' && !resolvedRefs.value.assets?.[id]) assetIds.add(id)
        else if (kind === 'product' && !resolvedRefs.value.products?.[id]) productIds.add(id)
        else if (kind === 'component' && !resolvedRefs.value.components?.[id]) componentIds.add(id)
      }
    }
  }
  if (!assetIds.size && !productIds.size && !componentIds.size) return
  const [assets, products, components] = await Promise.all([
    typeof pim.assetMeta === 'function'
      ? Promise.all([...assetIds].map(async id => {
          try { return [id, await pim.assetMeta(props.catalogId, id)] as const } catch { return null }
        }))
      : Promise.resolve([]),
    typeof pim.productMeta === 'function'
      ? Promise.all([...productIds].map(async id => {
          try { return [id, await pim.productMeta(props.catalogId, id)] as const } catch { return null }
        }))
      : Promise.resolve([]),
    typeof pim.componentMeta === 'function'
      ? Promise.all([...componentIds].map(async id => {
          try { return [id, await pim.componentMeta(id)] as const } catch { return null }
        }))
      : Promise.resolve([]),
  ])
  if (!current()) return
  const nextAssets: Record<string, AssetMeta> = { ...(resolvedRefs.value.assets ?? {}) }
  for (const entry of assets) if (entry) nextAssets[entry[0]] = entry[1]
  const nextProducts: Record<string, ProductLabel> = { ...(resolvedRefs.value.products ?? {}) }
  for (const entry of products) if (entry) nextProducts[entry[0]] = entry[1]
  const nextComponents: Record<string, ComponentMeta> = { ...(resolvedRefs.value.components ?? {}) }
  for (const entry of components) if (entry) nextComponents[entry[0]] = entry[1]
  resolvedRefs.value = { assets: nextAssets, products: nextProducts, components: nextComponents }
}
async function loadTerms() {
  const wanted = new Set<string>()
  for (const code of columnsChosen.value) { const v = props.schema.attributes[code]?.vocabulary; if (v) wanted.add(v) }
  const entries = await Promise.all([...wanted].filter((v) => !terms.value[v]).map(async (v) => [v, (await pim.termsPage(props.catalogId, v)).terms] as const))
  if (entries.length) terms.value = { ...terms.value, ...Object.fromEntries(entries) }
}

async function load() {
  const current = begin()
  loading.value = true
  error.value = ''
  try {
    const request: QueryRequest = { limit: 100, count: true, columns: columnsChosen.value, context: context.value, ...(after.value == null ? {} : { after: after.value }) }
    if (text.value.trim()) request.text = text.value.trim()
    if (family.value) request.family = family.value
    if (status.value) request.status = status.value
    if (sort.value) request.sort = { ...sort.value, ...sortContext(sort.value.field) }
    const scopes = scopeQueries()
    if (scopes.length) request.scopes = scopes
    const filtered = !!(request.text || request.family || request.status || request.scopes || request.after)
    const [out] = await Promise.all([pim.query(props.catalogId, request), loadTerms()])
    if (!current()) return
    items.value = out.items
    narrowed.value = filtered
    nextCursor.value = out.after
    revision.value++
    total.value = out.total
    void resolveVisibleRefs(out.items, current)
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load products.'
  } finally {
    if (current()) loading.value = false
  }
}

async function create() {
  const sku = newSku.value.trim()
  if (!sku) return
  busy.value = true
  error.value = ''
  try {
    const out = await pim.apply(props.catalogId, [{ product: { sku }, create: newFamily.value ? { family: newFamily.value } : {} }])
    const first = out.outcomes[0]
    if (first?.outcome === 'conflict') throw new Error('Another product has this SKU.')
    if (!first || first.outcome !== 'created') throw new Error(first?.findings?.[0]?.message || `product ${first?.outcome ?? 'not created'}`)
    creating.value = false
    newSku.value = ''
    go({ name: 'product', id: props.catalogId, product: first.product_id! })
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Could not create the product.'
  } finally {
    busy.value = false
  }
}

const beginMount = latestRequest()
async function mountColumns() {
  const current = beginMount()
  const loaded = async (entries: { tag: string }[]) =>
    (await Promise.all(entries.map(async entry => await ensureTag(entry.tag) ? entry.tag : null))).filter((tag): tag is string => tag !== null)
  const [cells, buttons] = await Promise.all([loaded(props.slots.columns), loaded(selectionActions.value)])
  if (!current()) return
  columns.value = cells
  actions.value = buttons
}

let timer: ReturnType<typeof setTimeout> | undefined
watch(text, () => { begin(); clearTimeout(timer); timer = setTimeout(resetPage, 250) })
watch([family, status], resetPage)
// The page around the grid reads the schema on every change of the catalog; the products follow it, so no plugin view
// that has just been turned off asks for its data.
watch(() => props.schema, (schema, before) => {
  pim.invalidateTerms(props.catalogId)
  terms.value = {}
  if (!before || schema.schema_generation === before.schema_generation) { void load(); return }
  if (sort.value && !sortable(sort.value.field)) sort.value = undefined
  resetPage()
}, { immediate: true })
watch(() => props.schema.access.write, allowed => { if (!allowed) creating.value = false })
onMounted(async () => {
  try { scopeOptions.value = (await pim.schemaOptions(props.catalogId)).scopes } catch (e) { error.value = e instanceof Error ? e.message : 'Could not load scope filters.' }
})
// A plugin can be turned on or off while the grid is open, so its views load whenever the placements change.
watch(() => props.slots, () => { void mountColumns() }, { immediate: true })
onUnmounted(() => { clearTimeout(timer); begin(); beginMount() })
</script>

<template>
  <header class="kx-head pim-head">
    <Button type="button" text severity="secondary" size="small" aria-label="Back to catalogs" @click="go({ name: 'catalogs' })"><Icon icon="tabler:arrow-left" aria-hidden="true" /></Button>
    <div class="kx-head-icon"><Icon icon="tabler:packages" aria-hidden="true" /></div>
    <div class="kx-head-text">
      <h1 class="kx-title pim-one-line" :title="title">{{ title || 'Untitled catalog' }}</h1>
      <p class="kx-head-sub" :title="subtitle">{{ subtitle }}</p>
    </div>
    <div class="kx-head-actions">
      <InputText v-model="text" type="search" placeholder="Search" aria-label="Search products" class="search" />
      <slot />
      <Button v-if="schema.access.write" type="button" class="pim-primary" @click="creating = true"><Icon icon="tabler:plus" aria-hidden="true" /> New product</Button>
    </div>
  </header>
  <div class="pim-toolbar" aria-label="Product filters">
    <Select v-model="family" aria-label="Family" placeholder="Any family" :options="[{ value: '', label: 'Any family' }, ...families.map(f => ({ value: f, label: humanize(f) }))]" option-label="label" option-value="value" appendTo="self" />
    <Select v-model="status" aria-label="Status" placeholder="Any status" :options="statusOptions" option-label="label" option-value="value" appendTo="self" />
    <Button severity="secondary" outlined :aria-expanded="choosing" @click="choosing = !choosing"><Icon icon="tabler:columns-3" aria-hidden="true" /> Columns</Button>
    <Button v-if="adoptedScopes.length" type="button" :aria-expanded="scopeFilters" aria-controls="scope-filters" @click="scopeFilters = !scopeFilters" severity="secondary" outlined><Icon icon="tabler:filter" aria-hidden="true" /> Filters</Button>
    <span class="pim-toolbar-end">
      <template v-if="schema.access.admin && administration">
        <Button severity="secondary" text @click="openSettings(catalogId)"><Icon icon="tabler:settings" aria-hidden="true" /> Settings</Button>
        <Button severity="secondary" text @click="openSettings(catalogId, 'form-layout')"><Icon icon="tabler:layout" aria-hidden="true" /> Form layout</Button>
      </template>
    </span>
  </div>
  <Drawer v-model:visible="choosing" header="Columns" position="right">
    <section v-for="g in aspects" :key="g.aspect" class="pim-column-group">
      <h3>{{ humanize(g.aspect) }}</h3>
      <label v-for="code in g.codes" :key="code" class="pim-column-option"><Checkbox binary :model-value="columnsChosen.includes(code)" @update:model-value="toggleColumn(code, $event)" /> {{ humanize(code) }}</label>
    </section>
    <section class="pim-column-group">
      <h3>Product</h3>
      <label class="pim-column-option"><Checkbox binary :model-value="versionShown" @update:model-value="toggleVersion($event)" /> Version</label>
    </section>
  </Drawer>
  <div v-show="scopeFilters" id="scope-filters" class="pim-scope-filters-row">
    <section v-for="scope in adoptedScopes" :key="scope.id" class="pim-table pim-scope-filters">
      <h2 class="small muted">{{ readable(scope.title, 'Scope') }} filters</h2>
      <ScopeFilterForm :schema="scopeSchema(scope)" :model-value="scopeValues[scope.id] ?? {}" @update:model-value="setScope(scope.id, $event)" />
    </section>
  </div>
  <div v-if="selected.length" class="pim-selection">
    <span>{{ selected.length }} selected</span>
    <component :is="action.tag" v-for="action in selectionActions.filter(a => actions.includes(a.tag))" :key="action.tag" :catalog-id="catalogId" :product-ids="JSON.stringify(selected.filter(id => pageIds.includes(id)))" target="selection" @done="load" />
  </div>
  <div v-if="error && !creating" class="kx-err" role="alert">{{ error }}</div>
  <div v-if="loading" class="kx-loading" role="status">Loading…</div>
  <div v-else-if="items.length === 0" class="pim-table">
    <EmptyState v-if="narrowed" icon="tabler:package-off" title="No products match" hint="Change the search or the filters." />
    <EmptyState v-else icon="tabler:packages" title="No products yet" :hint="schema.access.write ? 'Create the first one with New product.' : 'Products appear here once somebody adds them.'" />
  </div>
  <div v-else class="pim-table">
    <table class="pim-grid">
      <thead><tr><th v-if="selectionActions.length" class="pim-select-col"><span class="pim-visually-hidden">Select</span></th><th>SKU</th><th v-for="code in columnsChosen" :key="code" :class="{ num: isNumeric(schema.attributes[code]) }" :aria-sort="sort?.field === code ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined"><Button v-if="sortable(code)" unstyled type="button" class="pim-sort kx-focus-outline" :title="'Sort by ' + humanize(code)" @click="sortBy(code)"><span>{{ humanize(code) }}</span><Icon :icon="sort?.field !== code ? 'tabler:arrows-sort' : sort.dir === 'asc' ? 'tabler:sort-ascending' : 'tabler:sort-descending'" aria-hidden="true" /></Button><template v-else>{{ humanize(code) }}</template></th><th>Family</th><th>Status</th><th v-if="versionShown" class="num">Version</th><th v-for="c in slots.columns" :key="c.tag" class="num">{{ c.title }}</th></tr></thead>
      <tbody>
        <tr v-for="p in items" :key="p.product_id">
          <td v-if="selectionActions.length" class="pim-select-col"><Checkbox :aria-label="'Select ' + p.sku" :model-value="selected.includes(p.product_id)" @update:model-value="select(p.product_id, $event)" binary /></td>
          <td><Button link size="small" class="pim-sku mono" :label="p.sku" :title="p.sku" @click="go({ name: 'product', id: catalogId, product: p.product_id })" /></td>
          <td v-for="code in columnsChosen" :key="code" :class="{ muted: !cell(p, code), num: isNumeric(schema.attributes[code]) }" :title="cell(p, code)">{{ cell(p, code) || '—' }}</td>
          <td :title="humanize(p.family)">{{ humanize(p.family) }}</td>
          <td><Tag class="kx-tag-sm" :severity="statusTone(p.status)">{{ statusLabel(p.status) }}</Tag></td>
          <td v-if="versionShown" class="num muted">{{ p.version }}</td>
          <td v-for="c in slots.columns" :key="c.tag" class="num">
            <component :is="c.tag" v-if="columns.includes(c.tag)" :catalog-id="catalogId" :product-ids="JSON.stringify(pageIds)" :product-id="p.product_id" :revision="revision" />
          </td>
        </tr>
      </tbody>
    </table>
    <div class="pim-table-foot">
      <span class="pim-foot-count" :title="footCount">{{ footCount }}</span>
      <span class="row pim-foot-pages">
        <Button type="button" :disabled="loading || after === undefined" @click="resetPage" severity="secondary" text size="small" aria-label="First page"><Icon icon="tabler:chevrons-left" aria-hidden="true" /><span class="pim-foot-label">First page</span></Button>
        <Button type="button" :disabled="loading || nextCursor == null" @click="nextPage" severity="secondary" text size="small" aria-label="Next page"><span class="pim-foot-label">Next page</span><Icon icon="tabler:chevron-right" aria-hidden="true" /></Button>
      </span>
    </div>
  </div>

  <Dialog :visible="creating" modal :draggable="false" :closable="!busy" :close-on-escape="!busy" header="New product" class="pim-dialog pim-dialog-open" @update:visible="creating = $event">
    <form class="pim-stack" @submit.prevent="create">
      <label class="pim-stack tight"><span class="small muted">SKU</span><InputText v-model="newSku" autofocus placeholder="SKU-001" /></label>
      <label class="pim-stack tight"><span class="small muted">Family</span>
        <Select v-model="newFamily" placeholder="Generic" :options="[{ value: '', label: 'Generic' }, ...families.map(f => ({ value: f, label: humanize(f) }))]" option-label="label" option-value="value" appendTo="self" />
      </label>
      <div v-if="error" class="kx-err inline" role="alert">{{ error }}</div>
      <div class="pim-dialog-actions">
        <Button type="button" :disabled="busy" @click="creating = false" severity="secondary" outlined>Cancel</Button>
        <Button type="submit" :disabled="busy || !newSku.trim()">Create</Button>
      </div>
    </form>
  </Dialog>
</template>
