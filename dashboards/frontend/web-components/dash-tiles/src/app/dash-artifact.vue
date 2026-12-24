<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'
import { TileRoot } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import { localStateOf, propAttributes, resolveArtifactView } from '../lib/artifact'
import type { ArtifactTarget, MainInput } from '../lib/artifact'
import { MARKDOWN_ATTRIBUTES, MARKDOWN_TAG, MARKDOWN_TAGS } from '../lib/markdown'

// The artifact tile shows an artifact or an installed component through the Host (tile contract section 4.5).
// The target comes from the options, from a page parameter, or from the record of the optional input `main`.
// The shown code runs with the viewer's own rights. A missing artifact, or a component that cannot load,
// shows an error in the tile, never a blank space. A value that the tile finds unusable is the tile's own
// state: the helper reports it as `error` (with the code and the field), and the frame shows it.
const tile = useDashTile(undefined, ['main'])

const COMPONENT_LOAD_MS = 15_000

// `main` is optional, so the helper keeps its state out of the tile's status. The tile reads it itself.
const main = computed<MainInput>(() => {
  if (!('main' in tile.config.value.dataSources))
    return null
  const input = tile.inputs.value.main
  return input ? { status: input.status, data: input.data, error: input.error } : { status: 'loading', data: null, error: null }
})
const view = computed(() => resolveArtifactView(tile.options.value, tile.params.value, main.value))
const target = computed<ArtifactTarget | null>(() => (view.value.kind === 'show' ? view.value.target : null))

// Tell the helper the state of the tile whenever the view changes. The key keeps an equal view from setting it again.
watch(() => JSON.stringify(view.value), () => tile.setLocal(localStateOf(view.value)), { immediate: true })

const failure = ref<string | null>(null)
const host = ref<HTMLElement | null>(null)
const frame = ref<HTMLElement | null>(null)
let observer: MutationObserver | null = null
let serial = 0

const problem = computed(() => failure.value)

function watchArtifact(element: HTMLElement) {
  observer?.disconnect()
  // <w-artifact> says that it could not load the content with status="error" and an `error` event.
  const check = () => {
    if (element.getAttribute('status') === 'error')
      failure.value = 'The artifact could not be loaded. It may not exist, or you may not see it.'
  }
  observer = new MutationObserver(check)
  observer.observe(element, { attributes: true, attributeFilter: ['status'] })
  element.addEventListener('error', check)
  check()
}

/** Mount the installed component of a `tag` with its props. It loads and runs as any component does, with the viewer's rights. */
async function mountComponent() {
  const mine = ++serial
  failure.value = null
  // The error text may still hide the host element: let the page draw it again first.
  await nextTick()
  if (mine !== serial)
    return
  host.value?.replaceChildren()
  const current = target.value
  if (current?.kind !== 'component' || !host.value)
    return
  try {
    await Promise.race([
      loadByTagName(current.tag, { timeoutMs: COMPONENT_LOAD_MS }),
      new Promise<never>((_resolve, reject) => setTimeout(() => reject(new Error('The component did not load in time.')), COMPONENT_LOAD_MS)),
    ])
  }
  catch {
    if (mine === serial)
      failure.value = `The component ${current.tag} could not be loaded. It may not be installed.`
    return
  }
  if (mine !== serial || !host.value)
    return
  const element = document.createElement(current.tag)
  element.classList.add('dash-artifact__frame')
  for (const [name, value] of propAttributes(current.props))
    element.setAttribute(name, value)
  if (current.tag === MARKDOWN_TAG) {
    element.setAttribute('allowed-tags', MARKDOWN_TAGS)
    element.setAttribute('allowed-attributes', MARKDOWN_ATTRIBUTES)
  }
  host.value.replaceChildren(element)
}

async function setup() {
  failure.value = null
  observer?.disconnect()
  if (target.value?.kind === 'component') {
    void mountComponent()
    return
  }
  await nextTick()
  if (target.value?.kind === 'artifact' && frame.value)
    watchArtifact(frame.value)
}

onMounted(setup)
// A change of the target mounts anew: another artifact, other props, or a target that appears or goes away.
watch(() => JSON.stringify(target.value), () => {
  serial++
  // The artifact element is re-rendered by Vue for a new id; look at it after that.
  setTimeout(setup, 0)
})

onBeforeUnmount(() => {
  serial++
  observer?.disconnect()
})
</script>

<template>
  <TileRoot>
    <div
      class="dash-artifact"
      :data-artifact-kind="target?.kind ?? 'none'"
    >
      <div
        v-if="problem !== null"
        class="dash-artifact__error"
        role="alert"
        data-artifact-error
      >
        <span class="dash-artifact__error-title">This tile could not show its content</span>
        <span class="dash-artifact__error-detail">{{ problem }}</span>
      </div>
      <w-artifact
        v-else-if="target?.kind === 'artifact'"
        :id.attr="target.id"
        ref="frame"
        class="dash-artifact__frame"
        :type.attr="target.hostType"
      />
      <div
        v-else-if="target?.kind === 'component'"
        ref="host"
        class="dash-artifact__frame"
      />
    </div>
  </TileRoot>
</template>
