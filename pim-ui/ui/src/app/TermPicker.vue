<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import Checkbox from 'primevue/checkbox'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'
import { computed, onUnmounted, ref, watch } from 'vue'
import { pim } from '../api'
import type { AttributeView, TermRow } from '../types'
import { members, termCode, termLabel as label, type Ref } from '../forms'
import { latestRequest } from '@kickside/ui-kit/latestRequest'

const props = defineProps<{ catalogId: string; attribute: AttributeView; modelValue: unknown; disabled?: boolean; revision?: number }>()
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const terms = ref<TermRow[]>([])
const next = ref<string>()
const after = ref<string>()
const search = ref('')
const error = ref('')
const loading = ref(false)
const begin = latestRequest()
const multi = computed(() => props.attribute.cardinality !== 'one')
const selected = computed(() => members(props.attribute, props.modelValue).map(value => typeof value === 'string' ? value : termCode(value as Ref)))
const visible = computed(() => terms.value.filter(term => !term.retired && (label(term) + ' ' + term.code).toLocaleLowerCase().includes(search.value.toLocaleLowerCase())))
function toggle(code: string, checked: boolean) {
  const values = selected.value.filter(value => value !== code)
  if (checked) values.push(code)
  emit('update:modelValue', multi.value ? values : checked ? code : undefined)
}
async function load(cursor?: string) {
  const current = begin()
  error.value = ''; loading.value = true
  try {
    const page = await pim.termsPage(props.catalogId, props.attribute.vocabulary!, cursor)
    if (!current()) return
    terms.value = page.terms; next.value = page.next; after.value = cursor; search.value = ''
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load terms.'
  } finally { if (current()) loading.value = false }
}
watch(() => [props.catalogId, props.attribute.vocabulary, props.revision], () => { void load(after.value) }, { immediate: true })
onUnmounted(() => { begin() })
</script>

<template>
  <div class="pim-stack">
    <div v-if="error" class="kx-err" role="alert">{{ error }}</div>
    <div v-if="selected.length" class="pim-chips">
      <Button v-for="code in selected" :key="code" type="button" :disabled="disabled" :aria-label="'Remove ' + code" @click="toggle(code, false)" class="kx-tag-sm" severity="secondary" outlined><Icon icon="tabler:x" aria-hidden="true" /> {{ terms.find(term => term.code === code) ? label(terms.find(term => term.code === code)!) : code }}</Button>
    </div>
    <InputText v-model="search" type="search" placeholder="Search terms on this page" :disabled="loading || disabled" aria-label="Search terms on this page" />
    <div class="pim-choices" role="group" aria-label="Terms">
      <label v-for="term in visible" :key="term.code" class="row" :class="{ on: selected.includes(term.code) }">
        <Checkbox :name="'terms-' + attribute.id" :model-value="selected.includes(term.code)" :disabled="disabled || loading" @update:model-value="toggle(term.code, $event)" binary />{{ label(term) }}
      </label>
    </div>
    <span v-if="!visible.length && !loading && !error" class="muted small">No terms on this page.</span>
    <div class="row">
      <Button type="button" :disabled="loading || !after" @click="load()" severity="secondary" outlined size="small"><Icon icon="tabler:chevrons-left" aria-hidden="true" /> First terms</Button>
      <Button type="button" :disabled="loading || !next" @click="load(next)" severity="secondary" outlined size="small"><Icon icon="tabler:chevron-right" aria-hidden="true" /> Next terms</Button>
    </div>
  </div>
</template>
