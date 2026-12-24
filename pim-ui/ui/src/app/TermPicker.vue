<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import MultiSelect from 'primevue/multiselect'
import Select from 'primevue/select'
import Button from 'primevue/button'
import { computed, onUnmounted, ref, watch } from 'vue'
import { pim } from '../api'
import type { AttributeView, TermRow } from '../types'
import { members, termCode, termLabel, type Ref } from '../forms'
import { latestRequest } from '@kickside/ui-kit/latestRequest'

const props = defineProps<{ catalogId: string; attribute: AttributeView; modelValue: unknown; disabled?: boolean; revision?: number; inputId?: string; label?: string; readonly?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: unknown] }>()
const terms = ref<TermRow[]>([])
const next = ref<string>()
const error = ref('')
const loading = ref(false)
const begin = latestRequest()
const multi = computed(() => props.attribute.cardinality !== 'one')
const selected = computed(() => members(props.attribute, props.modelValue).map(value => typeof value === 'string' ? value : termCode(value as Ref)))
// A selected term that no loaded page holds, or that is retired, stays listed under its code.
const options = computed(() => {
  const listed = terms.value.filter(term => !term.retired || selected.value.includes(term.code)).map(term => ({ value: term.code, label: termLabel(term) }))
  const known = new Set(listed.map(option => option.value))
  return [...selected.value.filter(code => !known.has(code)).map(code => ({ value: code, label: code })), ...listed]
})
async function load(cursor?: string) {
  const current = begin()
  error.value = ''; loading.value = true
  try {
    const page = await pim.termsPage(props.catalogId, props.attribute.vocabulary!, cursor)
    if (!current()) return
    terms.value = cursor ? [...terms.value, ...page.terms] : page.terms
    next.value = page.next
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load the choices.'
  } finally { if (current()) loading.value = false }
}
watch(() => [props.catalogId, props.attribute.vocabulary, props.revision], () => { void load() }, { immediate: true })
onUnmounted(() => { begin() })
</script>

<template>
  <div class="pim-stack tight">
    <p v-if="readonly" class="pim-read" :class="{ muted: !selected.length }">{{ options.filter(option => selected.includes(option.value)).map(option => option.label).join(', ') || 'Not set' }}</p>
    <component v-else :is="multi ? MultiSelect : Select" :input-id="inputId" :aria-label="label" :model-value="multi ? selected : selected[0]" :options="options"
      option-label="label" option-value="value" filter reset-filter-on-hide show-clear append-to="self" :display="multi ? 'chip' : undefined"
      :placeholder="multi ? 'Choose' : 'Not set'" :disabled="disabled" :loading="loading" empty-message="No choices yet"
      empty-filter-message="No match in the loaded choices"
      @update:model-value="emit('update:modelValue', multi ? $event ?? [] : $event ?? undefined)">
      <template v-if="next" #footer>
        <Button type="button" class="pim-more-terms" label="Load more choices" text size="small" :loading="loading" @click.stop="load(next)" />
      </template>
    </component>
    <div v-if="error" class="kx-err inline" role="alert">{{ error }}</div>
  </div>
</template>
