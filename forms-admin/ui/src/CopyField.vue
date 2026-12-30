<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import KxFormField from '@kickside/ui-kit/KxFormField.vue'
const props = defineProps<{ label: string; value: string }>()
const copied = ref(false)
watch(
  () => props.value,
  () => (copied.value = false),
)
async function copy() {
  await navigator.clipboard.writeText(props.value)
  copied.value = true
}
</script>
<template>
  <div class="copy">
    <KxFormField :label="label">
      <input class="kx-textinput" readonly :value="value" @focus="($event.target as HTMLInputElement).select()" />
    </KxFormField>
    <button type="button" class="kx-btn kx-btn-ghost" @click="copy">
      <Icon :icon="copied ? 'tabler:check' : 'tabler:copy'" aria-hidden="true" />{{ copied ? 'Copied' : 'Copy' }}
    </button>
    <slot />
  </div>
</template>
