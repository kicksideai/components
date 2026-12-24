<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onUnmounted, watch } from 'vue'
import { useEvents, useProps } from '@wippy-fe/webcomponent-vue'
import { bind, parse, route } from './route'
import Catalogs from './Catalogs.vue'
import CatalogShell from './CatalogShell.vue'
import ProductEditor from './ProductEditor.vue'

const props = useProps<{ route?: string }>()
const emit = useEvents<{ navigate: { route: string } }>()

function normalize(path: string | undefined): string {
  return String(path ?? '').replace(/^\/+|\/+$/g, '')
}

watch(() => props.value?.route, (next) => {
  const path = normalize(next)
  route.view = parse(path)
}, { immediate: true })

const unbind = bind((path) => { emit('navigate', { route: path }) })
onUnmounted(unbind)

const view = computed(() => route.view)
</script>

<template>
  <div class="pim-page">
    <Catalogs v-if="view.name === 'catalogs'" />
    <CatalogShell v-else-if="view.name === 'catalog'" :key="view.id" :catalog-id="view.id" />
    <ProductEditor v-else :key="view.id + view.product" :catalog-id="view.id" :product-id="view.product" />
  </div>
</template>
