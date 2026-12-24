<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { useProps } from '@wippy-fe/webcomponent-vue'
import { useStockPage } from '../stockPage'

const props = useProps<{ catalogId?: string; productId?: string; productIds?: string[]; groupIds?: string[]; revision?: number }>()
const page = useStockPage(() => ({ catalog: props.value.catalogId ?? '', ids: props.value.productIds ?? [], revision: props.value.revision ?? 0 }))
const error = computed(() => page.value?.error.value)
const total = computed(() => {
  const stock = page.value?.data.value?.stock
  const ids = new Set(props.value.groupIds?.length ? props.value.groupIds : [props.value.productId])
  return stock ? stock.filter(row => ids.has(row.product_id)).reduce((sum, row) => sum + row.available, 0) : null
})
</script>

<template>
  <span v-if="error" class="cell muted" role="alert" :title="error">Stock unavailable</span>
  <span v-else-if="total === null" class="cell muted">…</span>
  <span v-else class="cell" :class="{ zero: total === 0 }">{{ total }}</span>
</template>
