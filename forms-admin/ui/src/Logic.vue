<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import KxFormField from '@kickside/ui-kit/KxFormField.vue'
import type { Field } from './model'
// Shows its subject only after an earlier answer.
const props = defineProps<{ label: string; subject: { when?: Field['when'] }; sources: Field[] }>()
function choose(e: Event) {
  const f = props.sources.find((x) => x.id === (e.target as HTMLSelectElement).value)
  if (f) props.subject.when = { field: f.id, equals: f.type === 'toggle' ? true : (f.options?.[0] ?? '') }
  else delete props.subject.when
}
const answers = () =>
  props.sources.find((x) => x.id === props.subject.when?.field)?.options ?? [true, false]
</script>
<template>
  <template v-if="subject.when || sources.length">
    <KxFormField :label="label">
      <select class="kx-nativeselect" :value="subject.when?.field ?? ''" @change="choose">
        <option value="">Always</option>
        <option v-for="f in sources" :key="f.id" :value="f.id">{{ f.label }}</option>
      </select>
    </KxFormField>
    <KxFormField v-if="subject.when" label="Equals">
      <select v-model="subject.when.equals" class="kx-nativeselect">
        <option v-for="v in answers()" :key="String(v)" :value="v">
          {{ v === true ? 'Yes' : v === false ? 'No' : v }}
        </option>
      </select>
    </KxFormField>
  </template>
</template>
