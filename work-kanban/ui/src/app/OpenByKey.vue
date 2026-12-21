<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import InputText from 'primevue/inputtext'
import { ref, useId, watch } from 'vue'
import { isAccessLoss } from '../work/client'
import { workFailure } from '../work/errors'
import { issueKey } from './issueKey'

const props = defineProps<{ prefix?: string; resolve: (key: string) => Promise<string> }>()
const emit = defineEmits<{ open: [issue: string] }>()
const id = useId()
const text = ref('')
const problem = ref('')
const looking = ref(false)
watch(text, () => { problem.value = '' })

async function open() {
  if (looking.value || !text.value.trim()) return
  const key = issueKey(text.value, props.prefix)
  if (!key) {
    problem.value = 'Type a key such as ' + (props.prefix ?? 'ABC') + '-12.'
    return
  }
  looking.value = true
  try {
    emit('open', await props.resolve(key))
    text.value = ''
  } catch (error) {
    problem.value = isAccessLoss(error) ? 'There is no ' + key + ' on this board.' : workFailure(error).message
  } finally {
    looking.value = false
  }
}
</script>

<template>
  <form class="kanban-open-key" role="search" aria-label="Open an issue by its key" @submit.prevent="open">
    <Icon icon="tabler:hash" aria-hidden="true" />
    <InputText v-model="text" :placeholder="(prefix ?? 'ABC') + '-12'" aria-label="Issue key" title="Open an issue by its key"
      autocomplete="off" spellcheck="false" :invalid="!!problem" :readonly="looking" :aria-describedby="problem ? id : undefined"
      @keydown.esc="text = ''" />
    <small v-if="problem" :id="id" role="alert">{{ problem }}</small>
  </form>
</template>
