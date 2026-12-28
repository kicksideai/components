<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import AutoComplete from 'primevue/autocomplete'
import Tag from 'primevue/tag'
import Textarea from 'primevue/textarea'
import Select from 'primevue/select'
import InputText from 'primevue/inputtext'
import ToggleSwitch from 'primevue/toggleswitch'
import Button from 'primevue/button'
import FileUpload, { type FileUploadUploaderEvent } from 'primevue/fileupload'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { host } from '@wippy-fe/proxy'
import { Icon } from '@iconify/vue'
import TermPicker from './TermPicker.vue'
import { ensureTag } from './mount'
import { go } from './route'
import { parseRecord } from '../state'
import { pim } from '../api'
import type { AssetMeta, AttributeView, ComponentMeta, ProductLabel, ProductRow } from '../types'
import {
  currencyOf, decimalText, display, formatBytes, isDate, isSafePreviewImage,
  members, productLabelText, target, termCode, unitsOf,
  type Dec, type Quantity, type Ref,
} from '../forms'

const MAX_ASSET_BYTES = 25 * 1024 * 1024

// One control per attribute form. modelValue is the canonical value the
// product holds (or the edited one); the control emits the value apply takes.
const props = defineProps<{
  catalogId: string
  attributeCode?: string
  revision?: number
  attribute: AttributeView
  modelValue: unknown
  editorTag?: string
  linkTag?: string
  detailTag?: string
  context?: Record<string, string>
  inputId?: string
  // Names the controls a label element cannot reach.
  label?: string
  disabled?: boolean
  // The reader may not change this value here: it shows as text.
  readonly?: boolean
  problem?: string
}>()
const emit = defineEmits<{ 'update:modelValue': [value: unknown]; validity: [valid: boolean] }>()

const componentPickerReady = ref(false)
onMounted(async () => { if (target(props.attribute) === 'component') componentPickerReady.value = await ensureTag('wc-component-picker') })
function pickComponent(event: Event) {
  const detail = (event as CustomEvent<{ thread_id?: string }>).detail
  const id = detail?.thread_id
  if (!id) { set(multi.value ? productRefs.value : undefined); return }
  const value: Ref = { ref: ['component', id] }
  set(multi.value ? [...productRefs.value.filter(ref => ref.ref[1] !== id), value] : value)
}

const a = computed(() => props.attribute)
const kind = computed(() => target(a.value))
const selectedCodes = computed(() => members(a.value, props.modelValue).map(value => typeof value === 'string' ? value : termCode(value as Ref)))
const multi = computed(() => a.value.cardinality !== 'one')
// Text of a value the reader may not change; references and media keep a view of their own below.
const plain = computed(() => props.readonly && !props.editorTag && a.value.form !== 'ref')
const readText = computed(() => {
  const v = props.modelValue
  return display(v, undefined, a.value)
})
const id = computed(() => props.inputId ?? 'f-' + a.value.id)
const repeated = computed<unknown[]>(() => Array.isArray(props.modelValue) ? props.modelValue : [])
const rowIds = ref<number[]>([])
let nextRowId = 0
let pendingRows: number[] | null = null
watch(() => props.modelValue, () => {
  rowIds.value = pendingRows?.length === repeated.value.length ? pendingRows : repeated.value.map((_, index) => rowIds.value[index] ?? nextRowId++)
  pendingRows = null
}, { immediate: true })
function repeatAt(index: number, value: unknown) {
  const next = [...repeated.value]; next[index] = value; set(next)
}
function addValue() {
  const value = a.value.form === 'record' ? {} : a.value.form === 'bool' ? false : a.value.form === 'int' || a.value.form === 'dec' ? 0 : ''
  pendingRows = [...rowIds.value, nextRowId++]
  set([...repeated.value, value])
}
const invalidRows = new Set<number>()
function rowValidity(index: number, valid: boolean) {
  if (valid) invalidRows.delete(index); else invalidRows.add(index)
  emit('validity', invalidRows.size === 0)
}
function removeValue(index: number) {
  invalidRows.delete(rowIds.value[index])
  emit('validity', invalidRows.size === 0)
  pendingRows = rowIds.value.filter((_, i) => i !== index)
  set(repeated.value.filter((_, i) => i !== index))
}
// The reason the catalog or the record check gives for refusing the value, tied to the control for screen readers.
const recordError = ref('')
const problemText = computed(() => recordError.value || props.problem || '')
const flaw = computed(() => problemText.value ? { 'aria-invalid': true, 'aria-describedby': id.value + '-problem' } : {})
const recordText = ref('')
let acceptedRecord = ''
watch(() => props.modelValue, value => {
  const canonical = JSON.stringify(value ?? {}, null, 1)
  if (canonical === acceptedRecord) return
  acceptedRecord = canonical
  recordText.value = canonical
  recordError.value = ''
  if (a.value.form === 'record' && !multi.value) emit('validity', true)
}, { immediate: true })
function setRecord(text: string) {
  recordText.value = text
  try {
    const value = parseRecord(text)
    acceptedRecord = JSON.stringify(value, null, 1)
    recordError.value = ''; emit('validity', true); set(value)
  } catch (e) {
    recordError.value = e instanceof Error ? e.message : 'Enter a JSON object.'
    emit('validity', false)
  }
}

function set(value: unknown) {
  emit('update:modelValue', value)
}

// text, identifier, rich text
const text = computed(() => (typeof props.modelValue === 'string' ? props.modelValue : props.modelValue == null ? '' : String(props.modelValue)))

// numbers keep the decimal text so a person sees what they typed
const numberText = computed(() => {
  const v = props.modelValue
  if (v == null) return ''
  if (typeof v === 'string' || typeof v === 'number') return String(v)
  return decimalText(v as Dec)
})

// quantity: amount and unit edited separately, sent as "amount unit"
const units = computed(() => unitsOf(a.value))
const qty = computed(() => {
  const v = props.modelValue
  if (v && typeof v === 'object' && 'v' in (v as Quantity)) { const q = v as Quantity; return { amount: decimalText(q.v), unit: q.u } }
  if (typeof v === 'string') { const [amount, unit] = v.split(/\s+/); return { amount: amount ?? '', unit: unit ?? units.value[0] ?? '' } }
  return { amount: '', unit: units.value[0] ?? '' }
})
function setQty(amount: string, unit: string) {
  set(amount.trim() === '' ? undefined : `${amount.trim()} ${unit}`)
}

// references shared list (products, assets, components)
const search = ref('')
const hits = ref<ProductRow[]>([])
const lookupError = ref('')
const productRefs = computed(() => members(a.value, props.modelValue).filter((m): m is Ref => !!m && typeof m === 'object' && 'ref' in (m as Ref)))

// products: combobox over query by text, displaying SKU + title with navigation
const productLabels = ref<Record<string, ProductLabel>>({})
async function lookup() {
  const q = typeof search.value === 'string' ? search.value.trim() : ''
  if (!q) { hits.value = []; return }
  try {
    hits.value = (await pim.query(props.catalogId, { text: q, limit: 8 })).items
  } catch (e) { lookupError.value = e instanceof Error ? e.message : 'Could not search products.' }
}
function pickProduct(p: ProductRow) {
  const rawName = p.values?.['core.name']
  const title = typeof rawName === 'string' && rawName.trim() ? rawName.trim() : undefined
  productLabels.value[p.product_id] = { sku: p.sku, title }
  const ref: Ref = { ref: ['product', p.product_id] }
  set(multi.value ? [...productRefs.value.filter((r) => r.ref[1] !== p.product_id), ref] : ref)
  search.value = ''
  hits.value = []
}
function dropProduct(refId: string) {
  const rest = productRefs.value.filter((r) => r.ref[1] !== refId)
  set(multi.value ? rest : undefined)
}
function openProduct(productId: string) {
  go({ name: 'product', id: props.catalogId, product: productId })
}
async function resolveProducts() {
  if (kind.value !== 'product') return
  for (const r of productRefs.value) {
    const productId = r.ref[1]
    if (productLabels.value[productId]) continue
    try {
      const got = await pim.product(props.catalogId, { id: productId })
      const rawName = got.values?.['core.name']?.value
      const title = typeof rawName === 'string' && rawName.trim() ? rawName.trim() : undefined
      productLabels.value[productId] = { sku: got.product.sku, title }
    } catch {
      productLabels.value[productId] = { sku: 'Linked product' }
    }
  }
}
onMounted(resolveProducts)
watch(productRefs, resolveProducts)

// assets: upload, authenticated thumbnail/file preview, download, and removal
const assetMetas = ref<Record<string, AssetMeta>>({})
const assetThumbUrls = ref<Record<string, string>>({})
const assetThumbLoading = new Set<string>()
const pendingDownloadRevokes = new Map<string, ReturnType<typeof setTimeout>>()
const openingAsset = ref<string | null>(null)
const assetError = ref('')
const uploading = ref(false)
let assetViewUnmounted = false
const maxAssetBytes = computed(() => {
  const configured = a.value.config?.max_bytes
  return typeof configured === 'number' && configured > 0 ? Math.min(configured, MAX_ASSET_BYTES) : MAX_ASSET_BYTES
})
const assetAccept = computed(() => {
  const list = a.value.config?.media_types
  return Array.isArray(list) && list.length ? list.filter((m): m is string => typeof m === 'string').join(',') : undefined
})
function assetKey(catalogId: string, assetId: string): string {
  return `${catalogId}\0${assetId}`
}
function assetMetaOf(assetId: string): AssetMeta | undefined {
  return assetMetas.value[assetKey(props.catalogId, assetId)]
}
function assetThumbOf(assetId: string): string | undefined {
  return assetThumbUrls.value[assetKey(props.catalogId, assetId)]
}
function activeAssetKeys(): Set<string> {
  if (kind.value !== 'asset') return new Set()
  return new Set(productRefs.value.map(r => assetKey(props.catalogId, r.ref[1])))
}
function revokeAssetThumb(key: string) {
  const url = assetThumbUrls.value[key]
  if (!url) return
  const next = { ...assetThumbUrls.value }
  delete next[key]
  assetThumbUrls.value = next
  URL.revokeObjectURL(url)
}
function pruneAssetThumbs() {
  const active = activeAssetKeys()
  for (const key of Object.keys(assetThumbUrls.value)) {
    if (!active.has(key)) revokeAssetThumb(key)
  }
}
async function loadAssetThumb(catalogId: string, assetId: string) {
  if (typeof pim.assetBlob !== 'function') return
  const key = assetKey(catalogId, assetId)
  if (assetThumbUrls.value[key] || assetThumbLoading.has(key)) return
  assetThumbLoading.add(key)
  try {
    const blob = await pim.assetBlob(catalogId, assetId)
    if (assetViewUnmounted || !activeAssetKeys().has(key)) return
    const objectUrl = URL.createObjectURL(blob)
    if (assetViewUnmounted || !activeAssetKeys().has(key)) {
      URL.revokeObjectURL(objectUrl)
      return
    }
    const previous = assetThumbUrls.value[key]
    assetThumbUrls.value = { ...assetThumbUrls.value, [key]: objectUrl }
    if (previous && previous !== objectUrl) URL.revokeObjectURL(previous)
  } catch {
    /* fallback icon renders when thumbnail bytes cannot load */
  } finally {
    assetThumbLoading.delete(key)
  }
}
async function ensureAsset(catalogId: string, assetId: string) {
  const key = assetKey(catalogId, assetId)
  let meta = assetMetas.value[key]
  if (!meta && typeof pim.assetMeta === 'function') {
    try {
      const fetched = await pim.assetMeta(catalogId, assetId)
      if (assetViewUnmounted || !activeAssetKeys().has(key)) return
      if (fetched) {
        meta = fetched
        assetMetas.value = { ...assetMetas.value, [key]: fetched }
      }
    } catch { /* fallback chip displays without raw machine id */ }
  }
  if (assetViewUnmounted || !activeAssetKeys().has(key)) return
  if (isSafePreviewImage(meta?.media_type)) {
    await loadAssetThumb(catalogId, assetId)
  }
}
function resolveAssets() {
  pruneAssetThumbs()
  if (kind.value !== 'asset') return
  const catalogId = props.catalogId
  for (const r of productRefs.value) {
    void ensureAsset(catalogId, r.ref[1])
  }
}
watch([() => props.catalogId, kind, productRefs], resolveAssets, { immediate: true })
onBeforeUnmount(() => {
  assetViewUnmounted = true
  for (const url of Object.values(assetThumbUrls.value)) URL.revokeObjectURL(url)
  assetThumbUrls.value = {}
  assetThumbLoading.clear()
  for (const [url, timer] of pendingDownloadRevokes) {
    clearTimeout(timer)
    URL.revokeObjectURL(url)
  }
  pendingDownloadRevokes.clear()
})

function triggerBlobDownload(url: string, filename: string) {
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
}

async function downloadAsset(assetId: string) {
  if (openingAsset.value === assetId) return
  const catalogId = props.catalogId
  const key = assetKey(catalogId, assetId)
  const filename = assetMetas.value[key]?.filename || 'asset'
  assetError.value = ''
  const existingUrl = assetThumbUrls.value[key]
  if (existingUrl) {
    triggerBlobDownload(existingUrl, filename)
    return
  }
  if (typeof pim.assetBlob !== 'function') return
  openingAsset.value = assetId
  try {
    const blob = await pim.assetBlob(catalogId, assetId)
    if (assetViewUnmounted) return
    const url = URL.createObjectURL(blob)
    triggerBlobDownload(url, filename)
    const timer = setTimeout(() => {
      pendingDownloadRevokes.delete(url)
      URL.revokeObjectURL(url)
    }, 10_000)
    pendingDownloadRevokes.set(url, timer)
  } catch (e) {
    if (!assetViewUnmounted) assetError.value = e instanceof Error ? e.message : 'Could not download file.'
  } finally {
    if (openingAsset.value === assetId) openingAsset.value = null
  }
}

async function onUploadFiles(event: FileUploadUploaderEvent) {
  const rawFiles = event.files
  const files = Array.isArray(rawFiles) ? rawFiles : rawFiles ? [rawFiles] : []
  if (!files.length || typeof pim.uploadAsset !== 'function') return
  assetError.value = ''
  const selected = multi.value ? files : [files[0]]
  for (const file of selected) {
    if (file.size <= 0) {
      assetError.value = `${file.name || 'File'} is empty.`
      return
    }
    if (file.size > maxAssetBytes.value) {
      assetError.value = `${file.name || 'File'} exceeds the ${formatBytes(maxAssetBytes.value)} limit.`
      return
    }
  }
  uploading.value = true
  try {
    let nextRefs = [...productRefs.value]
    const catalogId = props.catalogId
    for (const file of selected) {
      const uploaded = await pim.uploadAsset(catalogId, file, props.attributeCode)
      const key = assetKey(catalogId, uploaded.asset_id)
      assetMetas.value = {
        ...assetMetas.value,
        [key]: {
          asset_id: uploaded.asset_id,
          filename: uploaded.filename,
          media_type: uploaded.media_type,
          size: uploaded.size,
        },
      }
      const ref: Ref = { ref: ['asset', uploaded.asset_id] }
      nextRefs = multi.value ? [...nextRefs.filter(r => r.ref[1] !== uploaded.asset_id), ref] : [ref]
    }
    set(multi.value ? nextRefs : nextRefs[0])
  } catch (e) {
    assetError.value = e instanceof Error ? e.message : 'Could not upload file.'
  } finally {
    uploading.value = false
  }
}

// components: title/icon resolution & navigation
const componentMetas = ref<Record<string, ComponentMeta>>({})
async function resolveComponents() {
  if (kind.value !== 'component' || typeof pim.componentMeta !== 'function') return
  for (const r of productRefs.value) {
    const componentId = r.ref[1]
    if (componentMetas.value[componentId]) continue
    try {
      const meta = await pim.componentMeta(componentId)
      if (meta) componentMetas.value[componentId] = meta
    } catch { /* fallback label stays "Linked component" */ }
  }
}
onMounted(resolveComponents)
watch(productRefs, resolveComponents)

function componentTitle(componentId: string): string {
  return componentMetas.value[componentId]?.title || 'Linked component'
}
function componentIcon(componentId: string): string | undefined {
  return componentMetas.value[componentId]?.icon
}
function componentTargetRoute(componentId: string): string | undefined {
  return componentMetas.value[componentId]?.route
}
function openComponent(componentId: string) {
  const targetRoute = componentTargetRoute(componentId)
  if (targetRoute) host.navigate(targetRoute)
}

// link ids typed by hand when no picker is mounted
function setRefText(text: string) {
  const ids = text.split(',').map((t) => t.trim()).filter(Boolean)
  if (!ids.length) return set(undefined)
  const refs: Ref[] = ids.map((i) => ({ ref: [kind.value, i] }))
  set(multi.value ? refs : refs[0])
}

// dates
const dateValue = computed(() => (typeof props.modelValue === 'string' ? props.modelValue.slice(0, isDate(a.value) ? 10 : 16) : ''))
function setDate(v: string) {
  if (!v) return set(undefined)
  set(isDate(a.value) ? v : v + ':00Z')
}

// link kinds and plugin editors receive and return JSON through attributes and a change event
const json = computed(() => JSON.stringify(props.modelValue ?? null))
const configJson = computed(() => JSON.stringify(props.attribute.config ?? {}))
function onChange(e: Event) {
  const detail = (e as CustomEvent).detail
  set(detail && typeof detail === 'object' && 'value' in detail ? (detail as { value: unknown }).value : detail)
}
</script>

<template>
  <p v-if="plain" class="pim-read" :class="{ muted: !readText }">{{ readText || 'Not set' }}</p>
  <div v-else-if="multi && attribute.form !== 'ref' && !editorTag" class="pim-stack">
    <div v-for="(value, index) in repeated" :key="rowIds[index]" class="row">
      <FieldControl :catalog-id="catalogId" :attribute-code="attributeCode" :attribute="{ ...attribute, cardinality: 'one' }" :input-id="id + '-' + index" :revision="revision" :model-value="value" :disabled="disabled" :context="context" @update:model-value="repeatAt(index, $event)" @validity="rowValidity(rowIds[index], $event)" />
      <Button type="button" :disabled="disabled" :aria-label="'Remove value ' + (index + 1)" @click="removeValue(index)" severity="secondary" outlined><Icon icon="tabler:x" aria-hidden="true" /> Remove</Button>
    </div>
    <Button type="button" :disabled="disabled" @click="addValue" severity="secondary" outlined><Icon icon="tabler:plus" aria-hidden="true" /> Add value</Button>
  </div>
  <component :is="editorTag" v-else-if="editorTag" :catalog-id="catalogId" :value="json" :config="configJson" :context="JSON.stringify(context ?? {})" :cardinality="attribute.cardinality" :label="label" :readonly="disabled || undefined" @change="onChange" />

  <label v-else-if="attribute.form === 'bool'" class="row">
    <ToggleSwitch :input-id="id" :model-value="modelValue === true" :disabled="disabled" @update:model-value="set($event)" />
    <span>{{ modelValue === true ? 'Yes' : modelValue === false ? 'No' : 'Not set' }}</span>
  </label>

  <div v-else-if="currencyOf(attribute)" class="pim-money">
    <InputText v-bind="flaw" :id="id" type="text" inputmode="decimal" :value="numberText" :disabled="disabled" @input="set(($event.target as HTMLInputElement).value === '' ? undefined : ($event.target as HTMLInputElement).value)" />
    <span class="pim-currency" aria-hidden="true">{{ currencyOf(attribute) }}</span>
  </div>
  <InputText v-else-if="attribute.form === 'int' || attribute.form === 'dec'" v-bind="flaw" :id="id" type="text" inputmode="decimal" :value="numberText" :disabled="disabled" @input="set(($event.target as HTMLInputElement).value === '' ? undefined : ($event.target as HTMLInputElement).value)" />

  <div v-else-if="attribute.form === 'quantity'" class="pim-quantity">
    <InputText v-bind="flaw" :id="id" type="text" inputmode="decimal" :value="qty.amount" :disabled="disabled" @input="setQty(($event.target as HTMLInputElement).value, qty.unit)" />
    <Select :model-value="qty.unit" :disabled="disabled" @update:model-value="setQty(qty.amount, $event)" class="unit" :aria-label="label && label + ' unit'" :options="[...(units).map((u) => ({ value: u, label: String(u) }))]" option-label="label" option-value="value" appendTo="self" />
  </div>

  <InputText v-else-if="attribute.form === 'time'" v-bind="flaw" :id="id" :type="isDate(attribute) ? 'date' : 'datetime-local'" :value="dateValue" :disabled="disabled" @input="setDate(($event.target as HTMLInputElement).value)" />

  <TermPicker v-else-if="attribute.form === 'ref' && kind === 'term'" :readonly="readonly" :catalog-id="catalogId" :attribute="attribute" :model-value="modelValue" :disabled="disabled" :revision="revision" :input-id="id" :label="label" @update:model-value="set" />

  <div v-else-if="attribute.form === 'ref' && kind === 'asset'" class="pim-assets">
    <div v-if="assetError" class="kx-err inline" role="alert">{{ assetError }}</div>
    <div v-if="productRefs.length" class="pim-asset-list">
      <div v-for="r in productRefs" :key="r.ref[1]" class="pim-asset-item">
        <Button unstyled type="button" class="pim-asset-link kx-focus-outline" :disabled="openingAsset === r.ref[1]" :aria-label="'Download ' + (assetMetaOf(r.ref[1])?.filename || 'Attached file')" @click="downloadAsset(r.ref[1])">
          <img v-if="isSafePreviewImage(assetMetaOf(r.ref[1])?.media_type) && assetThumbOf(r.ref[1])" class="pim-asset-thumb" :src="assetThumbOf(r.ref[1])" :alt="assetMetaOf(r.ref[1])?.filename || 'Image preview'" />
          <Icon v-else icon="tabler:file" class="pim-asset-icon" aria-hidden="true" />
          <span class="pim-asset-meta">
            <span class="pim-asset-name">{{ assetMetaOf(r.ref[1])?.filename || 'Attached file' }}</span>
            <span v-if="assetMetaOf(r.ref[1])?.size != null" class="muted small">{{ formatBytes(assetMetaOf(r.ref[1])!.size) }}</span>
          </span>
        </Button>
        <Button v-if="!disabled && !readonly" type="button" :aria-label="'Remove ' + (assetMetaOf(r.ref[1])?.filename || 'file')" @click="dropProduct(r.ref[1])" size="small" text severity="secondary"><Icon icon="tabler:x" aria-hidden="true" /></Button>
      </div>
    </div>
    <p v-if="readonly && !productRefs.length" class="pim-read muted">Not set</p>
    <div v-if="!disabled && !readonly && (multi || !productRefs.length)" class="pim-asset-upload">
      <FileUpload mode="basic" custom-upload auto :accept="assetAccept" :multiple="multi" :disabled="disabled || uploading" :choose-label="uploading ? 'Uploading…' : (multi ? 'Upload files' : 'Upload file')" :choose-button-props="{ severity: 'secondary', outlined: true, size: 'small' }" @uploader="onUploadFiles" />
    </div>
  </div>

  <div v-else-if="attribute.form === 'ref' && kind === 'product'" class="pim-picker">
    <div v-if="lookupError" class="kx-err" role="alert">{{ lookupError }}</div>
    <div v-if="productRefs.length" class="pim-chips">
      <Tag v-for="r in productRefs" :key="r.ref[1]" class="kx-tag-sm" severity="secondary">
        <Button unstyled type="button" class="pim-chip-link kx-focus-outline mono" @click="openProduct(r.ref[1])">{{ productLabelText(productLabels[r.ref[1]]) || '…' }}</Button>
        <Button v-if="!disabled && !readonly" type="button" :aria-label="'Remove ' + (productLabels[r.ref[1]]?.sku ?? r.ref[1])" @click="dropProduct(r.ref[1])" size="small" text severity="secondary"><Icon icon="tabler:x" aria-hidden="true" /></Button>
      </Tag>
    </div>
    <p v-if="readonly && !productRefs.length" class="pim-read muted">Not set</p>
    <!-- Hidden rather than removed: the field still handles the click that picked its product. -->
    <AutoComplete v-if="!disabled && !readonly" v-show="multi || !productRefs.length" :input-id="id" v-model="search" :suggestions="hits" option-label="sku" appendTo="self" placeholder="Search products by SKU or text" :delay="200" @complete="lookup" @item-select="pickProduct($event.value)" />
  </div>

  <div v-else-if="readonly && attribute.form === 'ref' && kind === 'component' && !linkTag" class="pim-read" :class="{ muted: !productRefs.length }">
    <template v-if="!productRefs.length">Not set</template>
    <template v-else-if="detailTag"><component :is="detailTag" v-for="r in productRefs" :key="r.ref[1]" :catalog-id="catalogId" :kind="kind" :target="r.ref[1]" /></template>
    <div v-else class="pim-chips">
      <Tag v-for="ref in productRefs" :key="ref.ref[1]" class="kx-tag-sm" severity="secondary">
        <Icon v-if="componentIcon(ref.ref[1])" :icon="componentIcon(ref.ref[1])!" aria-hidden="true" />
        <Button v-if="componentTargetRoute(ref.ref[1])" unstyled type="button" class="pim-chip-link kx-focus-outline" @click="openComponent(ref.ref[1])">{{ componentTitle(ref.ref[1]) }}</Button>
        <span v-else>{{ componentTitle(ref.ref[1]) }}</span>
      </Tag>
    </div>
  </div>
  <p v-else-if="readonly && attribute.form === 'ref' && linkTag" class="pim-read" :class="{ muted: !productRefs.length }">
    <template v-if="!productRefs.length">Not set</template>
    <template v-else-if="detailTag"><component :is="detailTag" v-for="r in productRefs" :key="r.ref[1]" :catalog-id="catalogId" :kind="kind" :target="r.ref[1]" /></template>
    <template v-else>{{ readText }}</template>
  </p>
  <div v-else-if="attribute.form === 'ref' && kind === 'component' && !linkTag" class="pim-stack" :inert="disabled || undefined">
    <div v-if="productRefs.length" class="pim-chips">
      <Tag v-for="ref in productRefs" :key="ref.ref[1]" class="kx-tag-sm" severity="secondary">
        <Icon v-if="componentIcon(ref.ref[1])" :icon="componentIcon(ref.ref[1])!" aria-hidden="true" />
        <Button v-if="componentTargetRoute(ref.ref[1])" unstyled type="button" class="pim-chip-link kx-focus-outline" @click="openComponent(ref.ref[1])">{{ componentTitle(ref.ref[1]) }}</Button>
        <span v-else>{{ componentTitle(ref.ref[1]) }}</span>
        <Button v-if="!disabled" type="button" :aria-label="componentMetas[ref.ref[1]]?.title ? 'Remove ' + componentMetas[ref.ref[1]].title : 'Remove component'" @click="dropProduct(ref.ref[1])" text severity="secondary" size="small"><Icon icon="tabler:x" aria-hidden="true" /></Button>
      </Tag>
    </div>
    <wc-component-picker v-if="componentPickerReady" :value="JSON.stringify({ thread_id: multi ? '' : productRefs[0]?.ref[1] ?? '' })" @change="pickComponent" />
    <span v-else class="muted small">Component picker is loading.</span>
  </div>
  <component :is="linkTag" v-else-if="attribute.form === 'ref' && linkTag" :catalog-id="catalogId" :kind="kind" :value="json" :context="JSON.stringify(context ?? {})" :cardinality="attribute.cardinality" :label="label" :readonly="disabled || undefined" @change="onChange" />
  <InputText v-else-if="attribute.form === 'ref'" v-bind="flaw" :id="id" :value="selectedCodes.join(', ')" :disabled="disabled" :placeholder="kind + ' id'" @input="setRefText(($event.target as HTMLInputElement).value)" class="mono" />

  <Textarea v-else-if="attribute.form === 'record'" v-bind="flaw" :id="id" rows="3" :value="recordText" :disabled="disabled" @input="setRecord(($event.target as HTMLTextAreaElement).value)" class="mono" />
  <Textarea v-else-if="attribute.type.endsWith(':rich_text') || attribute.type.endsWith(':text') && text.length > 80" v-bind="flaw" :id="id" rows="3" :value="text" :disabled="disabled" @input="set(($event.target as HTMLTextAreaElement).value)"></Textarea>
  <InputText v-else v-bind="flaw" :id="id" :class="{ mono: attribute.type.endsWith(':identifier') }" type="text" :value="text" :disabled="disabled" @input="set(($event.target as HTMLInputElement).value)" />
  <span v-if="problemText" :id="id + '-problem'" class="kx-err inline" role="alert">{{ problemText }}</span>
  <template v-if="attribute.form === 'ref' && detailTag && !linkTag && !readonly">
    <component :is="detailTag" v-for="r in members(attribute, modelValue) as Ref[]" :key="r.ref[1]" :catalog-id="catalogId" :kind="kind" :target="r.ref[1]" />
  </template>
</template>
