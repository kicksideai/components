<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import KxFormField from '@kickside/ui-kit/KxFormField.vue'
import KxPanel from '@kickside/ui-kit/KxPanel.vue'
import KxToggle from '@kickside/ui-kit/KxToggle.vue'
import CopyField from './CopyField.vue'
import Delivery from './Delivery.vue'
import Pager from './Pager.vue'
import { command, day, moment, type Definition, type FormData } from './model'

interface Pages {
  revisions: number
  invitations: number
}
const props = defineProps<{
  record?: FormData
  origin: string
  dirty: boolean
  busy: boolean
  pages: Pages
  run: (work: () => Promise<void>) => Promise<void>
}>()
const emit = defineEmits<{ publish: []; withdraw: []; reuse: [revision: number]; page: [pages: Pages] }>()
const doc = defineModel<Definition>({ required: true })
const audiences = [
  { key: 'internal', label: 'Workspace members', icon: 'tabler:lock' },
  { key: 'invite', label: 'Invitation only', icon: 'tabler:link' },
  { key: 'open', label: 'Anyone with the link', icon: 'tabler:world' },
]
const audience = computed(() => doc.value.audience ?? 'internal'),
  external = computed(() => props.origin !== 'disabled')
const link = computed(() => props.origin + '/f/' + props.record?.id)
const script = computed(
  () =>
    `<script defer src="${props.origin}/assets/embed.js"></scr` +
    `ipt>\n<kickside-public-form form-id="${props.record?.id}"></kickside-public-form>`,
)
const iframe = computed(() => `<iframe src="${link.value}" title="Form" width="100%" height="720"></iframe>`)

const invitation = ref('')
watch(
  () => props.record?.live,
  () => (invitation.value = ''),
)
const first = () => emit('page', { ...props.pages, invitations: 0 })
async function invite() {
  await props.run(async () => {
    invitation.value = ''
    invitation.value = (await command<{ url: string }>('invite', { id: props.record?.id })).url
  })
  if (invitation.value) first()
}
async function revoke(id: string) {
  let revoked = false
  await props.run(async () => {
    await command('revoke', { id: props.record?.id, invitation: id })
    revoked = true
    if (invitation.value.includes(id)) invitation.value = ''
  })
  if (revoked) emit('page', props.pages)
}
</script>
<template>
  <main class="settings">
    <KxPanel title="Who can respond?">
      <p v-if="!external">Install and configure Forms Public to accept external responses.</p>
      <div role="radiogroup" aria-label="Who can respond?">
        <button
          v-for="a in audiences"
          :key="a.key"
          class="access"
          role="radio"
          :aria-checked="audience === a.key"
          :disabled="a.key !== 'internal' && !external"
          :class="{ chosen: audience === a.key }"
          @click="doc.audience = a.key"
        >
          <Icon :icon="a.icon" aria-hidden="true" /><span>{{ a.label }}</span
          ><Icon v-if="audience === a.key" icon="tabler:check" aria-hidden="true" />
        </button>
      </div>
      <template v-if="audience === 'open'">
        <KxFormField label="Public page">
          <select
            class="kx-nativeselect"
            :value="doc.template ?? 'shell'"
            @change="doc.template = ($event.target as HTMLSelectElement).value"
          >
            <option value="shell">Centered</option>
            <option value="split">Split cover</option>
          </select>
        </KxFormField>
        <KxFormField label="Website that may embed this form">
          <input v-model.trim="doc.frame" class="kx-textinput" placeholder="https://pages.example.com" />
        </KxFormField>
        <KxToggle
          :model-value="!!doc.resume"
          label="Let people keep unfinished answers on their device"
          @update:model-value="(on) => (doc.resume = on)"
        />
        <KxToggle
          :model-value="!!doc.insights"
          label="Count anonymous starts and step visits"
          @update:model-value="(on) => (doc.insights = on)"
        />
      </template>
      <KxFormField label="Placement" help="Optional. Each response carries it, so one workflow can tell places apart.">
        <input v-model.trim="doc.placement" class="kx-textinput" placeholder="contact-page" />
      </KxFormField>
      <p v-if="record?.live">Publishing replaces the live revision.</p>
      <button class="kx-btn kx-btn-primary" :disabled="busy" @click="$emit('publish')">Publish revision</button>
    </KxPanel>
    <KxPanel v-if="record?.live" :title="'Live · revision ' + record.live">
      <template #actions>
        <button class="kx-btn kx-btn-ghost sm" :disabled="busy || dirty" @click="$emit('withdraw')">
          Withdraw publication
        </button>
      </template>
      <p v-if="dirty || record.live !== record.version">Your draft differs from the published revision.</p>
      <p v-if="record.audience === 'internal'">Workspace members answer this form from a request in their Inbox.</p>
      <template v-if="record.audience === 'open'">
        <CopyField label="Public link" :value="link">
          <a class="kx-btn kx-btn-ghost" :href="link" target="_blank" rel="noopener noreferrer">
            <Icon icon="tabler:external-link" aria-hidden="true" />Open
          </a>
        </CopyField>
        <details v-if="record.frame">
          <summary>Embed on a website</summary>
          <CopyField label="As a page element" :value="script" />
          <CopyField label="As a frame" :value="iframe" />
        </details>
      </template>
      <template v-if="record.audience === 'invite'">
        <p>Each invitation allows one response. It works until it is used or revoked, or until you withdraw the form.</p>
        <button class="kx-btn kx-btn-ghost" :disabled="busy" @click="invite">Create invitation</button>
        <CopyField v-if="invitation" label="Private link" :value="invitation" />
      </template>
      <div v-for="item in record.invitations" :key="item.id" class="line spread entry">
        <span>Invitation from {{ moment(item.created * 1000) }}</span>
        <button class="kx-btn kx-btn-ghost sm" :disabled="busy" @click="revoke(item.id)">Revoke</button>
      </div>
      <Pager
        label="Invitations"
        :page="pages.invitations"
        :busy="busy"
        :more="record.more"
        @change="(n) => $emit('page', { ...pages, invitations: n })"
      />
    </KxPanel>
    <Delivery v-if="record?.live" :key="record.id + record.live" :record="record" :title="doc.title" />
    <KxPanel v-if="record?.revisions.length" title="Version history">
      <div v-for="r in record.revisions" :key="r.revision" class="line spread entry">
        <span>Revision {{ r.revision }} · {{ day(r.created * 1000) }}</span>
        <button class="kx-btn kx-btn-ghost sm" :disabled="busy" @click="$emit('reuse', r.revision)">Use as draft</button>
      </div>
      <Pager
        label="Version history"
        :page="pages.revisions"
        :busy="busy"
        :more="record.older"
        @change="(n) => $emit('page', { ...pages, revisions: n })"
      />
    </KxPanel>
  </main>
</template>
