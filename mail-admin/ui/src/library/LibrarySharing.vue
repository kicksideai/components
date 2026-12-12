<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref, shallowRef, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { host, loadByTagName } from '@wippy-fe/proxy'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import Select from 'primevue/select'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { principals, sharing } from '../api'
import { describe } from '../copy'
import { useReturnFocus } from '../focus'
import type { Principal } from '../types'
import {
  levelOptions, pickedSubject, revokeRequest, shareRequest, sharedWith, type ShareLevel, type SharedWith,
} from './sharing'

const props = defineProps<{ visible: boolean }>()
// `changed` follows every share, access change and removal Mail accepts.
const emit = defineEmits<{ close: []; changed: [] }>()
useReturnFocus(() => props.visible)

const PICKER = 'wc-principal-picker'
const pickerReady = ref(!!customElements.get(PICKER))
const pickerError = ref('')
async function loadPicker() {
  if (pickerReady.value) return
  pickerError.value = ''
  try {
    await loadByTagName(PICKER, { timeoutMs: 8000 })
    pickerReady.value = true
  } catch (failure) {
    pickerError.value = failure instanceof Error ? failure.message : String(failure)
  }
}

const rows = shallowRef<SharedWith[]>([])
const loading = ref(false), loaded = ref(false)
const error = ref(''), namesError = ref(''), actionError = ref('')
const begin = latestRequest()

async function load() {
  const current = begin()
  loading.value = true
  error.value = ''
  try {
    const { access } = await sharing.list()
    let names: Principal[] = []
    let missing = ''
    if (access.length) {
      try {
        names = await principals.resolve(access.map(grant => ({ type: grant.subject_type, id: grant.subject_id })))
      } catch (failure) {
        missing = describe(failure, 'The names of the people and roles could not be loaded.')
      }
    }
    if (!current()) return
    rows.value = sharedWith(access, names)
    namesError.value = missing
    loaded.value = true
  } catch (failure) {
    if (current()) error.value = describe(failure, 'Who has access to the mail library could not be loaded.')
  } finally {
    if (current()) loading.value = false
  }
}

const picked = ref<Principal>()
const level = ref<ShareLevel>('view')
const pickerKey = ref(0)
const busy = ref('')
const key = (row: { subject_type: string; subject_id: string }) => row.subject_type + ':' + row.subject_id

watch(() => props.visible, open => {
  if (!open) return
  picked.value = undefined
  level.value = 'view'
  actionError.value = namesError.value = ''
  pickerKey.value++
  void loadPicker()
  void load()
}, { immediate: true })

function pick(event: Event) {
  picked.value = pickedSubject((event as CustomEvent<unknown>).detail)
}

async function change(action: () => Promise<unknown>, what: string, row: string): Promise<boolean> {
  busy.value = row
  actionError.value = ''
  try {
    await action()
    emit('changed')
    await load()
    return true
  } catch (failure) {
    actionError.value = describe(failure, what)
    return false
  } finally {
    busy.value = ''
  }
}

async function add() {
  const subject = picked.value
  if (!subject || busy.value) return
  const shared = await change(() => sharing.share(shareRequest({ subject_id: subject.id, subject_type: subject.type }, level.value)),
    'The mail library could not be shared.', 'new')
  if (!shared) return
  picked.value = undefined
  level.value = 'view'
  pickerKey.value++
}

function setLevel(row: SharedWith, next: ShareLevel) {
  if (next === row.level || busy.value) return
  void change(() => sharing.share(shareRequest(row, next)), 'The access could not be changed.', key(row))
}

async function remove(row: SharedWith) {
  if (busy.value) return
  if (!await host.confirm({
    header: 'Remove access', message: `Remove ${row.label}’s access to the mail library?`,
    acceptLabel: 'Remove access', rejectLabel: 'Cancel', acceptClass: 'p-button-danger', defaultFocus: 'reject',
  })) return
  if (props.visible) await change(() => sharing.revoke(revokeRequest(row)), 'The access could not be removed.', key(row))
}

const dialogPt = { header: { class: 'mail-dialog-header' }, content: { class: 'mail-dialog-content' }, footer: { class: 'mail-dialog-footer' } }
</script>

<template>
  <Dialog :visible="visible" modal :draggable="false" :closable="!busy" :close-on-escape="!busy" class="mail-dialog mail-share-dialog"
    :pt="dialogPt" aria-label="Share mail library" @update:visible="value => { if (!value) emit('close') }">
    <template #header>
      <span class="kx-modal-head-icon"><Icon icon="tabler:user-share" aria-hidden="true" /></span>
      <span class="kx-modal-head-text">
        <span class="kx-modal-head-title">Share mail library</span>
        <span class="kx-modal-head-sub">Choose who can view and edit the mail templates.</span>
      </span>
    </template>
    <div class="mail-share">
      <div class="mail-share-add">
        <div class="mail-share-pick">
          <wc-principal-picker v-if="pickerReady" :key="pickerKey" kinds="user,group" placeholder="Choose a person or role…"
            @config-changed.stop="pick" />
          <p v-else-if="pickerError" class="kx-err inline" role="alert">The person and role picker could not be loaded. {{ pickerError }}</p>
          <p v-else class="kx-loading" role="status"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />Loading…</p>
        </div>
        <div class="mail-share-controls">
          <Select v-model="level" :options="levelOptions" option-label="label" option-value="value" append-to="self" aria-label="Access for the new share"
            class="mail-share-level" :disabled="!!busy" />
          <Button label="Share" :loading="busy === 'new'" :disabled="!picked || !!busy" @click="add">
            <template #icon><Icon icon="tabler:plus" aria-hidden="true" /></template>
          </Button>
        </div>
      </div>
      <p class="mail-field-hint">To edit, people also need the Edit mail library permission in Security.</p>
      <p v-if="actionError" class="kx-err inline" role="alert">{{ actionError }}</p>

      <section class="mail-group" aria-labelledby="mail-share-list-head">
        <h3 id="mail-share-list-head" class="mail-label">People and roles with access</h3>
        <div v-if="error" class="kx-err mail-error" role="alert">
          <span>{{ error }}</span>
          <Button label="Retry" severity="secondary" outlined size="small" @click="load()" />
        </div>
        <p v-else-if="loading && !loaded" class="kx-loading" role="status"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />Loading who has access…</p>
        <template v-else-if="loaded">
          <p v-if="namesError" class="kx-notice warn mail-block" role="alert">{{ namesError }}</p>
          <EmptyState v-if="!rows.length" icon="tabler:lock" title="Not shared with anyone yet"
            hint="Choose a person or role above to let them view or edit the mail templates." />
          <ul v-else class="mail-list" aria-label="People and roles with access">
            <li v-for="row in rows" :key="key(row)" class="mail-list-row">
              <div class="mail-share-person">
                <Icon :icon="row.subject_type === 'group' ? 'tabler:users-group' : 'tabler:user'" aria-hidden="true" />
                <span class="mail-list-main">
                  <span class="mail-share-name">{{ row.label }}</span>
                  <span class="mail-sub">{{ row.detail }}</span>
                </span>
              </div>
              <div class="mail-share-controls">
                <Select :model-value="row.level" :options="levelOptions" option-label="label" option-value="value" append-to="self"
                  :aria-label="'Access for ' + row.label" class="mail-share-level" :disabled="!!busy" :loading="busy === key(row)"
                  @update:model-value="(next: ShareLevel) => setLevel(row, next)" />
                <Button text severity="secondary" size="small" :aria-label="'Remove ' + row.label" title="Remove access" :disabled="!!busy"
                  @click="remove(row)">
                  <template #icon><Icon icon="tabler:x" aria-hidden="true" /></template>
                </Button>
              </div>
            </li>
          </ul>
        </template>
      </section>
    </div>
    <template #footer>
      <Button label="Done" :disabled="!!busy" @click="emit('close')" />
    </template>
  </Dialog>
</template>
