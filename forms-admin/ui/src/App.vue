<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import { useEvents } from '@wippy-fe/webcomponent-vue'
import Editor from './Editor.vue'
import Library from './Library.vue'
import type { Definition, FormData } from './model'

export interface Opened {
  definition: Definition
  record?: FormData
}
const opened = shallowRef<Opened>(),
  origin = ref(''),
  dirty = ref(false)
const emit = useEvents<{ 'dirty-change': { dirty: boolean } }>()
function report(value: boolean) {
  dirty.value = value
  emit('dirty-change', { dirty: value })
}
function guard(e: BeforeUnloadEvent) {
  if (dirty.value) e.preventDefault()
}
onMounted(() => window.addEventListener('beforeunload', guard))
onBeforeUnmount(() => window.removeEventListener('beforeunload', guard))
</script>
<template>
  <Editor v-if="opened" :opened="opened" :origin="origin" @dirty="report" @close="opened = undefined" />
  <Library v-else @open="opened = $event" @origin="origin = $event" />
</template>
