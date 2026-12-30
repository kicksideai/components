<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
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
  section.value.fields.slice(0, fi.value).filter((f) => f.options?.length || f.type === 'toggle'),
)
const dirty = computed(() => baseline.value !== JSON.stringify(doc.value))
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
const matches = computed(() =>
  listing.value.filter((item) => item.title.toLowerCase().includes(query.value.toLowerCase())),
)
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
async function list() {
  const data = await command<{ forms: Summary[]; origin: string }>('list')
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
  await refresh()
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
    doc.value.sections = sorted as Definition['sections']
    select(to)
  }
}
function remove() {
  if (selected.value) {
    if (section.value.fields.some((f) => f.when?.field === selected.value.id)) {
      error.value = 'Remove the dependent rule first.'
      return
    }
    section.value.fields.splice(fi.value, 1)
    fi.value = -1
  } else if (doc.value.sections.length > 1) {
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
  selected.value.options = (e.target as HTMLTextAreaElement).value
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
}
async function answers(after = 0) {
  if (!record.value) return
  const data = await command<{ responses: ResponseRow[]; count: number; labels: typeof labels.value }>(
    'responses',
    { id: record.value.id, after },
  )
  responses.value = after ? [...responses.value, ...data.responses] : data.responses
  total.value = data.count
  labels.value = { ...(after ? labels.value : {}), ...data.labels }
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
      el.mount(JSON.parse(JSON.stringify(doc.value)), {
        send: async (body: { action: string }) =>
          body.action === 'upload' ? { file: crypto.randomUUID() } : { receipt: 'Preview only' },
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
  await refresh()
}
async function refresh() {
  const latest = await command<FormData>('get', { id: record.value?.id })
  if (latest.version !== record.value?.version)
    throw Error('Another editor saved changes. Reopen to see the latest revision.')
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
        <h2>
          Workspace forms <small>{{ listing.length }}</small>
        </h2>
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
          v-for="item in matches"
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
        <p v-if="!matches.length">
          {{
            busy ? 'Loading forms…' : query ? 'No matching forms.' : 'Your saved forms will appear here.'
          }}
        </p>
      </div>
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
            <span>{{ i + 1 }}</span
            >{{ s.title }}<small>{{ s.fields.length }}</small>
          </button>
          <hr />
          <h3 class="tool-heading">Insert a field</h3>
          <button class="kx-btn kx-btn-ghost toggle-tools" :aria-expanded="showTools" @click="showTools = !showTools">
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
            <button class="kx-iconbtn" :class="{ on: compact }" aria-label="Phone" :aria-pressed="compact" @click="compact = true">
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
                {{ s.title || 'Section' }} <small v-if="s.repeated">Repeating</small>
              </button>
              <div :class="['cells', { grid: doc.layout === 'grid' }]">
                <button
                  v-for="(f, j) in s.fields"
                  :key="f.id"
                  :class="['cell', { full: f.wide || f.type === 'textarea', picked: si === i && fi === j }]"
                  draggable="true"
                  @dragstart="
                    drag = j;
                    select(i, j)
                  "
                  @dragover.prevent
                  @drop.prevent="
                    i === si && move(s.fields, drag, j);
                    drag = -1
                  "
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
              <button
                class="add"
                @click="
                  select(i);
                  add('text')
                "
              >
                ＋ Add question
              </button>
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
                <option value="grid">Two columns</option>
                <option value="stack">Stacked</option>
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
            <label class="tick"
              ><input v-model="section.repeated" type="checkbox" />Allow repeated rows</label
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
            {{ compact ? 'Desktop' : 'Phone' }}</button
          ><button class="kx-btn kx-btn-ghost" @click="switchTab('Preview')">Reset</button>
        </div>
        <div ref="preview" :class="{ compact }" />
      </section>
      <main v-else-if="tab === 'Publish'" class="settings">
        <div class="box">
          <h2>Who can respond?</h2>
          <p v-if="origin==='disabled'">Install and configure Forms Public to accept external responses.</p>
          <button
            v-for="a in [
              { k: 'internal', label: 'Workspace members', icon: Lock },
              { k: 'invite', label: 'Invitation only', icon: Link2 },
              { k: 'open', label: 'Anyone with the link', icon: Globe },
            ]"
            :key="a.k"
            class="access"
            :disabled="a.k!=='internal'&&origin==='disabled'"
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
              <label>Iframe<textarea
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
          <h2>Responses · {{ total }}</h2>
          <button class="kx-btn kx-btn-ghost" @click="attempt(() => answers())">Refresh</button>
        </div>
        <p v-if="!responses.length">Responses will appear here after the first submission.</p>
        <details v-for="r in responses" :key="r.id" class="box">
          <summary>
            #{{ r.seq }} · {{ new Date(r.created).toLocaleString() }} · revision {{ r.revision }}
          </summary>
          <section v-for="(rows, key) in r.answers" :key="key">
            <h3>{{ labels[r.revision]?.[key] ?? key }}</h3>
            <dl v-for="row in rows" :key="row.id">
              <template v-for="(v, k) in row.values" :key="k"
                ><dt>{{ labels[r.revision]?.[k] ?? k }}</dt>
                <dd>{{ r.files.find((file) => file.id === v)?.label ?? v }}</dd></template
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
        </details>
        <button
          class="kx-btn kx-btn-ghost"
          v-if="total > responses.length && responses.length"
          @click="attempt(() => answers(responses.at(-1)?.seq))"
        >
          Load more
        </button>
      </main>
    </template>
  </div>
</template>
