<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import type { Section } from './model'
const props = defineProps<{ counts: Record<string, number>; revision: number; sections: Section[] }>()
const steps = computed(() =>
  props.sections.map((s) => ({ id: s.id, title: s.title, count: props.counts['step.' + s.id] ?? 0 })),
)
</script>
<template>
  <section class="box" v-if="counts.view">
    <h3>Public page · revision {{ revision }}</h3>
    <div class="metrics">
      <div
        v-for="[key, label] in [
          ['view', 'Views'],
          ['start', 'Starts'],
          ['completed', 'Submitted'],
        ]"
        :key="key"
      >
        <small>{{ label }}</small><strong>{{ counts[key] ?? 0 }}</strong>
      </div>
    </div>
    <details v-if="steps.some((s) => s.count)">
      <summary>Step visits</summary>
      <label v-for="s in steps" :key="s.id"
        >{{ s.title }} · {{ s.count }}
        <progress :max="Math.max(counts.view, s.count)" :value="s.count" />
      </label>
    </details>
    <small>Views and first edits count once per page load. A skipped step can reflect branching.</small>
  </section>
</template>
