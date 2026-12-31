<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'
import KxSegmented from '@kickside/ui-kit/KxSegmented.vue'
import { copyOf, WIDTHS, type Definition } from './model'

const props = defineProps<{ definition: Definition }>()
const emit = defineEmits<{ failed: [message: string] }>()
type Answers = Record<string, { values: Record<string, unknown> }[]>
type Runtime = HTMLElement & { mount: (definition: Definition, options: object) => void }
const width = ref('desktop'),
  stage = ref<HTMLDivElement>()

function ending(form: Definition, answers: Answers) {
  let score = 0
  for (const section of form.sections)
    for (const row of answers[section.id] ?? [])
      for (const f of section.fields) score += f.points?.[f.options?.indexOf(String(row.values[f.id])) ?? -1] ?? 0
  const reached = form.outcomes?.filter((item) => score >= item.minimum).at(-1)
  return { score, ending: reached?.message, receipt: 'preview' }
}
function show() {
  const form = copyOf(props.definition),
    element = document.createElement('kickside-form') as Runtime
  element.toggleAttribute('branded', (form.audience ?? 'internal') !== 'internal')
  stage.value?.replaceChildren(element)
  element.mount(form, {
    send: async (body: { action: string; answers?: Answers }) =>
      body.action === 'submit' ? ending(form, body.answers ?? {}) : { file: crypto.randomUUID() },
  })
}
onMounted(async () => {
  try {
    await loadByTagName('kickside-form', { timeoutMs: 8000 })
    show()
  } catch {
    emit('failed', 'The preview could not be loaded.')
  }
})
</script>
<template>
  <section class="canvas preview">
    <div class="line spread">
      <p>Preview only. Nothing is submitted or uploaded.</p>
      <KxSegmented v-model="width" label="Preview width" :options="WIDTHS" />
      <button class="kx-btn kx-btn-ghost" @click="show">Reset</button>
    </div>
    <!-- The answers of a preview say nothing about the draft of the form. -->
    <div ref="stage" :class="{ compact: width === 'phone' }" @dirty-change.stop />
  </section>
</template>
