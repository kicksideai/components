<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'
const props = defineProps<{ id: string; title: string }>()
const emit = defineEmits<{ close: []; failed: [message: string] }>()
const mount = ref<HTMLElement>()
onMounted(async () => {
  try {
    await loadByTagName('kickside-share', { timeoutMs: 8000 })
  } catch {
    emit('failed', 'The sharing dialog could not be loaded.')
    return
  }
  const dialog = document.createElement('kickside-share'),
    id = encodeURIComponent(props.id)
  dialog.setAttribute(
    'config',
    JSON.stringify({
      resource_id: props.id,
      access_url: '/api/v1/component-access/grants/' + id,
      share_url: '/api/v1/component-access/share/' + id,
      title: props.title,
    }),
  )
  dialog.addEventListener('close', () => emit('close'))
  mount.value?.append(dialog)
})
</script>
<template><div ref="mount" /></template>
