<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import KxPanel from '@kickside/ui-kit/KxPanel.vue'
import type { Section } from './model'
const props = defineProps<{ counts: Record<string, number>; revision: number; sections: Section[] }>()
const totals = [
  ['view', 'Views'],
  ['start', 'Starts'],
  ['completed', 'Submitted'],
]
const steps = computed(() =>
  props.sections
    .map((s) => ({ id: s.id, title: s.title, count: props.counts['step.' + s.id] ?? 0 }))
    .filter((s) => s.count),
)
</script>
<template>
  <KxPanel v-if="counts.view" :title="'Public page · revision ' + revision">
    <dl class="metrics">
      <div v-for="[key, label] in totals" :key="key">
        <dt>{{ label }}</dt>
        <dd>{{ counts[key!] ?? 0 }}</dd>
      </div>
    </dl>
    <details v-if="steps.length">
      <summary>Step visits</summary>
      <label v-for="s in steps" :key="s.id">
        {{ s.title }} · {{ s.count }}
        <progress :max="Math.max(counts.view, s.count)" :value="s.count" />
      </label>
    </details>
    <small>Views and first edits count once per page load. A branch can skip a step.</small>
  </KxPanel>
</template>
