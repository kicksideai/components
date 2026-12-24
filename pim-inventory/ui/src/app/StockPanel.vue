<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Tag from 'primevue/tag'
import InputNumber from 'primevue/inputnumber'
import SelectButton from 'primevue/selectbutton'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Button from 'primevue/button'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { Icon } from '@iconify/vue'
import { computed, onUnmounted, ref, watch } from 'vue'
import { useProps, useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { on } from '@wippy-fe/proxy'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { ApiError, inventory, key } from '../api'
import { when } from '../when'
import type { Location, Reservation, Stock } from '../types'

// Stock of one product per location and the holds in flight. Writers also receive, count and release;
// the server decides access again for every command.
const props = useProps<{ catalogId?: string; productId?: string; family?: string; readonly?: boolean }>()

const locations = ref<Location[]>([])
const stock = ref<Stock[]>([])
const held = ref<Reservation[]>([])
const error = ref('')
const busy = ref(false)
const mode = ref<'receive' | 'adjust'>('receive')
const locationId = ref('')
const amount = ref<number | null>(null)
const note = ref('')
const pending = ref<{ catalog: string; product: string; mode: 'receive' | 'adjust'; location: string; amount: number; note?: string; key: string } | null>(null)
const begin = latestRequest()

const rows = computed(() => locations.value.filter((l) => l.active || stock.value.some((s) => s.location_id === l.location_id)).map((l) => {
  const s = stock.value.find((x) => x.location_id === l.location_id)
  return { location: l, on_hand: s?.on_hand ?? 0, reserved: s?.reserved ?? 0, available: s?.available ?? 0 }
}))
const total = computed(() => rows.value.reduce((n, r) => n + r.available, 0))
const readonly = computed(() => props.value.readonly === true)
const activeLocations = computed(() => locations.value.filter((l) => l.active))
function titleOf(id: string): string { return locations.value.find((l) => l.location_id === id)?.title || 'Unknown location' }

async function load() {
  const catalog = props.value.catalogId
  const product = props.value.productId
  if (!catalog || !product) return
  const current = begin()
  error.value = ''
  try {
    const [ls, st] = await Promise.all([inventory.locations(catalog), inventory.stock(catalog, [product])])
    if (!current()) return
    locations.value = ls
    stock.value = st.stock
    held.value = st.held
    if (!locationId.value && ls.length) locationId.value = (ls.find((l) => l.active) ?? ls[0]).location_id
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load the stock.'
  }
}

async function submit() {
  const catalog = props.value.catalogId
  const product = props.value.productId
  const n = Number(amount.value)
  if (!catalog || !product || amount.value === null || !locationId.value || !Number.isSafeInteger(n) || busy.value) return
  pending.value ??= { catalog, product, mode: mode.value, location: locationId.value, amount: n, note: note.value || undefined, key: key() }
  const command = pending.value
  busy.value = true
  error.value = ''
  try {
    if (command.mode === 'receive') await inventory.receive(command.catalog, command.product, command.location, command.amount, command.key, command.note)
    else await inventory.adjust(command.catalog, command.product, command.location, command.amount, command.key, command.note)
    pending.value = null
    amount.value = null
    note.value = ''
    await load()
  } catch (e) {
    if (e instanceof ApiError && ['unknown_location', 'product_not_found', 'plugin_disabled', 'reserved_exceeds', 'insufficient_stock', 'idempotency_mismatch'].includes(String(e.details?.code))) pending.value = null
    error.value = e instanceof Error ? e.message : 'Could not complete the command.'
  } finally {
    busy.value = false
  }
}

async function release(r: Reservation) {
  const catalog = props.value.catalogId
  if (!catalog) return
  busy.value = true
  try {
    await inventory.release(catalog, r.reservation_id)
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'The release was refused.'
  } finally {
    busy.value = false
  }
}

watch(() => [props.value.catalogId, props.value.productId], () => { void load() })
let unsubscribe = () => {}
watch(() => props.value.catalogId, catalog => {
  unsubscribe()
  unsubscribe = catalog ? on(`component.${catalog}`, () => { void load() }) : () => {}
}, { immediate: true })
useHostVisibilityRefresh(load)
onUnmounted(() => { unsubscribe(); begin() })
</script>

<template>
  <div class="pim-stock-surface">
    <header class="pim-panel-head">
      <Icon icon="tabler:building-warehouse" aria-hidden="true" />
      <h3>Stock</h3>
      <span class="muted small">{{ total }} available · {{ locations.length }} {{ locations.length === 1 ? 'location' : 'locations' }}</span>
    </header>
    <div class="pim-panel-body pim-stack">
      <div v-if="error" class="kx-err" role="alert">{{ error }}</div>
      <EmptyState v-if="locations.length === 0" icon="tabler:map-pin" title="No locations yet" hint="A catalog administrator adds them from Locations on the catalog page." />
      <table v-else class="pim-grid pim-stock-grid">
        <thead><tr><th>Location</th><th class="num">On hand</th><th class="num">Held</th><th class="num">Available</th></tr></thead>
        <tbody>
          <tr v-for="r in rows" :key="r.location.location_id">
            <td :title="r.location.title"><span class="pim-location-cell"><span>{{ r.location.title }}</span><span class="muted small mono">{{ r.location.code }}</span></span></td>
            <td class="num">{{ r.on_hand }}</td>
            <td class="num" :class="{ muted: r.reserved === 0 }">{{ r.reserved }}</td>
            <td class="num"><Tag class="kx-tag-sm" :severity="r.available > 0 ? 'success' : 'warn'">{{ r.available }}</Tag></td>
          </tr>
        </tbody>
        <tfoot v-if="rows.length > 1"><tr><td class="muted small">Total available</td><td></td><td></td><td class="num">{{ total }}</td></tr></tfoot>
      </table>
      <form v-if="!readonly && activeLocations.length" id="stock-change" class="pim-stock-command" @submit.prevent="submit">
        <SelectButton :disabled="busy || !!pending" v-model="mode" :options="[{ label: 'Receive', value: 'receive' }, { label: 'Count', value: 'adjust' }]" option-label="label" option-value="value" :allow-empty="false" aria-label="Change" />
        <InputNumber :disabled="busy || !!pending" v-model="amount" :min="mode === 'receive' ? 1 : 0" :placeholder="mode === 'receive' ? 'Units' : 'On hand'" aria-label="Quantity" required class="pim-stock-quantity" :step="1" :use-grouping="false" />
        <Select :disabled="busy || !!pending" v-model="locationId" aria-label="Location" :options="[...(activeLocations).map((l) => ({ value: l.location_id, label: String(l.title) }))]" option-label="label" option-value="value" appendTo="self" />
        <InputText :disabled="busy || !!pending" v-model="note" type="text" placeholder="Note" aria-label="Note" class="pim-stock-note" />
        <Button type="submit" :disabled="busy || amount === null">{{ pending ? 'Retry command' : mode === 'receive' ? 'Receive stock' : 'Record count' }}</Button>
      </form>
      <div v-if="held.length" class="pim-stack tight">
        <div class="small muted">Holds in flight</div>
        <div v-for="h in held" :key="h.reservation_id" class="row small pim-hold">
          <Tag class="kx-tag-sm" severity="warn">{{ h.qty }}</Tag>
          <span class="pim-one-line" :title="titleOf(h.location_id)">{{ titleOf(h.location_id) }}</span>
          <span class="muted pim-one-line">until {{ when(h.expires_at) }}</span>
          <span class="pim-grow"></span>
          <Button v-if="!readonly" type="button" :disabled="busy" @click="release(h)" text severity="secondary" size="small">Release</Button>
        </div>
      </div>
    </div>
  </div>
</template>
