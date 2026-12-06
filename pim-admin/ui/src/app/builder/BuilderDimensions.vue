<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { canEditSchema } from '../../state'
import AddSchemaCode from './AddSchemaCode.vue'
import DefinitionList from '../../shared/DefinitionList.vue'
import DefinitionRow from '../../shared/DefinitionRow.vue'
import Button from 'primevue/button'
// Dimensions: the contexts values vary by (locale, channel…), their members
// and which member falls back to which.
import { computed, useId } from 'vue'
import { Icon } from '@iconify/vue'
import type { Declaration, DimensionDecl, RemoveDecl, SchemaView } from '../../types'
import { humanize } from '../../forms'
import ChipPicker from './ChipPicker.vue'

const props = defineProps<{ draft: Declaration; schema: SchemaView }>()
const emit = defineEmits<{ remove: [kind: keyof RemoveDecl, id: string] }>()
const canEdit = computed(() => canEditSchema(props.schema))
const dims = computed(() => props.draft.dimensions ?? [])
const dimensionPrefix = useId()
function fieldId(dimension: DimensionDecl, field: string): string {
  return dimensionPrefix + '-' + dimension.name + '-' + field
}
function add(name: string) {
  (props.draft.dimensions ??= []).push({ name, members: [] })
}
// usedBy names the fields and requirements that still depend on a dimension;
// the engine refuses to drop a dimension they use, so the builder says so first.
function usedBy(d: DimensionDecl): string[] {
  const out: string[] = []
  for (const a of props.draft.aspects ?? []) for (const x of a.attributes ?? []) if (x.scope?.includes(d.name)) out.push(`${humanize(x.code)} (${humanize(a.namespace)})`)
  for (const f of props.draft.families ?? []) for (const r of f.requirements ?? []) if (r.context && d.name in r.context) out.push(`${humanize(r.id)} (${humanize(f.code)})`)
  return out
}
function remove(d: DimensionDecl) {
  if (usedBy(d).length) return
  dims.value.splice(dims.value.indexOf(d), 1)
  if (props.schema.declaration.dimensions?.some((x) => x.name === d.name)) emit('remove', 'dimensions', d.name)
}
function setMembers(d: DimensionDecl, list: string[]) {
  d.members = list
  if (d.fallback) for (const k of Object.keys(d.fallback)) if (!list.includes(k)) delete d.fallback[k]
}
function fallbackOf(d: DimensionDecl, m: string): string[] {
  return d.fallback?.[m] ?? []
}
function setFallback(d: DimensionDecl, m: string, list: string[]) {
  const fb = { ...(d.fallback ?? {}) }
  if (list.length) fb[m] = list
  else delete fb[m]
  if (Object.keys(fb).length) d.fallback = fb
  else delete d.fallback
}
</script>

<template>
  <DefinitionList :count="dims.length" :columns="['details', 'usage']">
    <DefinitionRow route-section="dimensions" :route-id="d.name" :title="humanize(d.name)" v-for="d in dims" :key="d.name" :usage="usedBy(d).length ? 'Used in ' + usedBy(d).length + ' places' : 'Unused'">
      <template #details><span class="muted small">{{ d.members.map(humanize).join(', ') || 'No allowed values' }}</span></template>
      <template v-if="canEdit" #actions>

        <Button type="button" :disabled="usedBy(d).length > 0" :aria-label="'Remove ' + humanize(d.name)" :title="usedBy(d).length ? 'Take the dimension off these first' : ''" @click="remove(d)" text severity="secondary" size="small"><Icon icon="tabler:trash" /></Button></template>
      <div class="pim-aspect">
        <p v-if="usedBy(d).length" class="small muted">Used by {{ usedBy(d).join(', ') }}</p>
        <div class="pim-fields">
          <div class="pim-f pim-w-full"><div class="pim-f-label"><label :id="fieldId(d, 'members')">Allowed values</label><span class="pim-f-note">for example, English and French for Language</span></div>
            <ChipPicker :disabled="!canEdit" :labelledby="fieldId(d, 'members')" :model-value="d.members" free placeholder="add member" @update:model-value="setMembers(d, $event)" /></div>
          <div v-for="m in d.members" :key="m" class="pim-f pim-w-half"><div class="pim-f-label"><label :id="fieldId(d, 'fallback-' + encodeURIComponent(m))">{{ m }} falls back to</label><span class="pim-f-note">in order, when it has no value</span></div>
            <ChipPicker :disabled="!canEdit" :labelledby="fieldId(d, 'fallback-' + encodeURIComponent(m))" :model-value="fallbackOf(d, m)" :options="d.members.filter((x) => x !== m).map((x) => ({ value: x }))" @update:model-value="setFallback(d, m, $event)" /></div>
        </div>
      </div>
    </DefinitionRow>
    <template v-if="canEdit" #add>
      <AddSchemaCode label="Dimension name" from-name action="Add dimension" :existing="dims.map(d => d.name)" @add="add">
        <span class="muted small">A dimension lets a value differ per member, with fallbacks between members.</span>
      </AddSchemaCode>
    </template>
  </DefinitionList>
</template>
