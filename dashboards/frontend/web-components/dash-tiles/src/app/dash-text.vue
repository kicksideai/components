<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'
import { TileRoot, mappedField } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import { MISSING_LABEL } from '../lib/format'
import { MARKDOWN_ATTRIBUTES, MARKDOWN_TAG, MARKDOWN_TAGS } from '../lib/markdown'
import { isStatement, readText, repeatsLabel } from '../lib/text'

// The helper reads the data, follows slow results and reports render-state. This tile only renders.
// A record whose text is not a string becomes an error before `ready` is reported. An empty text says
// "No value": it is never shown as an empty text.
const tile = useDashTile({
  main: (data, config) => readText(data, mappedField(config.fields, 'text')).error,
})

const reading = computed(() => {
  const data = tile.data('main')
  return data === null ? null : readText(data, tile.fieldName('text'))
})
const text = computed<string | null>(() => reading.value?.text ?? null)
const missing = computed(() => reading.value?.missing === true)

// The label stands above the text, as the label of a KPI does. A text that starts with a heading of the same words
// shows that heading and no second one.
const named = computed(() => {
  const value = tile.options.value.label
  return reading.value !== null && typeof value === 'string' ? value.trim() : ''
})
const label = computed(() => (text.value !== null && repeatsLabel(text.value, named.value) ? '' : named.value))
// One short paragraph under a label is the statement of the page: it is drawn larger. A short text without a
// label is a caption or a title, and keeps the size of body text.
const statement = computed(() => named.value !== '' && text.value !== null && isStatement(text.value))

// <wippy-markdown> comes from the hub module wippy-swiss/markdown. If it cannot load,
// the text still shows, as plain text.
const markdown = ref<'loading' | 'ready' | 'failed'>('loading')
onMounted(async () => {
  try {
    await loadByTagName(MARKDOWN_TAG)
    markdown.value = 'ready'
  }
  catch {
    markdown.value = 'failed'
  }
})
</script>

<template>
  <TileRoot>
    <div
      class="dash-text"
      :class="{ 'dash-text--labelled': label !== '', 'dash-text--statement': statement }"
    >
      <p
        v-if="label"
        class="dash-text__label"
        part="label"
      >
        {{ label }}
      </p>
      <p
        v-if="missing"
        class="dash-text__none"
        part="body"
        data-missing
      >
        {{ MISSING_LABEL }}
      </p>
      <template v-else-if="text !== null">
        <wippy-markdown
          v-if="markdown === 'ready'"
          class="dash-text__markdown"
          part="body"
          :allowed-tags.attr="MARKDOWN_TAGS"
          :allowed-attributes.attr="MARKDOWN_ATTRIBUTES"
          :content="text"
        />
        <p
          v-else-if="markdown === 'failed'"
          class="dash-text__plain"
          part="body"
        >
          {{ text }}
        </p>
      </template>
    </div>
  </TileRoot>
</template>
