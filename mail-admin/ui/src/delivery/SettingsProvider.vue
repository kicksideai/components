<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { loadByTagName } from '@wippy-fe/proxy'

export interface ProviderConfig { namespace: string; title: string; icon?: string; help?: string }
const { editor = 'kickside-settings-provider' } = defineProps<{ config: ProviderConfig; editor?: string }>()
const emit = defineEmits<{ saved: [] }>()
const ready = ref(!!customElements.get(editor))
const error = ref('')
onMounted(async () => {
  if (ready.value) return
  try {
    await loadByTagName(editor, { timeoutMs: 8000 })
    ready.value = true
  } catch (failure) {
    error.value = failure instanceof Error ? failure.message : String(failure)
  }
})
</script>

<template>
  <div v-if="ready" class="mail-provider-frame">
    <component :is="editor" class="mail-provider" :config.attr="JSON.stringify(config)" @saved="emit('saved')" />
  </div>
  <p v-else-if="error" class="kx-err inline" role="alert">The {{ config.title }} settings could not be loaded. {{ error }}</p>
  <p v-else class="kx-loading" role="status"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" />Loading {{ config.title }} settings…</p>
</template>
