<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { api } from '@wippy-fe/proxy'
import { Icon } from '@iconify/vue'
import KxNotice from '@kickside/ui-kit/KxNotice.vue'
import Insights from './Insights.vue'
import Pager from './Pager.vue'
import { agree, command, moment, useAction, type ResponseRow, type Section } from './model'

const props = defineProps<{
  id: string
  saved: boolean
  editable: boolean
  received?: number
}>()
interface Answers {
  responses: ResponseRow[]
  sections: Record<string, Section[]>
  counts: Record<string, number>
  count: number
  live: number
  more: boolean
}
const data = ref<Answers>(),
  page = ref(0)
// The position before the first response of each visited page.
const starts = [0]
const { busy, error, run } = useAction()
async function load(at = page.value) {
  if (!props.saved) return
  const found = await command<Answers>('responses', { id: props.id, after: starts[at] })
  starts[at + 1] = found.responses.at(-1)?.seq ?? starts[at]!
  page.value = at
  data.value = found
}
const reload = () => run(() => load())
onMounted(reload)
let seen = props.received
// One read at a time: a change during a read is noticed when the read ends.
watch([() => props.received, busy], ([received, reading]) => {
  if (!reading && !error.value && data.value && received !== seen) {
    seen = received
    void reload()
  }
})

// The questions that were answered, in the order of the revision they belong to.
const answered = (row: ResponseRow) => data.value!.sections[row.revision]!.filter((section) => row.answers[section.id])
function shown(row: ResponseRow, value: unknown) {
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'boolean') return value ? 'Yes' : 'No'
  return row.files.find((file) => file.id === value)?.label ?? value
}
const download = (file: ResponseRow['files'][number]) =>
  run(async () => {
    const { data: content } = await api.get<Blob>(`/api/v1/uploads/${file.id}/raw`, { responseType: 'blob' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(content)
    link.download = file.label
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 10000)
  })
async function erase(row: ResponseRow) {
  if (
    !(await agree(
      `Erase response #${row.seq}?`,
      'This permanently deletes the answers and attached files. Copies in workflows stay.',
      'Erase response',
    ))
  )
    return
  await run(async () => {
    await command('erase', { id: props.id, receipt: row.id })
    await load()
  })
}
</script>
<template>
  <main class="settings">
    <div class="line spread">
      <h2 aria-live="polite">Responses · {{ data?.count ?? 0 }}</h2>
      <button class="kx-btn kx-btn-ghost" :disabled="busy" @click="reload">Refresh</button>
    </div>
    <KxNotice v-if="error" severity="danger" @dismiss="error = ''">{{ error }}</KxNotice>
    <Insights v-if="data" :counts="data.counts" :revision="data.live" :sections="data.sections[data.live] ?? []" />
    <p v-if="!data?.responses.length">{{ busy ? 'Loading responses…' : 'Responses appear here after the first submission.' }}</p>
    <details v-for="r in data?.responses" :key="r.id" class="kx-panel response">
      <summary>
        #{{ r.seq }} · {{ moment(r.created) }} · revision {{ r.revision
        }}<template v-if="r.score != null"> · Score {{ r.score }}</template>
      </summary>
      <section v-for="section in answered(r)" :key="section.id">
        <h3>{{ section.title }}</h3>
        <dl v-for="row in r.answers[section.id]" :key="row.id">
          <template v-for="field in section.fields.filter((f) => f.id in row.values)" :key="field.id">
            <dt>{{ field.label }}</dt>
            <dd>{{ shown(r, row.values[field.id]) }}</dd>
          </template>
        </dl>
      </section>
      <p v-if="r.files.length">Attachments come from the respondent. Scan them before you open them.</p>
      <div class="line">
        <button v-for="file in r.files" :key="file.id" class="kx-btn kx-btn-ghost file" :disabled="busy" @click="download(file)">
          <Icon icon="tabler:download" aria-hidden="true" /><span>{{ file.label }}</span>
        </button>
        <button v-if="editable" class="kx-btn kx-btn-quiet" :disabled="busy" @click="erase(r)">Erase response</button>
      </div>
    </details>
    <Pager label="Responses" :page="page" :busy="busy" :more="data?.more" @change="(n) => run(() => load(n))" />
  </main>
</template>
