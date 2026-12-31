<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import KxFormField from '@kickside/ui-kit/KxFormField.vue'
import KxSegmented from '@kickside/ui-kit/KxSegmented.vue'
import KxToggle from '@kickside/ui-kit/KxToggle.vue'
import Logic from './Logic.vue'
import { copyOf, field, tools, uid, WIDTHS, type Field, type Kind, type Section } from './model'
import type { Definition } from './model'

const emit = defineEmits<{ refused: [message: string] }>()
const doc = defineModel<Definition>({ required: true })
const si = ref(0),
  fi = ref(-1),
  width = ref('desktop'),
  inserting = ref(false)
const section = computed(() => doc.value.sections[si.value]!),
  selected = computed(() => section.value.fields[fi.value])
function select(s: number, f = -1) {
  si.value = s
  fi.value = f
}

const past = ref<string[]>([]),
  future = ref<string[]>([])
let previous = JSON.stringify(doc.value)
// One action is one step, however many values it changes.
watch(
  () => JSON.stringify(doc.value),
  (value) => {
    if (previous === value) return
    past.value = [...past.value.slice(-49), previous]
    future.value = []
    previous = value
    if (!section.value) select(0)
  },
)
function step(from: string[], to: string[]) {
  const saved = from.pop()
  if (!saved) return
  to.push(previous)
  previous = saved
  select(0)
  doc.value = JSON.parse(saved)
}

const steers = (types: Kind[]) => (f: Field) => types.includes(f.type)
const fieldSources = computed(() =>
  section.value.fields.slice(0, fi.value).filter(steers(['choice', 'rating', 'toggle', 'lookup'])),
)
const sectionSources = computed(() =>
  doc.value.layout === 'steps'
    ? doc.value.sections
        .slice(0, si.value)
        .filter((s) => !s.repeated)
        .flatMap((s) => s.fields.filter(steers(['choice', 'rating', 'toggle'])))
    : [],
)
const branching = computed(() => doc.value.sections.some((s) => s.when))
const steered = (id: string) =>
  doc.value.sections.some((s) => s.when?.field === id || s.fields.some((f) => f.when?.field === id))

function add(type: Kind, at = si.value) {
  inserting.value = false
  const fields = doc.value.sections[at]!.fields
  fields.push(field(type))
  select(at, fields.length - 1)
}
function addSection() {
  doc.value.sections.push({ id: uid(), title: 'New section', fields: [field('text')] })
  select(doc.value.sections.length - 1)
}
function moved<T>(rows: T[], from: number, to: number) {
  const sorted = rows.slice()
  sorted.splice(to, 0, ...sorted.splice(from, 1))
  return sorted
}
// A question that others depend on stays before them.
function moveField(from: number, to: number) {
  if (from < 0 || !section.value.fields[to]) return
  const fields = moved(section.value.fields, from, to)
  if (fields.some((f, i) => f.when && !fields.slice(0, i).some((x) => x.id === f.when!.field)))
    return emit('refused', 'Move the controlling question first.')
  section.value.fields = fields
  fi.value = to
}
function moveSection(to: number) {
  if (!doc.value.sections[to]) return
  const sections = moved(doc.value.sections, si.value, to)
  if (
    sections.some((s, i) => s.when && !sections.slice(0, i).some((x) => x.fields.some((f) => f.id === s.when!.field)))
  )
    return emit('refused', 'Move the controlling section first.')
  doc.value.sections = sections
  select(to)
}
let dragged = -1
function drop(s: number, f: number) {
  if (s === si.value) moveField(dragged, f)
  dragged = -1
}
function removeField() {
  if (steered(selected.value!.id)) return emit('refused', 'Remove the rule that depends on this question first.')
  section.value.fields.splice(fi.value, 1)
  fi.value = -1
}
function removeSection() {
  const outside = doc.value.sections.filter((s) => s !== section.value)
  if (outside.some((s) => section.value.fields.some((f) => f.id === s.when?.field)))
    return emit('refused', 'Remove the step rule that depends on this section first.')
  doc.value.sections = outside
  select(0)
}
function duplicate() {
  const twin = { ...copyOf(selected.value!), id: uid(), label: selected.value!.label + ' copy' }
  section.value.fields.splice(++fi.value, 0, twin)
}
function setMaximum(f: Field, e: Event) {
  const n = (e.target as HTMLInputElement).valueAsNumber
  if (Number.isNaN(n)) delete f.max
  else f.max = Math.max(1, Math.trunc(n))
}
function setChoices(f: Field, e: Event) {
  const old = f.options ?? [],
    points = f.points
  f.options = [
    ...new Set(
      (e.target as HTMLTextAreaElement).value
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    ),
  ]
  if (points) f.points = f.options.map((v) => points[old.indexOf(v)] ?? 0)
}
function setScoring(f: Field, on: boolean) {
  if (on) f.points = f.options?.map((_, i) => i + 1)
  else delete f.points
}
function scale(f: Field) {
  f.options = Array.from({ length: 11 }, (_, i) => String(i))
  f.points = f.options.map(Number)
  f.wide = true
}
function setDisplay(f: Field, e: Event) {
  if ((e.target as HTMLSelectElement).value) f.control = 'cards'
  else delete f.control
}
function setRepeated(s: Section, on: boolean) {
  if (on) s.repeated = true
  else delete s.repeated
}
function addEnding() {
  const rows = (doc.value.outcomes ??= [])
  rows.push({ minimum: (rows.at(-1)?.minimum ?? 0) + 1, message: '' })
}
function removeEnding(i: number) {
  doc.value.outcomes!.splice(i, 1)
  if (!doc.value.outcomes!.length) delete doc.value.outcomes
}
</script>
<template>
  <div class="builder">
    <aside class="outline">
      <div class="line spread">
        <h2>Sections</h2>
        <button class="kx-iconbtn" aria-label="Add section" title="Add section" @click="addSection">
          <Icon icon="tabler:plus" aria-hidden="true" />
        </button>
      </div>
      <div class="sections">
        <button v-for="(s, i) in doc.sections" :key="s.id" :class="{ chosen: si === i }" @click="select(i)">
          <span>{{ i + 1 }}. {{ s.title }}</span><small>{{ s.fields.length }}</small>
        </button>
      </div>
      <h2 class="wide-only">Insert a field</h2>
      <button class="kx-btn kx-btn-ghost narrow-only" :aria-expanded="inserting" @click="inserting = !inserting">
        <Icon icon="tabler:plus" aria-hidden="true" />{{ inserting ? 'Hide field types' : 'Insert a field' }}
      </button>
      <div class="toolbox" :class="{ expanded: inserting }">
        <button v-for="(tool, key) in tools" :key="key" @click="add(key)">
          <Icon :icon="tool[1]" aria-hidden="true" />{{ tool[0] }}
        </button>
      </div>
    </aside>
    <section class="canvas">
      <div class="line spread tools">
        <div class="line">
          <button class="kx-iconbtn lg" :disabled="!past.length" aria-label="Undo" title="Undo" @click="step(past, future)">
            <Icon icon="tabler:arrow-back-up" aria-hidden="true" />
          </button>
          <button class="kx-iconbtn lg" :disabled="!future.length" aria-label="Redo" title="Redo" @click="step(future, past)">
            <Icon icon="tabler:arrow-forward-up" aria-hidden="true" />
          </button>
        </div>
        <KxSegmented v-model="width" label="Canvas width" :options="WIDTHS" />
      </div>
      <div class="sheet" :class="{ compact: width === 'phone' }">
        <div class="mast">
          <input v-model="doc.title" aria-label="Form title" placeholder="Form title" />
          <textarea v-model="doc.description" aria-label="Description" rows="2" placeholder="Add a description…" />
        </div>
        <article v-for="(s, i) in doc.sections" :key="s.id" :class="{ current: si === i }">
          <button class="sectionTitle" @click="select(i)">
            {{ s.title || 'Section' }}<small v-if="s.when">Conditional</small><small v-if="s.repeated">Repeating</small>
          </button>
          <div class="cells" :class="{ grid: doc.layout === 'grid' }">
            <button
              v-for="(f, j) in s.fields"
              :key="f.id"
              class="cell"
              :class="{ full: f.wide || f.type === 'textarea', picked: si === i && fi === j }"
              draggable="true"
              @dragstart="(select(i, j), (dragged = j))"
              @dragover.prevent
              @drop.prevent="drop(i, j)"
              @dragend="dragged = -1"
              @click="select(i, j)"
            >
              <strong>{{ f.label || 'Question' }}{{ f.required ? ' *' : '' }}</strong>
              <span v-if="f.control" class="cards"><span v-for="v in f.options" :key="v">{{ v }}</span></span>
              <span v-else class="mock" :class="{ tall: f.type === 'textarea' }">
                <Icon :icon="tools[f.type][1]" aria-hidden="true" />{{ tools[f.type][0] }}
              </span>
              <small v-if="f.help || f.when">{{ [f.help, f.when && 'Conditional'].filter(Boolean).join(' · ') }}</small>
            </button>
          </div>
          <button class="kx-btn kx-btn-ghost sm add" @click="add('text', i)">
            <Icon icon="tabler:plus" aria-hidden="true" />Add question
          </button>
        </article>
      </div>
    </section>
    <aside class="inspector">
      <template v-if="selected">
        <div class="line spread">
          <h2>{{ tools[selected.type][0] }}</h2>
          <button class="kx-iconbtn" aria-label="Done editing field" title="Done" @click="fi = -1">
            <Icon icon="tabler:check" aria-hidden="true" />
          </button>
        </div>
        <KxFormField label="Label"><input v-model="selected.label" class="kx-textinput" /></KxFormField>
        <KxFormField label="Help text"><textarea v-model="selected.help" class="kx-textinput" rows="2" /></KxFormField>
        <KxFormField v-if="selected.options" label="Choices, one per line">
          <textarea class="kx-textinput" rows="4" :value="selected.options.join('\n')" @change="setChoices(selected, $event)" />
        </KxFormField>
        <button v-if="selected.type === 'rating'" class="kx-btn kx-btn-ghost" @click="scale(selected)">Use 0–10 scale</button>
        <KxFormField v-if="selected.type === 'choice'" label="Display">
          <select class="kx-nativeselect" :value="selected.control ?? ''" @change="setDisplay(selected, $event)">
            <option value="">Menu</option>
            <option value="cards">Choice cards</option>
          </select>
        </KxFormField>
        <template v-if="['choice', 'rating'].includes(selected.type)">
          <KxToggle :model-value="!!selected.points" label="Assign points" @update:model-value="setScoring(selected, $event)" />
          <template v-if="selected.points">
            <KxFormField v-for="(option, i) in selected.options" :key="i" :label="'Points for ' + option">
              <input v-model.number="selected.points[i]" class="kx-textinput" type="number" />
            </KxFormField>
          </template>
        </template>
        <KxToggle :model-value="!!selected.required" label="Required" @update:model-value="(on) => (selected!.required = on)" />
        <KxToggle :model-value="!!selected.wide" label="Full width" @update:model-value="(on) => (selected!.wide = on)" />
        <Logic label="Show when" :subject="selected" :sources="fieldSources" />
        <KxFormField v-if="['text', 'textarea', 'email'].includes(selected.type)" label="Maximum length" help="Characters. Leave empty for any length.">
          <input class="kx-textinput" type="number" min="1" :value="selected.max" @change="setMaximum(selected, $event)" />
        </KxFormField>
        <div class="line">
          <button class="kx-iconbtn lg" aria-label="Duplicate field" title="Duplicate" @click="duplicate">
            <Icon icon="tabler:copy" aria-hidden="true" />
          </button>
          <button class="kx-iconbtn lg" aria-label="Move field up" title="Move up" :disabled="fi === 0" @click="moveField(fi, fi - 1)">
            <Icon icon="tabler:chevron-up" aria-hidden="true" />
          </button>
          <button class="kx-iconbtn lg" aria-label="Move field down" title="Move down" :disabled="fi === section.fields.length - 1" @click="moveField(fi, fi + 1)">
            <Icon icon="tabler:chevron-down" aria-hidden="true" />
          </button>
          <button class="kx-btn kx-btn-quiet" :disabled="section.fields.length === 1" @click="removeField">
            <Icon icon="tabler:trash" aria-hidden="true" />Remove
          </button>
        </div>
      </template>
      <template v-else>
        <h2>Section {{ si + 1 }}</h2>
        <KxFormField label="Title"><input v-model="section.title" class="kx-textinput" /></KxFormField>
        <Logic label="Show step when" :subject="section" :sources="sectionSources" />
        <KxToggle
          :model-value="!!section.repeated"
          label="Allow repeated rows"
          :disabled="section.fields.some((f) => doc.sections.some((s) => s.when?.field === f.id))"
          @update:model-value="setRepeated(section, $event)"
        />
        <div class="line">
          <button class="kx-iconbtn lg" aria-label="Move section up" title="Move up" :disabled="si === 0" @click="moveSection(si - 1)">
            <Icon icon="tabler:chevron-up" aria-hidden="true" />
          </button>
          <button class="kx-iconbtn lg" aria-label="Move section down" title="Move down" :disabled="si === doc.sections.length - 1" @click="moveSection(si + 1)">
            <Icon icon="tabler:chevron-down" aria-hidden="true" />
          </button>
          <button class="kx-btn kx-btn-quiet" :disabled="doc.sections.length === 1" @click="removeSection">
            <Icon icon="tabler:trash" aria-hidden="true" />Remove
          </button>
        </div>
        <h2>Form</h2>
        <KxFormField label="Layout">
          <select v-model="doc.layout" class="kx-nativeselect">
            <option :disabled="branching" value="grid">Two columns</option>
            <option :disabled="branching" value="stack">Stacked</option>
            <option value="steps">Guided steps</option>
          </select>
        </KxFormField>
        <KxFormField label="Public page theme">
          <select v-model="doc.theme" class="kx-nativeselect">
            <option value="forest">Forest</option>
            <option value="paper">Parchment</option>
            <option value="indigo">Indigo</option>
          </select>
        </KxFormField>
        <KxFormField label="Submit button"><input v-model="doc.submit" class="kx-textinput" placeholder="Submit" /></KxFormField>
        <KxFormField label="Confirmation">
          <textarea v-model="doc.thanks" class="kx-textinput" rows="2" placeholder="Thank you…" />
        </KxFormField>
        <details>
          <summary>Score endings ({{ doc.outcomes?.length ?? 0 }})</summary>
          <small>Assign points to choices or ratings. The highest score reached sets the confirmation.</small>
          <div v-for="(ending, i) in doc.outcomes" :key="i" class="ending">
            <KxFormField label="From score"><input v-model.number="ending.minimum" class="kx-textinput" type="number" /></KxFormField>
            <KxFormField label="Confirmation"><textarea v-model="ending.message" class="kx-textinput" rows="2" /></KxFormField>
            <button class="kx-btn kx-btn-quiet" @click="removeEnding(i)">Remove ending</button>
          </div>
          <button class="kx-btn kx-btn-ghost" @click="addEnding">Add ending</button>
        </details>
      </template>
    </aside>
  </div>
</template>
