<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import type { Definition, Section } from './model'
const props = defineProps<{ definition: Definition; section: Section; index: number }>()
const sources = computed(() =>
  props.definition.sections
    .slice(0, props.index)
    .filter((s) => !s.repeated)
    .flatMap((s) => s.fields.filter((f) => ['choice', 'rating', 'toggle'].includes(f.type))),
)
function choose(e: Event) {
  const f = sources.value.find((x) => x.id === (e.target as HTMLSelectElement).value)
  if (f) props.section.when = { field: f.id, equals: f.type === 'toggle' ? true : (f.options?.[0] ?? '') }
  else delete props.section.when
}
function add() {
  const rows = (props.definition.outcomes ??= [])
  rows.push({ minimum: (rows.at(-1)?.minimum ?? 0) + 1, message: '' })
}
function remove(i: number) {
  props.definition.outcomes?.splice(i, 1)
  if (!props.definition.outcomes?.length) delete props.definition.outcomes
}
</script>
<template>
  <div v-if="section.when || (definition.layout === 'steps' && sources.length)">
    <label
      >Show step when<select :value="section.when?.field ?? ''" @change="choose">
        <option value="">Always</option>
        <option v-for="f in sources" :key="f.id" :value="f.id">{{ f.label }}</option>
      </select></label
    >
    <label v-if="section.when"
      >Equals<select v-model="section.when.equals">
        <option
          v-for="v in sources.find((x) => x.id === section.when?.field)?.options ?? [true, false]"
          :key="String(v)"
          :value="v"
        >
          {{ v === true ? 'Yes' : v === false ? 'No' : v }}
        </option>
      </select></label
    >
  </div>
  <details>
    <summary>Score endings ({{ definition.outcomes?.length ?? 0 }})</summary>
    <small>Assign points to choices or ratings. The highest threshold reached sets the confirmation.</small>
    <div v-for="(ending, i) in definition.outcomes" :key="i">
      <label>Minimum score<input type="number" min="0" v-model.number="ending.minimum" /></label>
      <label>Confirmation<textarea maxlength="500" v-model="ending.message" /></label>
      <button class="kx-btn kx-btn-ghost" @click="remove(i)">Remove ending</button>
    </div>
    <button class="kx-btn kx-btn-ghost" :disabled="definition.outcomes?.length === 12" @click="add">
      Add ending
    </button>
  </details>
</template>
