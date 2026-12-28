<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Tabs from 'primevue/tabs'
import TabList from 'primevue/tablist'
import Tab from 'primevue/tab'
import SelectButton from 'primevue/selectbutton'

import Select from 'primevue/select'
import Tag from 'primevue/tag'
import Button from 'primevue/button'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onUnmounted, ref } from 'vue'
import { host, on } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { Icon } from '@iconify/vue'
import { pim } from '../api'
import type { ApplyItem, ValueCoordinate, ValueEntry, AttributeView, Finding, TermRow, GetResult, HistoryEntry, SchemaView, Slots } from '../types'
import { channelsNeeding, attributeChange, declaredOrder, humanize, readable, refusal, requiredIn, statusLabel, statusTone, target, when } from '../forms'
import { emptySlots, slotsOf, slotTags } from '../placements'
import { follow, go } from './route'
import { ensureTag } from './mount'
import FieldControl from './FieldControl.vue'
import { useSections } from './sections'
import { coordinateKey } from '../state'

const props = defineProps<{ catalogId: string; productId: string }>()

const schema = ref<SchemaView | null>(null)
const result = ref<GetResult | null>(null)
const slots = ref<Slots>(emptySlots())
const mounted = ref<string[]>([])
const termRevision = ref(0)
const context = ref<Record<string, string>>({})
const dirty = ref(new Map<string, { value?: unknown; clear?: boolean }>())
const refused = ref(new Map<string, string>())
const error = ref('')
const busy = ref(false)
const loading = ref(false)
const saved = ref('')
const catalogTitle = ref('')
const baseVersion = ref<number | null>(null)
const pendingSaveKey = ref<string | null>(null)
const begin = latestRequest()
const invalid = ref(new Set<string>())
let pendingSyncTimer: ReturnType<typeof setTimeout> | undefined
function newIdempotencyKey(): string {
  return typeof globalThis.crypto?.randomUUID === 'function'
    ? globalThis.crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`
}
function isDefinitiveSaveFailure(e: unknown): boolean {
  if (!e || typeof e !== 'object') return false
  const err = e as { status?: unknown; details?: { code?: unknown } }
  if (err.status === 400 || err.status === 403 || err.status === 404) return true
  const code = typeof err.details?.code === 'string' ? err.details.code : ''
  return ['idempotency_conflict', 'schema_generation_conflict', 'version_conflict', 'invalid_request'].includes(code)
}
function validity(code: string, valid: boolean) {
  if (valid) invalid.value.delete(key(code))
  else invalid.value.add(key(code))
}


const product = computed(() => result.value?.product)
const productTitle = computed(() => {
  const name = result.value?.values['core.name']?.value
  return typeof name === 'string' && name.trim() ? name : product.value?.sku || 'Untitled product'
})
const family = computed(() => (schema.value && product.value ? schema.value.families[product.value.family] : undefined))

// groups lists the attributes this product owns, by aspect: the read names the owning product of every applicable
// attribute, set or not.
const groups = computed(() => {
  if (!schema.value || !product.value || !result.value) return [] as { aspect: string; attributes: [string, AttributeView][] }[]
  const self = product.value.product_id
  const values = result.value.values
  const by = new Map<string, [string, AttributeView][]>()
  for (const [code, a] of Object.entries(schema.value.attributes)) {
    if (values[code]?.owner !== self) continue
    const ns = code.split('.')[0]
    if (!by.has(ns)) by.set(ns, [])
    by.get(ns)!.push([code, a])
  }
  const byRank = declaredOrder(schema.value)
  return [...by.entries()].sort(([x], [y]) => byRank(x, y)).map(([ns, list]) => ({ aspect: ns, attributes: list.sort(([x], [y]) => byRank(x, y)) }))
})

const dimensions = computed(() => schema.value?.dimensions ?? [])

function key(code: string): string {
  return coordinateKey(code, schema.value?.attributes[code]?.scope ?? [], context.value)
}

function current(code: string): unknown {
  const d = dirty.value.get(key(code))
  if (d) return d.clear ? undefined : d.value
  return result.value?.values[code]?.value
}

function state(code: string): string {
  const r = result.value?.values[code]
  if (!r || dirty.value.has(key(code))) return ''
  if (r.state === 'inherited') return 'inherited'
  if (r.state === 'fallback') return 'falls back'
  if (r.state === 'default') return 'default'
  if (r.state === 'cleared') return 'intentionally empty'
  return r.source ? 'from ' + r.source : ''
}

function readonly(code: string): boolean {
  const r = result.value?.values[code]
  return !schema.value?.access.write || (!!r && r.state === 'inherited')
}

function edit(code: string, value: unknown) {
  refused.value.delete(key(code))
  pendingSaveKey.value = null
  if (!dirty.value.size) baseVersion.value = product.value?.version ?? null
  if (value === undefined || value === '') dirty.value.set(key(code), { clear: true })
  else dirty.value.set(key(code), { value })
  dirty.value = new Map(dirty.value)
}

function revert(code: string) {
  dirty.value.delete(key(code))
  refused.value.delete(key(code))
  pendingSaveKey.value = null
  dirty.value = new Map(dirty.value)
  invalid.value.delete(key(code))
  if (!dirty.value.size) baseVersion.value = null
}

function discard() {
  dirty.value = new Map()
  refused.value.clear()
  invalid.value.clear()
  baseVersion.value = null
  pendingSaveKey.value = null
  void load()
}

// needed names the channels whose requirement sets ask for the attribute.
function needed(code: string): string[] {
  if (!schema.value) return []
  const sets = requiredIn(family.value, code)
  const channels = channelsNeeding(schema.value, sets)
  return channels.length ? channels : sets
}

// note is the one muted line beside a label: where the value comes from and
// how it varies, so the field itself carries no chips.
function note(code: string, a: AttributeView): string {
  const parts: string[] = []
  const s = state(code)
  if (s) parts.push(s)
  if (a.cardinality !== 'one' && !readonly(code)) parts.push(a.cardinality === 'set' ? 'several' : 'in order')
  if (a.scope.length) parts.push('per ' + a.scope.join(' and '))
  return parts.join(' · ')
}

const statusOptions = ['active', 'draft', 'archived'].map(value => ({ value, label: statusLabel(value) }))
const refusals: Record<string, string> = {
  product_has_variants: 'This product has variants. Delete them first.',
  product_referenced: 'Other products refer to this one. Remove those references first.',
}
// command writes one change of the product itself against the version on the screen.
async function command(change: Pick<ApplyItem, 'status' | 'delete'>): Promise<boolean> {
  if (!product.value || busy.value || dirty.value.size) return false
  busy.value = true
  error.value = ''
  try {
    const out = await pim.apply(props.catalogId, [{ product: { id: product.value.product_id }, expect_version: product.value.version, ...change }])
    const first = out.outcomes[0]
    if (first?.outcome === 'updated' || first?.outcome === 'unchanged') return true
    if (first?.outcome === 'conflict') {
      await load()
      error.value = 'Someone else changed this product. It is reloaded; try again.'
      return false
    }
    const finding = first?.findings?.[0]
    error.value = (finding?.code && refusals[finding.code]) || finding?.message || 'The catalog did not accept the change.'
    return false
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Could not change the product.'
    return false
  } finally {
    busy.value = false
  }
}
async function setStatus(status: string) {
  if (status !== product.value?.status && await command({ status })) await load()
}
async function remove() {
  if (!product.value) return
  const accepted = await host.confirm({
    header: 'Delete product',
    message: `${product.value.sku} “${productTitle.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
    icon: 'tabler:alert-triangle', acceptLabel: 'Delete', rejectLabel: 'Cancel', acceptClass: 'p-button-danger',
  })
  if (accepted && await command({ delete: true })) go({ name: 'catalog', id: props.catalogId })
}

async function save() {
  if (!product.value || !schema.value || invalid.value.size) return
  busy.value = true
  error.value = ''
  saved.value = ''
  refused.value.clear()
  clearTimeout(pendingSyncTimer)
  const attemptKey = pendingSaveKey.value ?? newIdempotencyKey()
  pendingSaveKey.value = attemptKey
  try {
    const set: ValueEntry[] = []
    const clearList: ValueCoordinate[] = []
    for (const [k, d] of dirty.value) {
      const [code, ctx] = k.split('|')
      const a = schema.value.attributes[code]
      const entry: ValueCoordinate = { attr: code }
      const c = JSON.parse(ctx) as Record<string, string>
      const scoped: Record<string, string> = {}
      for (const dim of a.scope) if (c[dim]) scoped[dim] = c[dim]
      if (Object.keys(scoped).length) entry.ctx = scoped
      if (d.clear) clearList.push(entry)
      else set.push({ ...entry, value: d.value })
    }
    const item: ApplyItem = { product: { id: product.value.product_id }, expect_version: baseVersion.value ?? product.value.version }
    if (set.length) item.set = set
    if (clearList.length) item.clear = clearList
    const out = await pim.apply(props.catalogId, [item], attemptKey)
    const first = out.outcomes[0]
    if (first?.outcome === 'conflict') {
      pendingSaveKey.value = null
      throw new Error('Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.')
    }
    if (!first || (first.outcome !== 'updated' && first.outcome !== 'unchanged')) {
      pendingSaveKey.value = null
      // A reason about an edited field stands at that field; the others name theirs above the form.
      const others = (first?.findings ?? []).filter(f => {
        if (!f.attribute || !dirty.value.has(key(f.attribute))) return true
        refused.value.set(key(f.attribute), refusal(f, schema.value?.attributes[f.attribute], current(f.attribute)))
        return false
      })
      if (refused.value.size && !others.length) return
      throw new Error(others.map(f => (f.attribute ? humanize(f.attribute) + ': ' : '') + refusal(f)).join('; ') || 'The catalog did not accept the changes.')
    }
    pendingSaveKey.value = null
    dirty.value = new Map()
    baseVersion.value = null
    if (out.projection_pending) {
      saved.value = first.outcome === 'unchanged' ? 'Nothing changed' : `Saved as version ${first.version} (syncing…)`
      const refreshed = await load(out.token, true)
      if (refreshed) {
        saved.value = first.outcome === 'unchanged' ? 'Nothing changed' : `Saved as version ${first.version}`
        setTimeout(() => { if (dirty.value.size === 0) saved.value = '' }, 4000)
      } else {
        pendingSyncTimer = setTimeout(() => { if (dirty.value.size === 0) void load(out.token, true) }, 1500)
      }
      return
    }
    saved.value = first.outcome === 'unchanged' ? 'Nothing changed' : `Saved as version ${first.version}`
    setTimeout(() => { if (dirty.value.size === 0) saved.value = '' }, 4000)
    await load(out.token)
  } catch (e) {
    if (isDefinitiveSaveFailure(e)) pendingSaveKey.value = null
    error.value = e instanceof Error ? e.message : 'Could not save.'
  } finally {
    busy.value = false
  }
}


async function load(token?: string, soft = false): Promise<boolean> {
  const current = begin()
  loading.value = true
  const requestedContext = { ...context.value }
  if (!soft) error.value = ''
  try {
    // The schema names the dimensions; the product is read in a full context
    // from the start, so scoped values resolve on the first paint.
    const view = await pim.schema(props.catalogId)
    if (!current()) return false
    for (const d of view.dimensions) if (!requestedContext[d.name]) requestedContext[d.name] = d.members[0]
    const got = await pim.product(props.catalogId, { id: props.productId }, Object.keys(requestedContext).length ? requestedContext : undefined, token)
    if (!current()) return false
    context.value = requestedContext
    schema.value = view
    result.value = got
    slots.value = slotsOf(view)
    void loadLineage()
    void loadHistory()
    if (!catalogTitle.value) catalogTitle.value = (await pim.catalogSummary(props.catalogId)).title
    const ok = await Promise.all(slotTags(slots.value).map(async (t) => ((await ensureTag(t)) ? t : null)))
    if (!current()) return false
    mounted.value = ok.filter((t): t is string => t !== null)
    return true
  } catch (e) {
    if (!current()) return false
    if (!soft) error.value = e instanceof Error ? e.message : 'Could not load the product.'
    return false
  } finally { if (current()) loading.value = false }
}

function editorFor(a: AttributeView): string | undefined {
  const tag = slots.value.editors[a.type]
  return tag && mounted.value.includes(tag) ? tag : undefined
}

function linkFor(a: AttributeView): string | undefined {
  const tag = slots.value.links[target(a)]?.picker
  return tag && mounted.value.includes(tag) ? tag : undefined
}

function detailFor(a: AttributeView): string | undefined {
  const tag = slots.value.links[target(a)]?.detail
  return tag && mounted.value.includes(tag) ? tag : undefined
}

function setContext(dim: string, member: string) {
  context.value = { ...context.value, [dim]: member }
  void load()
}

const editorEl = ref<HTMLElement | null>(null)
const barEl = ref<HTMLElement | null>(null)
const { current: section, scrolls, jump } = useSections(editorEl, barEl)

const readiness = computed(() => Object.entries(result.value?.readiness ?? {}))

// history lists the product's latest changes.
const history = ref<HistoryEntry[]>([])
const people = ref<Record<string, string>>({})
const historyError = ref('')
// The vocabularies the shown history names, so a change reads with the labels of its terms.
const terms = ref<Record<string, TermRow[]>>({})
async function loadHistoryTerms() {
  const named = new Set(history.value.flatMap(e => (e.attribute && schema.value?.attributes[e.attribute]?.vocabulary) || []))
  const pages = await Promise.all([...named].map(async v => [v, (await pim.termsPage(props.catalogId, v)).terms] as const))
  terms.value = Object.fromEntries(pages)
}
const peopleError = ref('')
async function loadHistory() {
  historyError.value = ''
  peopleError.value = ''
  try {
    history.value = (await pim.history(props.catalogId, { id: props.productId, limit: 12 })).entries
  } catch (e) {
    historyError.value = e instanceof Error ? e.message : 'Could not load history.'
    return
  }
  try { await loadHistoryTerms() } catch { /* the change then names the term's code */ }
  try { people.value = await pim.principalLabels(history.value.map(entry => entry.actor)) }
  catch (e) { peopleError.value = e instanceof Error ? e.message : 'Could not load names.' }
}
function describe(e: HistoryEntry): string {
  if (e.kind === 'value' || e.attribute) {
    return attributeChange(e.attribute ? humanize(e.attribute) : 'value', e.before, e.after, e.attribute ? schema.value?.attributes[e.attribute] : undefined, terms.value)
  }
  switch (e.kind) {
    case 'created': return 'Created'
    case 'released': return `Released v${String((e.after as { version?: number } | undefined)?.version ?? '')}`
    case 'withdrawn': return 'Withdrawn'
    case 'status': return `Status: ${statusLabel(String(e.before ?? ''))} → ${statusLabel(String(e.after ?? ''))}`
    case 'moved': return 'Moved under another parent'
    default: return humanize(e.kind)
  }
}

// lineage lists the product's ancestors, root first, so a model is one click away.
const lineage = ref<{ product_id: string; sku: string }[]>([])
async function loadLineage() {
  const chain: { product_id: string; sku: string }[] = []
  let parent = product.value?.parent_id
  while (parent) {
    try {
      const got = await pim.product(props.catalogId, { id: parent })
      chain.unshift({ product_id: got.product.product_id, sku: got.product.sku })
      parent = got.product.parent_id
    } catch { break }
  }
  lineage.value = chain
}

function explain(f: Finding): string {
  const where = f.context ? ` for ${f.context.replace(/;/g, ', ').replace(/=/g, ' ')}` : ''
  const name = f.attribute ? humanize(f.attribute) : ''
  if (f.code === 'missing') return `${name} is missing${where}`
  if (f.code === 'not_authored') return `${name} needs its own value${where}, not a fallback`
  if (f.code === 'check_unavailable') return `A check could not run`
  return f.message ?? `${f.code ?? 'finding'} ${name}${where}`
}

const unsubscribe = on(`component.${props.catalogId}`, () => { pim.invalidateTerms(props.catalogId); termRevision.value++; if (dirty.value.size === 0) void load() })
useHostVisibilityRefresh(() => load().then(() => undefined))
onUnmounted(() => { clearTimeout(pendingSyncTimer); unsubscribe(); begin() })
</script>

<template>
  <header class="kx-head pim-head">
    <Button type="button" text severity="secondary" size="small" :aria-label="'Back to ' + (catalogTitle || 'catalog')" @click="go({ name: 'catalog', id: catalogId })"><Icon icon="tabler:arrow-left" aria-hidden="true" /></Button>
    <div class="kx-head-icon"><Icon icon="tabler:package" aria-hidden="true" /></div>
    <div class="kx-head-text">
      <div class="pim-title-line">
        <h1 class="kx-title pim-one-line" :title="productTitle">{{ productTitle }}</h1>
        <template v-if="product"><code class="mono">{{ product.sku }}</code><Tag class="kx-tag-sm" severity="secondary" :value="humanize(product.family)" /><Tag v-if="!schema?.access.write" class="kx-tag-sm" :severity="statusTone(product.status)" :value="statusLabel(product.status)" /></template>
      </div>
      <p class="kx-head-sub">{{ [catalogTitle || 'Catalog', product ? 'Version ' + product.version : ''].filter(Boolean).join(' · ') }}</p>
    </div>
    <div class="kx-head-actions">
    <Tag v-if="dirty.size" class="kx-tag-sm pim-unsaved" severity="warn" value="Unsaved changes" />
    <span v-else-if="saved" class="muted small" role="status">{{ saved }}</span>
    <template v-for="a in slots.actions.filter(a => a.target === 'product')" :key="a.tag">
      <component :is="a.tag" v-if="product && mounted.includes(a.tag)" :catalog-id="catalogId" :product-ids="JSON.stringify([product.product_id])" target="product" @navigate="follow" />
    </template>
    <template v-if="product && schema?.access.write">
      <Select class="pim-status" aria-label="Status" :model-value="product.status" :options="statusOptions" option-label="label" option-value="value" append-to="self"
        :disabled="busy || loading || dirty.size > 0" :title="dirty.size ? 'Save or discard your changes first' : 'Status'" @update:model-value="setStatus">
        <template #value="{ value }"><span class="pim-status-value"><span class="pim-dot" :data-status="value" aria-hidden="true"></span>{{ statusLabel(value) }}</span></template>
      </Select>
      <Button type="button" severity="secondary" text aria-label="Delete product" :title="dirty.size ? 'Save or discard your changes first' : 'Delete product'" :disabled="busy || loading || dirty.size > 0" @click="remove"><Icon icon="tabler:trash" aria-hidden="true" /></Button>
    </template>
    <Button v-if="schema?.access.write" type="button" :disabled="!dirty.size || busy" class="pim-discard" @click="discard" severity="secondary" outlined><Icon icon="tabler:restore" aria-hidden="true" /> Discard</Button>
    <Button v-if="schema?.access.write" type="button" :disabled="!dirty.size || busy || loading || invalid.size > 0" class="pim-primary" @click="save">Save</Button>
    </div>
  </header>
  <div v-if="product && schema && (scrolls && groups.length > 1 || dimensions.length)" ref="barEl" class="pim-toolbar" :class="{ 'pim-sections': scrolls }">
    <Tabs v-if="scrolls && groups.length > 1" :value="section" @update:value="jump(String($event))"><TabList :pt="{ tabList: { 'aria-label': 'Product sections' } }"><Tab v-for="g in groups" :key="g.aspect" :value="g.aspect">{{ humanize(g.aspect) }}</Tab></TabList></Tabs>
    <label v-for="d in dimensions" :key="d.name" class="row"><span class="small muted">{{ humanize(d.name) }}</span><SelectButton :model-value="context[d.name]" :options="d.members" :allow-empty="false" :aria-label="d.name" @update:model-value="setContext(d.name, $event)" /></label>
  </div>
  <div v-if="error" class="kx-err" role="alert">{{ error }}</div>
  <div v-if="!product || !schema" class="kx-loading">Loading…</div>
  <template v-else>
    <div v-if="lineage.length" class="pim-lineage small muted">
      Belongs to
      <template v-for="(p, i) in lineage" :key="p.product_id"><Button link size="small" class="pim-sku mono" :label="p.sku" @click="go({ name: 'product', id: catalogId, product: p.product_id })" /><span v-if="i < lineage.length - 1"> › </span></template>
    </div>
    <div ref="editorEl" class="pim-editor">
      <section class="form pim-product-form">
        <EmptyState v-if="groups.length === 0" icon="tabler:forms" title="No fields at this level" hint="The family sets these fields on another level of the product." />
        <section v-for="g in groups" :key="g.aspect" class="pim-aspect" :data-aspect="g.aspect">
          <header class="pim-aspect-head"><h3>{{ humanize(g.aspect) }}</h3></header>
          <div class="pim-fields">
            <div v-for="[code, a] in g.attributes" :key="code" class="pim-f" :class="['pim-w-' + a.width, { dirty: dirty.has(key(code)), locked: readonly(code), refused: refused.has(key(code)) }]">
              <div class="pim-f-label">
                <label :for="'f-' + a.id">{{ humanize(code) }}<span v-if="needed(code).length && schema.access.write" class="pim-req" :title="'Required for ' + needed(code).join(', ')" :aria-label="'required for ' + needed(code).join(', ')">*</span></label>
                <span v-if="dirty.has(key(code))" class="pim-f-note on">edited</span>
                <span v-else-if="note(code, a)" class="pim-f-note">{{ note(code, a) }}</span>
                <Button v-if="dirty.has(key(code))" type="button" :aria-label="'Revert ' + humanize(code)" title="Revert" :disabled="busy" @click="revert(code)" class="revert" text severity="secondary" size="small"><Icon icon="tabler:arrow-back-up" /></Button>
              </div>
              <FieldControl :catalog-id="catalogId" :attribute-code="code" :revision="termRevision" :attribute="a" :model-value="current(code)" :editor-tag="editorFor(a)" :link-tag="linkFor(a)" :disabled="busy || loading" :readonly="readonly(code)" :context="context" :detail-tag="detailFor(a)" :label="humanize(code)" :problem="refused.get(key(code))" @validity="validity(code, $event)" @update:model-value="edit(code, $event)" />
            </div>
          </div>
        </section>
        <template v-for="p in slots.panels" :key="p.tag">
          <section v-if="mounted.includes(p.tag)" class="pim-extension-panel">
            <component :is="p.tag" :catalog-id="catalogId" :product-id="product.product_id" :family="product.family" :readonly="!schema.access.write || undefined" @navigate="follow" />
          </section>
        </template>
      </section>
      <aside class="pim-stack">
        <div class="pim-table">
          <div class="pim-group-head"><Icon icon="tabler:history" /><h3>History</h3></div>
          <div class="pim-card-body pad pim-stack history">
            <div v-if="historyError" class="kx-err" role="alert">{{ historyError }}</div>
            <div v-else-if="history.length === 0" class="muted small">No changes recorded yet.</div>
            <div v-if="peopleError" class="muted small" role="status">Names unavailable: {{ peopleError }}</div>
            <div v-for="e in history" :key="e.seq + ':' + e.n" class="pim-history-row">
              <div :title="describe(e) + (e.ctx ? ' · ' + e.ctx : '')">{{ describe(e) }}<span v-if="e.ctx" class="muted small"> · {{ e.ctx }}</span></div>
              <div class="muted small pim-history-by"><span>{{ people[e.actor] ?? readable(e.actor, 'Person') }}<template v-if="e.source"> via {{ e.source }}</template></span><time :datetime="e.at">{{ when(e.at) }}</time></div>
            </div>
          </div>
        </div>
        <div class="pim-table">
          <div class="pim-group-head"><Icon icon="tabler:circle-check" /><h3>Readiness</h3></div>
          <div class="pim-card-body pad pim-stack">
            <div v-if="!product.is_item" class="muted small">Readiness is evaluated on items.</div>
            <div v-else-if="readiness.length === 0" class="muted small">No requirement sets.</div>
            <div v-for="[set, findings] in readiness" :key="set" class="row">
              <span class="pim-dot" :class="findings.length ? 'bad' : 'ok'"></span><span>{{ humanize(set) }}</span>
              <span class="muted small">{{ findings.length ? findings.length + ' to fix' : 'Ready' }}</span>
            </div>
            <ul v-if="readiness.some(([, f]) => f.length)" class="small muted pim-findings">
              <template v-for="[set, findings] in readiness" :key="set"><li v-for="(f, i) in findings" :key="set + i">{{ explain(f) }}</li></template>
            </ul>
          </div>
        </div>
      </aside>
    </div>


  </template>
</template>
