<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useEvents } from '@wippy-fe/webcomponent-vue'
import { host } from '@wippy-fe/proxy'
import { computed, ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import {
  ArrowLeft,
  Plus,
  Trash2,
  Monitor,
  Smartphone,
  ChevronUp,
  ChevronDown,
  Copy,
  ExternalLink,
  Search,
  Layers,
  FilePlus2,
  Building2,
  MessageSquareText,
  Mail,
  Download,
  GripVertical,
  Undo2,
  Redo2,
  Check,
  Globe,
  Lock,
  Link2,
} from 'lucide-vue-next'
import { useInvalidation } from './realtime'
import Insights from './Insights.vue'
import Pager from './Pager.vue'
import Logic from './Logic.vue'
import Delivery from './Delivery.vue'
import {
  tools,
  field,
  uid,
  starter,
  command,
  type Field,
  type Kind,
  type Definition,
  type Summary,
  type FormData,
  type ResponseRow,
} from './model'
const listing = ref<Summary[]>([]),
  origin = ref(''),
  query = ref(''),
  busy = ref(false),
  error = ref(''),
  notice = ref('')
const tabs = ['Design', 'Preview', 'Publish', 'Responses'] as const
const showTools = ref(false)
const tab = ref<(typeof tabs)[number]>('Design'),
  editing = ref(false),
  compact = ref(false)
const record = ref<FormData>(),
  doc = ref<Definition>(starter('blank')),
  baseline = ref(''),
  si = ref(0),
  fi = ref(-1)
const section = computed(() => doc.value.sections[si.value]),
  selected = computed(() => section.value?.fields[fi.value])
const candidates = computed(() =>
  section.value.fields
    .slice(0, fi.value)
    .filter((f) => ['choice', 'rating', 'toggle', 'lookup'].includes(f.type)),
)
const dirty = computed(() => baseline.value !== JSON.stringify(doc.value))
const emit = useEvents<{ 'dirty-change': { dirty: boolean } }>()
watch(
  () => editing.value && dirty.value,
  (dirty) => emit('dirty-change', { dirty }),
  { flush: 'sync' },
)
const labels = ref<Record<string, Record<string, string>>>({})
const invitation = ref(''),
  responses = ref<ResponseRow[]>([]),
  total = ref(0),
  showImport = ref(false)
const refSource = ref({
  provider: 'kickside.forms:registry_provider',
  id: 'kickside.forms:contact',
  revision: '1',
})
const url = computed(() => origin.value + '/f/' + record.value?.id)
const embed = computed(
  () =>
    '<script defer src="' +
    origin.value +
    '/assets/embed.js"></scr' +
    'ipt>\n<kickside-public-form form-id="' +
    record.value?.id +
    '"></kickside-public-form>',
)
const offset = ref(0),
  more = ref(false)
const revisionsOffset = ref(0),
  invitesOffset = ref(0),
  responseOffset = ref(0)
const preview = ref<HTMLDivElement>(),
  history = ref<string[]>([]),
  future = ref<string[]>([])
const templates = [
  { name: 'Blank form', key: 'blank', icon: FilePlus2 },
  { name: 'Contact us', key: 'contact', icon: Mail },
  { name: 'Property review', key: 'review', icon: Building2 },
  { name: 'Feedback', key: 'feedback', icon: MessageSquareText },
]
let previous = '',
  drag = -1
watch(
  () => JSON.stringify(doc.value),
  (value) => {
    if (previous && previous !== value) {
      history.value = [...history.value.slice(-49), previous]
      future.value = []
    }
    previous = value
    notice.value = ''
  },
  { flush: 'sync' },
)
function undo(back: boolean) {
  const from = back ? history.value : future.value,
    to = back ? future.value : history.value
  const saved = from.pop()
  if (!saved) return
  to.push(JSON.stringify(doc.value))
  previous = saved
  doc.value = JSON.parse(saved)
  select(0)
}
async function attempt(fn: () => Promise<void>) {
  if (busy.value) return
  error.value = ''
  notice.value = ''
  busy.value = true
  try {
    await fn()
  } catch (e) {
    error.value = (e as Error).message
  } finally {
    busy.value = false
  }
}
let listingGeneration = 0
watch(query, (_, __, cleanup) => {
  const timer = window.setTimeout(
    () =>
      list(0).catch((e) => {
        error.value = e.message
      }),
    250,
  )
  cleanup(() => window.clearTimeout(timer))
})
async function list(position = offset.value) {
  const search = query.value
  const generation = ++listingGeneration
  const data = await command<{ forms: Summary[]; origin: string; more: boolean }>('list', {
    offset: position,
    search,
  })
  if (generation !== listingGeneration || query.value !== search) return
  offset.value = position
  more.value = data.more
  listing.value = data.forms
  origin.value = data.origin
}
function select(s: number, f = -1) {
  si.value = s
  fi.value = f
}
function setDoc(d: Definition, r?: FormData) {
  showTools.value = false
  previous = JSON.stringify(d)
  doc.value = d
  baseline.value = r ? previous : ''
  record.value = r
  invitation.value = ''
  history.value = []
  future.value = []
  select(0)
  editing.value = true
  showImport.value = false
  revisionsOffset.value = invitesOffset.value = responseOffset.value = 0
  stale.value = false
  requestGeneration++
  counts.value = {}
  expanded.value.clear()
  removals.value = 0
  total.value = 0
  responses.value = []
  error.value = ''
  notice.value = ''
}
async function open(id: string) {
  const r = await command<FormData>('get', { id })
  setDoc(r.definition, r)
  tab.value = 'Design'
}
async function fromSource() {
  const snapshot = await command<{ definition: Definition }>('resolve', { ref: refSource.value })
  setDoc({ ...snapshot.definition, audience: 'internal' })
  tab.value = 'Design'
}
function create(key: string) {
  if (key === 'contact') {
    refSource.value = {
      provider: 'kickside.forms:registry_provider',
      id: 'kickside.forms:contact',
      revision: '1',
    }
    return attempt(fromSource)
  }
  setDoc(starter(key))
  tab.value = 'Design'
}
async function save(action: string) {
  const snapshot = JSON.parse(JSON.stringify(doc.value))
  const current = record.value
  const result = await command<{ id: string; version: number }>(action, {
    id: current?.id,
    version: current?.version,
    definition: snapshot,
  })
  baseline.value = JSON.stringify(snapshot)
  record.value = {
    id: result.id,
    version: result.version,
    live: action === 'publish' ? result.version : action === 'withdraw' ? 0 : (current?.live ?? 0),
    definition: snapshot,
    revisions: current?.revisions ?? [],
    invitations: [],
  }
  invitation.value = ''
  await refresh(0, 0)
  notice.value =
    action === 'publish'
      ? 'Published revision ' + result.version
      : action === 'withdraw'
        ? 'Publication withdrawn.'
        : 'Draft saved.'
}
async function back() {
  if (
    dirty.value &&
    !(await host.confirm({
      header: 'Discard unsaved changes?',
      message: 'Your edits will be lost.',
      acceptLabel: 'Discard',
      rejectLabel: 'Keep editing',
    }))
  )
    return
  editing.value = false
  tab.value = 'Design'
  await attempt(list)
}
function guard(e: BeforeUnloadEvent) {
  if (editing.value && dirty.value) {
    e.preventDefault()
    e.returnValue = ''
  }
}
onMounted(() => {
  window.addEventListener('beforeunload', guard)
  attempt(list)
})
onBeforeUnmount(() => window.removeEventListener('beforeunload', guard))
function beginDrag(i: number, j: number) {
  drag = j
  select(i, j)
}
function dropField(i: number, j: number) {
  if (i === si.value) move(section.value.fields, drag, j)
  drag = -1
}
function addQuestion(i: number) {
  select(i)
  add('text')
}
function add(type: Kind) {
  showTools.value = false
  section.value.fields.push(field(type))
  fi.value = section.value.fields.length - 1
}
function addSection() {
  doc.value.sections.push({ id: uid(), title: 'New section', fields: [field('text')] })
  select(doc.value.sections.length - 1)
}
function move<T>(rows: T[], from: number, to: number) {
  if (from < 0 || from >= rows.length || to < 0 || to >= rows.length) return
  const sorted = rows.slice()
  sorted.splice(to, 0, ...sorted.splice(from, 1))
  if (rows === section.value.fields) {
    const fields = sorted as Field[]
    if (fields.some((f, i) => f.when && !fields.slice(0, i).some((x) => x.id === f.when?.field))) {
      error.value = 'Move the controlling question first.'
      return
    }
    section.value.fields = fields
    fi.value = to
  } else {
    const sections = sorted as Definition['sections']
    if (
      sections.some(
        (s, i) =>
          s.when && !sections.slice(0, i).some((prev) => prev.fields.some((f) => f.id === s.when?.field)),
      )
    ) {
      error.value = 'Move the controlling section first.'
      return
    }
    doc.value.sections = sections
    select(to)
  }
}
function remove() {
  if (selected.value) {
    if (
      doc.value.sections.some((s) => s.when?.field === selected.value.id) ||
      section.value.fields.some((f) => f.when?.field === selected.value.id)
    ) {
      error.value = 'Remove the dependent rule first.'
      return
    }
    section.value.fields.splice(fi.value, 1)
    fi.value = -1
  } else if (doc.value.sections.length > 1) {
    if (doc.value.sections.some((s) => section.value.fields.some((f) => f.id === s.when?.field))) {
      error.value = 'Remove the dependent step rule first.'
      return
    }
    doc.value.sections.splice(si.value, 1)
    select(0)
  }
}
function setLimit(e: Event) {
  const n = (e.target as HTMLInputElement).valueAsNumber
  if (Number.isNaN(n)) delete selected.value.max
  else selected.value.max = Math.min(16384, Math.max(1, Math.trunc(n)))
}
function condition(e: Event) {
  const f = candidates.value.find((item) => item.id === (e.target as HTMLSelectElement).value)
  if (!f) delete selected.value.when
  else selected.value.when = { field: f.id, equals: f.type === 'toggle' ? true : f.options![0] }
}
function duplicate() {
  const duplicate: Field = JSON.parse(JSON.stringify(selected.value))
  duplicate.id = uid()
  duplicate.label += ' copy'
  section.value.fields = [
    ...section.value.fields.slice(0, fi.value + 1),
    duplicate,
    ...section.value.fields.slice(fi.value + 1),
  ]
  fi.value++
}
function shortcut(e: KeyboardEvent) {
  if (!(e.ctrlKey || e.metaKey) || !editing.value || busy.value || tab.value !== 'Design') return
  if (e.key.toLowerCase() === 's') {
    e.preventDefault()
    if (dirty.value) attempt(() => save('save'))
  }
}
function choices(e: Event) {
  const old = selected.value.options ?? []
  selected.value.options = (e.target as HTMLTextAreaElement).value
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
  const points = selected.value.points
  if (points) selected.value.points = selected.value.options.map((v) => points[old.indexOf(v)] ?? 0)
}
function scores() {
  const f = selected.value
  if (f.points) delete f.points
  else f.points = f.options?.map((_, i) => i + 1)
}
function nps() {
  const f = selected.value
  f.options = Array.from({ length: 11 }, (_, i) => String(i))
  f.points = f.options.map(Number)
  f.wide = true
}
const counts = ref<Record<string, number>>({})
const removals = ref(0)
const metricsRevision = ref(0)
const expanded = ref(new Set<string>())
function toggleResponse(e: Event, id: string) {
  if ((e.target as HTMLDetailsElement).open) expanded.value.add(id)
  else expanded.value.delete(id)
}
async function erase(r: ResponseRow) {
  if (
    !record.value ||
    !(await host.confirm({
      header: 'Erase response #' + r.seq + '?',
      message:
        'Permanently delete these answers and attached files. Existing workflow copies are unaffected.',
      acceptLabel: 'Erase response',
      rejectLabel: 'Cancel',
    }))
  )
    return
  await command('erase', { id: record.value.id, receipt: r.id })
  await answers(responseOffset.value)
  notice.value = 'Answers and attachments erased.'
}
const stale = ref(false)
const liveError = ref(false)
let requestGeneration = 0
const invalidate = useInvalidation(async () => {
  if (busy.value) {
    invalidate()
    return
  }
  try {
    if (!editing.value) {
      await list()
    } else if (record.value) {
      const { id, version } = record.value
      const current = await command<{ seq: number; version: number; removals: number }>('status', { id })
      if (busy.value || record.value?.id !== id || record.value.version !== version || !editing.value)
        return
      stale.value = current.version !== version
      if (tab.value === 'Responses' && current.removals !== removals.value)
        await answers(responseOffset.value)
      else if (tab.value === 'Responses' && current.seq !== total.value) {
        const last = responses.value.at(-1)?.seq ?? 0
        if (last === total.value && responses.value.length < 100) await answers(responseOffset.value)
        else total.value = current.seq
      }
      if (tab.value === 'Publish' && !stale.value && !dirty.value) {
        const fresh = await command<FormData>('get', {
          id,
          revisionsOffset: revisionsOffset.value,
          invitesOffset: invitesOffset.value,
        })
        if (!busy.value && record.value?.id === id && record.value.version === fresh.version)
          record.value = fresh
      }
    }
    liveError.value = false
  } catch {
    liveError.value = true
  }
})
async function answers(after = 0) {
  if (!record.value) return
  const id = record.value.id
  const generation = ++requestGeneration
  const data = await command<{
    counts: Record<string, number>
    removals: number
    live: number
    responses: ResponseRow[]
    count: number
    labels: typeof labels.value
  }>('responses', { id: record.value.id, after })
  if (generation !== requestGeneration || record.value?.id !== id || !editing.value) return
  responseOffset.value = after
  responses.value = data.responses
  const visible = new Set(data.responses.filter((r) => !r.erased).map((r) => r.id))
  expanded.value = new Set([...expanded.value].filter((id) => visible.has(id)))
  counts.value = data.counts
  removals.value = data.removals
  metricsRevision.value = data.live
  total.value = data.count
  labels.value = data.labels
}
type PreviewAnswers = Record<string, { values: Record<string, unknown> }[]>
function previewEnding(d: Definition, answers: PreviewAnswers) {
  let score = 0
  for (const section of d.sections)
    for (const row of answers[section.id] ?? [])
      for (const f of section.fields) {
        if (!f.points) continue
        const i = f.options?.findIndex((option) => option === row.values[f.id]) ?? -1
        score += f.points[i] ?? 0
      }
  const ending = d.outcomes?.filter((item) => score >= item.minimum).at(-1)?.message
  return { score, ending, receipt: 'Preview only' }
}
async function switchTab(name: (typeof tabs)[number]) {
  tab.value = name
  error.value = ''
  if (name === 'Responses') await attempt(() => answers())
  if (name === 'Preview')
    await attempt(async () => {
      await nextTick()
      await import('/kickside-forms/element.js')
      const el = document.createElement('kickside-form') as HTMLElement & {
        mount: (d: Definition, options: object) => void
      }
      preview.value?.replaceChildren(el)
      const snapshot: Definition = JSON.parse(JSON.stringify(doc.value))
      el.mount(snapshot, {
        send: async (body: { action: string; answers?: PreviewAnswers }) =>
          body.action === 'upload'
            ? { file: crypto.randomUUID() }
            : previewEnding(snapshot, body.answers ?? {}),
      })
    })
}
async function restore(revision: number) {
  if (
    dirty.value &&
    !(await host.confirm({
      header: 'Replace your draft?',
      message: 'This replaces unsaved edits with revision ' + revision + '.',
      acceptLabel: 'Use revision',
      rejectLabel: 'Keep editing',
    }))
  )
    return
  const data = await command<{ definition: Definition }>('resolve', {
    ref: { provider: 'kickside.forms:database_provider', id: record.value?.id, revision: String(revision) },
  })
  doc.value = data.definition
  select(0)
  tab.value = 'Design'
}
async function invite() {
  invitation.value = (await command<{ url: string }>('invite', { id: record.value?.id })).url
  await refresh(revisionsOffset.value, 0)
}
async function refresh(revisions = revisionsOffset.value, invites = invitesOffset.value) {
  const latest = await command<FormData>('get', {
    id: record.value?.id,
    revisionsOffset: revisions,
    invitesOffset: invites,
  })
  if (latest.version !== record.value?.version)
    throw Error('Another editor saved changes. Reopen to see the latest revision.')
  revisionsOffset.value = revisions
  invitesOffset.value = invites
  record.value = latest
}
async function revoke(id: string) {
  await command('revoke', { id: record.value?.id, invitation: id })
  invitation.value = ''
  await refresh()
}
async function copy(text: string) {
  await navigator.clipboard.writeText(text)
  notice.value = 'Copied.'
}
async function download(file: { id: string; label: string }) {
  const { content } = await command<{ content: string }>('download', {
    id: record.value?.id,
    file: file.id,
  })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([Uint8Array.from(atob(content), (c) => c.charCodeAt(0))], {
      type: 'application/octet-stream',
    }),
  )
  a.download = file.label
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}
</script>
<template>
  <div class="workspace" @keydown="shortcut" :aria-busy="busy">
    <div v-if="error" role="alert" class="banner bad">
      {{ error }} <button class="kx-btn kx-btn-ghost" @click="error = ''">Dismiss</button>
    </div>
    <div v-else-if="notice" role="status" class="banner">{{ notice }}</div>
    <div v-if="editing && stale" class="banner" role="status">
      Another editor saved a revision. Your draft is unchanged.
      <button v-if="!dirty && record" class="kx-btn kx-btn-ghost" @click="attempt(() => open(record!.id))">
        Reopen
      </button>
    </div>
    <div v-if="liveError" class="banner" role="status">
      Updates paused. <button @click="invalidate">Retry</button>
    </div>
    <main v-if="!editing" class="library">
      <header class="line">
        <div>
          <h1>Forms</h1>
          <p>Create a request and collect responses.</p>
        </div>
        <button class="kx-btn kx-btn-ghost" @click="showImport = !showImport">
          <Layers />From provider
        </button>
        <button class="kx-btn kx-btn-primary" :disabled="busy" @click="create('blank')">
          <Plus />New form
        </button>
      </header>
      <form v-if="showImport" class="box line" @submit.prevent="attempt(fromSource)">
        <label>Provider binding<input v-model.trim="refSource.provider" required /></label
        ><label>Definition ID<input v-model.trim="refSource.id" required /></label>
        <label>Revision<input v-model.trim="refSource.revision" required /></label
        ><button class="kx-btn kx-btn-primary">Use definition</button>
      </form>
      <h2>Start with a template</h2>
      <div class="templates">
        <button v-for="t in templates" :key="t.key" class="tile" :disabled="busy" @click="create(t.key)">
          <span :class="['picture', t.key]"
            ><component :is="t.icon" /><span class="mini"><i /><i /><i /></span
          ></span>
          <strong>{{ t.name }}</strong>
        </button>
      </div>
      <div class="line">
        <h2>Workspace forms</h2>
        <label class="kx-search"
          ><Search class="kx-search-ico" /><input
            type="search"
            v-model="query"
            aria-label="Search forms"
            class="kx-search-input"
            placeholder="Search forms"
        /></label>
      </div>
      <div class="box rows">
        <button
          v-for="item in listing"
          :key="item.id"
          @click="attempt(() => open(item.id))"
          :disabled="busy"
        >
          <span class="symbol"><Layers /></span
          ><span class="name"
            >{{ item.title }}<small>{{ new Date(item.changed * 1000).toLocaleDateString() }}</small></span
          >
          <span :class="['badge', { live: item.live }]">{{
            item.live ? 'Live · v' + item.live : 'Draft'
          }}</span>
          <span>{{ item.seq }} {{ item.seq === 1 ? 'response' : 'responses' }}</span>
        </button>
        <p v-if="!listing.length">
          {{
            busy ? 'Loading forms…' : query ? 'No matching forms.' : 'Your saved forms will appear here.'
          }}
        </p>
      </div>
      <Pager
        label="Forms"
        :size="50"
        :busy="busy"
        :offset="offset"
        :more="more"
        @change="(n) => attempt(() => list(n))"
      />
    </main>
    <template v-else>
      <header class="top line">
        <button class="kx-iconbtn" aria-label="Back to forms" @click="back" :disabled="busy">
          <ArrowLeft />
        </button>
        <strong class="crumb">{{ doc.title || 'Untitled form' }}</strong>
        <small>{{ dirty ? 'Unsaved' : record?.live === record?.version ? 'Published' : 'Draft' }}</small>
        <nav>
          <button
            v-for="t in tabs"
            :key="t"
            :aria-current="tab === t ? 'page' : undefined"
            :disabled="busy"
            @click="switchTab(t)"
          >
            {{ t }}
          </button>
        </nav>
        <button
          class="kx-btn kx-btn-ghost"
          aria-keyshortcuts="Control+S Meta+S"
          :disabled="busy || !dirty"
          @click="attempt(() => save('save'))"
        >
          Save draft
        </button>
      </header>
      <div v-if="tab === 'Design'" class="builder">
        <aside>
          <div class="line">
            <h3>Sections</h3>
            <button class="kx-iconbtn" aria-label="Add section" @click="addSection"><Plus /></button>
          </div>
          <button
            v-for="(s, i) in doc.sections"
            :key="s.id"
            class="sectionLink"
            :class="{ chosen: si === i }"
            @click="select(i)"
          >
            <span>{{ i + 1 }}</span>{{ s.title }}<small>{{ s.fields.length }}</small>
          </button>
          <hr />
          <h3 class="tool-heading">Insert a field</h3>
          <button
            class="kx-btn kx-btn-ghost toggle-tools"
            :aria-expanded="showTools"
            @click="showTools = !showTools"
          >
            <Plus v-if="!showTools" />{{ showTools ? 'Hide field types' : 'Insert a field' }}
          </button>
          <div class="toolbox" :class="{ expanded: showTools }">
            <button v-for="(tool, key) in tools" :key="key" @click="add(key)">
              <component :is="tool[1]" />{{ tool[0] }}
            </button>
          </div>
        </aside>
        <section class="canvas">
          <div class="line tools">
            <button class="kx-iconbtn" :disabled="!history.length" aria-label="Undo" @click="undo(true)">
              <Undo2 />
            </button>
            <button class="kx-iconbtn" :disabled="!future.length" aria-label="Redo" @click="undo(false)">
              <Redo2 />
            </button>
            <span class="spacer" />
            <button
              class="kx-iconbtn"
              :class="{ on: !compact }"
              aria-label="Desktop"
              :aria-pressed="!compact"
              @click="compact = false"
            >
              <Monitor />
            </button>
            <button
              class="kx-iconbtn"
              :class="{ on: compact }"
              aria-label="Phone"
              :aria-pressed="compact"
              @click="compact = true"
            >
              <Smartphone />
            </button>
          </div>
          <div :class="['sheet', doc.theme, { compact }]">
            <div class="mast">
              <input
                v-model="doc.title"
                aria-label="Form title"
                maxlength="120"
                placeholder="Form title"
              /><textarea
                v-model="doc.description"
                aria-label="Description"
                rows="2"
                placeholder="Add a description…"
              />
            </div>
            <article v-for="(s, i) in doc.sections" :key="s.id" :class="{ current: si === i }">
              <button class="sectionTitle" @click="select(i)">
                {{ s.title || 'Section' }} <small v-if="s.when">Conditional</small>
                <small v-if="s.repeated">Repeating</small>
              </button>
              <div :class="['cells', { grid: doc.layout === 'grid' }]">
                <button
                  v-for="(f, j) in s.fields"
                  :key="f.id"
                  :class="['cell', { full: f.wide || f.type === 'textarea', picked: si === i && fi === j }]"
                  draggable="true"
                  @dragstart="beginDrag(i, j)"
                  @dragover.prevent
                  @drop.prevent="dropField(i, j)"
                  @dragend="drag = -1"
                  @click="select(i, j)"
                >
                  <span class="line"
                    ><strong>{{ f.label || 'Question' }}{{ f.required ? ' *' : '' }}</strong
                    ><GripVertical
                  /></span>
                  <span v-if="f.control" class="cards"
                    ><span v-for="v in f.options" :key="v">{{ v }}</span></span
                  >
                  <span v-else :class="['mock', { tall: f.type === 'textarea' }]"
                    ><component :is="tools[f.type][1]" />{{ tools[f.type][0] }}</span
                  >
                  <small>{{ f.help }}{{ f.when ? ' · Conditional' : '' }}</small>
                </button>
              </div>
              <button class="add" @click="addQuestion(i)">＋ Add question</button>
            </article>
          </div>
        </section>
        <aside class="inspector">
          <template v-if="selected">
            <div class="line">
              <h3>{{ tools[selected.type][0] }}</h3>
              <button class="kx-iconbtn" aria-label="Done editing field" @click="fi = -1"><Check /></button>
            </div>
            <label>Label<input v-model="selected.label" maxlength="160" /></label>
            <label>Help text<textarea v-model="selected.help" rows="2" /></label>
            <label v-if="selected.options"
              >Choices, one per line<textarea
                :value="selected.options.join('\n')"
                rows="4"
                @change="choices"
              />
            </label>
            <button v-if="selected.type === 'rating'" class="kx-btn kx-btn-ghost" @click="nps">
              Use 0–10 scale
            </button>
            <details v-if="['choice', 'rating'].includes(selected.type)">
              <summary>{{ selected.points ? 'Edit scores' : 'Scoring' }}</summary>
              <label class="tick"
                ><input type="checkbox" :checked="!!selected.points" @change="scores" />Assign points</label
              >
              <template v-if="selected.points">
                <label v-for="(option, i) in selected.options" :key="i"
                  >{{ option }}
                  <input v-model.number="selected.points[i]" type="number" min="0" max="10000" />
                </label>
              </template>
            </details>
            <label v-if="selected.type === 'choice'"
              >Display<select
                :value="selected.control || ''"
                @change="
                  ($event.target as HTMLSelectElement).value
                    ? (selected.control = 'cards')
                    : delete selected.control
                "
              >
                <option value="">Menu</option>
                <option value="cards">Choice cards</option>
              </select></label
            >
            <label class="tick"><input type="checkbox" v-model="selected.required" />Required</label>
            <label class="tick"><input type="checkbox" v-model="selected.wide" />Full width</label>
            <label v-if="candidates.length || selected.when"
              >Show when<select :value="selected.when?.field" @change="condition">
                <option value="">Always</option>
                <option v-for="x in candidates" :key="x.id" :value="x.id">{{ x.label }}</option>
              </select></label
            >
            <label v-if="selected.when"
              >Equals<select v-model="selected.when.equals">
                <option
                  v-for="x in candidates.find((c) => c.id === selected.when?.field)?.options ?? [
                    true,
                    false,
                  ]"
                  :key="String(x)"
                  :value="x"
                >
                  {{ x === true ? 'Yes' : x === false ? 'No' : x }}
                </option>
              </select></label
            >
            <label v-if="['text', 'textarea', 'email'].includes(selected.type)"
              >Byte limit<input
                type="number"
                min="1"
                max="16384"
                placeholder="4096"
                :value="selected.max"
                @change="setLimit"
            /></label>
            <small>Field ID · {{ selected.id }}</small>
            <div class="line">
              <button
                class="kx-iconbtn"
                aria-label="Duplicate field"
                :disabled="section.fields.length >= 48"
                @click="duplicate"
              >
                <Copy /></button
              ><button
                class="kx-iconbtn"
                aria-label="Move field up"
                @click="move(section.fields, fi, fi - 1)"
              >
                <ChevronUp /></button
              ><button
                class="kx-iconbtn"
                aria-label="Move field down"
                @click="move(section.fields, fi, fi + 1)"
              >
                <ChevronDown /></button
              ><button class="kx-btn kx-btn-ghost" :disabled="section.fields.length === 1" @click="remove">
                <Trash2 />Remove
              </button>
            </div>
          </template>
          <template v-else>
            <h3>Appearance</h3>
            <label
              >Layout<select v-model="doc.layout">
                <option :disabled="doc.sections.some((s) => s.when)" value="grid">Two columns</option>
                <option :disabled="doc.sections.some((s) => s.when)" value="stack">Stacked</option>
                <option value="steps">Guided steps</option>
              </select></label
            >
            <label
              >Theme<select v-model="doc.theme">
                <option value="forest">Forest</option>
                <option value="paper">Parchment</option>
                <option value="indigo">Indigo</option>
              </select></label
            >
            <label>Submit button<input v-model="doc.submit" placeholder="Submit" /></label>
            <label>Confirmation<textarea rows="2" v-model="doc.thanks" placeholder="Thank you…" /></label>
            <hr />
            <h3>Section {{ si + 1 }}</h3>
            <label>Title<input v-model="section.title" /></label>
            <Logic :definition="doc" :section="section" :index="si" />
            <label class="tick"
              ><input
                v-model="section.repeated"
                :disabled="doc.sections.some((s) => section.fields.some((f) => s.when?.field === f.id))"
                type="checkbox"
              />Allow repeated rows</label
            >
            <div class="line">
              <button
                class="kx-iconbtn"
                aria-label="Move section up"
                @click="move(doc.sections, si, si - 1)"
              >
                <ChevronUp /></button
              ><button
                class="kx-iconbtn"
                aria-label="Move section down"
                @click="move(doc.sections, si, si + 1)"
              >
                <ChevronDown /></button
              ><button class="kx-btn kx-btn-ghost" @click="remove" :disabled="doc.sections.length === 1">
                <Trash2 />Remove
              </button>
            </div>
          </template>
        </aside>
      </div>
      <section v-else-if="tab === 'Preview'" class="canvas preview">
        <div class="line">
          <p>Preview only. Nothing is submitted or uploaded.</p>
          <button class="kx-btn kx-btn-ghost" @click="compact = !compact">
            {{ compact ? 'Desktop' : 'Phone' }}</button><button
            class="kx-btn kx-btn-ghost"
            @click="switchTab('Preview')"
          >
            Reset
          </button>
        </div>
        <div ref="preview" :class="{ compact }" />
      </section>
      <main v-else-if="tab === 'Publish'" class="settings">
        <div class="box">
          <h2>Who can respond?</h2>
          <p v-if="origin === 'disabled'">
            Install and configure Forms Public to accept external responses.
          </p>
          <button
            v-for="a in [
              { k: 'internal', label: 'Workspace members', icon: Lock },
              { k: 'invite', label: 'Invitation only', icon: Link2 },
              { k: 'open', label: 'Anyone with the link', icon: Globe },
            ]"
            :key="a.k"
            class="access"
            :disabled="a.k !== 'internal' && origin === 'disabled'"
            :class="{ chosen: (doc.audience || 'internal') === a.k }"
            @click="doc.audience = a.k"
          >
            <component :is="a.icon" />{{ a.label }}<Check v-if="(doc.audience || 'internal') === a.k" />
          </button>
          <label v-if="doc.audience === 'open'"
            >Public page<select
              :value="doc.template || 'shell'"
              @change="doc.template = ($event.target as HTMLSelectElement).value"
            >
              <option value="shell">Centered</option>
              <option value="split">Split cover</option>
            </select></label
          >
          <label v-if="doc.audience === 'open'"
            >Allowed embedding origin<input
              v-model.trim="doc.frame"
              placeholder="https://pages.example.com"
          /></label>
          <label
            >Placement ID<input v-model.trim="doc.placement" placeholder="Optional, e.g. contact-page"
          /></label>
          <label v-if="doc.audience === 'open'" class="tick"
            ><input type="checkbox" v-model="doc.resume" />Offer save on this device for 24 hours</label
          >
          <label v-if="doc.audience === 'open'" class="tick"
            ><input type="checkbox" v-model="doc.insights" />Count anonymous starts and step visits</label
          >
          <p>Publishing replaces the live revision and revokes outstanding invitations.</p>
          <button class="kx-btn kx-btn-primary" @click="attempt(() => save('publish'))" :disabled="busy">
            Publish revision
          </button>
        </div>
        <div class="box" v-if="record?.live">
          <h2>Live · revision {{ record.live }}</h2>
          <p v-if="dirty || record.live !== record.version">
            Your draft differs from the published revision.
          </p>
          <template v-else-if="doc.audience === 'open'">
            <a :href="url" target="_blank" rel="noopener noreferrer">{{ url }} <ExternalLink /></a>
            <button class="kx-btn kx-btn-ghost" @click="attempt(() => copy(url))"><Copy />Copy link</button>
            <details v-if="doc.frame">
              <summary>Embed on a website</summary>
              <label>Web Component<textarea rows="4" readonly :value="embed" /></label>
              <label
                >Iframe<textarea
                  rows="4"
                  readonly
                  :value="
                    '<iframe src=&quot;' +
                    url +
                    '&quot; title=&quot;Form&quot; width=&quot;100%&quot; height=&quot;720&quot;></iframe>'
                  "
                />
              </label>
            </details>
          </template>
          <template v-else-if="doc.audience === 'invite'">
            <Pager
              label="Invitations"
              :size="50"
              :busy="busy"
              :offset="invitesOffset"
              :more="record.more"
              @change="(n) => attempt(() => refresh(revisionsOffset, n))"
            />
            <p>Each invitation allows one response within 24 hours.</p>
            <button class="kx-btn kx-btn-ghost" @click="attempt(invite)" :disabled="busy">
              Create invitation
            </button>
            <label v-if="invitation">Private link<textarea readonly :value="invitation" /></label>
            <div class="line" v-for="item in record.invitations" :key="item.id">
              <small
                >{{ item.id.slice(0, 8) }} ·
                {{ item.expires * 1000 < Date.now() ? 'expired' : item.state }}</small
              ><button
                v-if="item.state === 'active'"
                class="kx-btn kx-btn-ghost"
                @click="attempt(() => revoke(item.id))"
              >
                Revoke
              </button>
            </div>
          </template>
          <p>Connect a workflow using the Form submissions source and this form ID.</p>
          <code>{{ record.id }}</code>
          <hr />
          <button
            class="kx-btn kx-btn-ghost"
            :disabled="busy || dirty"
            @click="attempt(() => save('withdraw'))"
          >
            Withdraw publication
          </button>
        </div>
        <Delivery
          v-if="record?.live && !dirty && record.live === record.version"
          :key="record.id + record.live"
          :id="record.id"
          :title="doc.title"
          :revision="record.live"
          :placement="doc.placement || ''"
          :audience="doc.audience || 'internal'"
        />
        <div class="box" v-if="record?.revisions.length">
          <h2>Version history</h2>
          <Pager
            label="Version history"
            :size="50"
            :busy="busy"
            :offset="revisionsOffset"
            :more="record.older"
            @change="(n) => attempt(() => refresh(n))"
          />
          <div class="line" v-for="r in record.revisions" :key="r.revision">
            <span>Revision {{ r.revision }} · {{ new Date(r.created * 1000).toLocaleDateString() }}</span
            ><button class="kx-btn kx-btn-ghost" @click="attempt(() => restore(r.revision))">
              Use as draft
            </button>
          </div>
        </div>
      </main>
      <main v-else class="settings">
        <div class="line">
          <h2 aria-live="polite">Responses · {{ total - removals }}</h2>
          <button class="kx-btn kx-btn-ghost" @click="attempt(() => answers(responseOffset))">
            Refresh
          </button>
        </div>
        <Insights
          :counts="counts"
          :revision="metricsRevision"
          :sections="!dirty && record?.version === metricsRevision ? doc.sections : []"
        />
        <p v-if="removals">{{ removals }} erased. Sequence numbers are preserved.</p>
        <p v-if="!responses.length">Responses will appear here after the first submission.</p>
        <details v-for="r in responses" :key="r.id" class="box" @toggle="toggleResponse($event, r.id)">
          <summary>
            #{{ r.seq }} · {{ new Date(r.created).toLocaleString() }} · revision {{ r.revision }}
            <span v-if="r.erased"> · Erased</span
            ><span v-else-if="r.score != null"> · Score {{ r.score }}</span>
          </summary>
          <template v-if="expanded.has(r.id) && !r.erased">
            <section v-for="(rows, key) in r.answers" :key="key">
              <h3>{{ labels[r.revision]?.[key] ?? key }}</h3>
              <dl v-for="row in rows" :key="row.id">
                <template v-for="(v, k) in row.values" :key="k"
                  ><dt>{{ labels[r.revision]?.[k] ?? k }}</dt>
                  <dd>
                    {{
                      Array.isArray(v) ? v.join(', ') : (r.files.find((file) => file.id === v)?.label ?? v)
                    }}
                  </dd></template
                >
              </dl>
            </section>
            <p v-if="r.files.length">Attachments are untrusted. Scan before opening.</p>
            <button
              v-for="file in r.files"
              :key="file.id"
              class="kx-btn kx-btn-ghost"
              @click="attempt(() => download(file))"
            >
              <Download />{{ file.label }}
            </button>
            <button class="kx-btn kx-btn-ghost" :disabled="busy" @click="attempt(() => erase(r))">
              Erase response
            </button>
          </template>
        </details>
        <Pager
          label="Responses"
          :size="100"
          :busy="busy"
          :offset="responseOffset"
          :more="total > responseOffset + 100"
          @change="(n) => attempt(() => answers(n))"
        />
      </main>
    </template>
  </div>
</template>
