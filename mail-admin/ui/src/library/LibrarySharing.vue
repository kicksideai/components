<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { loadByTagName } from '@wippy-fe/proxy'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import { useReturnFocus } from '../focus'

const props = defineProps<{ visible: boolean }>()
// `changed` follows every share, access change and removal Mail accepts.
const emit = defineEmits<{ close: []; changed: [] }>()
useReturnFocus(() => props.visible)

const SHARE_TAG = 'kickside-share'
const ready = ref(!!customElements.get(SHARE_TAG))
const loading = ref(false)
const loadError = ref('')

const shareConfig = JSON.stringify({
  resource_id: 'mail-library',
  title: 'Mail library',
  access_url: '/api/v1/mail/library-sharing',
  share_url: '/api/v1/mail/library-sharing',
})

async function ensureShare() {
  if (ready.value || loading.value) return
  loading.value = true
  loadError.value = ''
  try {
    await loadByTagName(SHARE_TAG, { timeoutMs: 8000 })
    ready.value = true
  } catch (failure) {
    loadError.value = failure instanceof Error ? failure.message : String(failure)
  } finally {
    loading.value = false
  }
}

watch(() => props.visible, open => {
  if (!open) {
    loadError.value = ''
    return
  }
  void ensureShare()
}, { immediate: true })

const dialogPt = {
  header: { class: 'mail-dialog-header' },
  content: { class: 'mail-dialog-content' },
  footer: { class: 'mail-dialog-footer' },
}
</script>

<template>
  <kickside-share
    v-if="visible && ready"
    :config="shareConfig"
    @close="emit('close')"
    @changed="emit('changed')"
  />
  <Dialog
    v-else-if="visible && loadError"
    :visible="true"
    modal
    :draggable="false"
    class="mail-dialog"
    :pt="dialogPt"
    aria-label="Share mail library"
    @update:visible="value => { if (!value) emit('close') }"
  >
    <template #header>
      <span class="kx-modal-head-icon"><Icon icon="tabler:user-share" aria-hidden="true" /></span>
      <span class="kx-modal-head-text">
        <span class="kx-modal-head-title">Share mail library</span>
        <span class="kx-modal-head-sub">Sharing is unavailable right now.</span>
      </span>
    </template>
    <div class="kx-err mail-error" role="alert">
      <span>Sharing could not be loaded. {{ loadError }}</span>
      <Button label="Retry" severity="secondary" outlined size="small" :loading="loading" @click="ensureShare()" />
    </div>
    <template #footer>
      <Button label="Close" @click="emit('close')" />
    </template>
  </Dialog>
</template>
