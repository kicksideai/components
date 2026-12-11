<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { host } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { computed, provide, ref, shallowRef, watch } from 'vue'
import SettingsRail, { type SettingsRailGroup, type SettingsRailItem } from '@kickside/ui-kit/SettingsRail.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { access, delivery as deliveryApi } from '../api'
import { mailContextKey, type CreateIntent } from '../context'
import { describe, kindIcons, kindPlurals } from '../copy'
import { canShare } from '../library/sharing'
import { useLibrary } from '../library/useLibrary'
import LibraryPage from '../library/LibraryPage.vue'
import ResourcePage from '../library/ResourcePage.vue'
import AssetsPage from '../library/AssetsPage.vue'
import CreateResource from '../library/CreateResource.vue'
import UploadAsset from '../library/UploadAsset.vue'
import ActivityPage from '../activity/ActivityPage.vue'
import { parse, pathOf, sectionOf, sectionsFor, type LibrarySection, type ResourceSection, type Route } from '../route'
import type { Capabilities, DeliveryStatus } from '../types'

const props = defineProps<{ route?: string }>()
const emit = defineEmits<{ navigate: [route: string]; 'dirty-change': [dirty: boolean] }>()

// The route shown. A route prop that leaves a resource with unsaved changes waits for the person to discard them.
const shown = shallowRef<Route>(parse(props.route ?? ''))
const current = computed<Route>(() => shown.value)

const dirty = ref(false)
watch(dirty, value => emit('dirty-change', value), { flush: 'sync' })
let asking = false
async function mayLeave(): Promise<boolean> {
  if (!dirty.value) return true
  if (asking) return false
  asking = true
  try {
    return await host.confirm({
      header: 'Discard unsaved changes?', message: 'Your changes to this resource are not saved yet.',
      acceptLabel: 'Discard changes', rejectLabel: 'Keep editing', acceptClass: 'p-button-danger',
    })
  } finally {
    asking = false
  }
}

function sameResource(a: Route, b: Route): boolean {
  return a.name === 'resource' && b.name === 'resource' && a.kind === b.kind && a.resource === b.resource
}

async function go(route: Route) {
  const path = pathOf(route)
  if (!sameResource(current.value, route) && !await mayLeave()) return
  if (!sameResource(current.value, route)) dirty.value = false
  shown.value = route
  if (props.route !== undefined && path !== props.route) emit('navigate', path)
}

// The host moves between paths inside this tab without asking (Back, Forward, a link): the draft stays on screen
// until the person decides, and keeping it puts the address back.
watch(() => props.route, async (path, previous) => {
  if (path === undefined) return
  const target = parse(path)
  if (pathOf(target) === pathOf(shown.value)) return
  if (!sameResource(shown.value, target) && dirty.value) {
    if (!await mayLeave()) {
      if (previous !== undefined && props.route === path) emit('navigate', pathOf(shown.value))
      return
    }
    dirty.value = false
  }
  if (props.route === path) shown.value = target
})

const library = useLibrary()
const { lookupError } = library
const capabilities = ref<Capabilities>()
const delivery = ref<DeliveryStatus>()
const accessError = ref('')
const beginAccess = latestRequest()
async function loadAccess() {
  const current = beginAccess()
  accessError.value = ''
  try {
    const allowed = await access.capabilities()
    if (!current()) return
    capabilities.value = allowed
    if (!allowed.administer_delivery) {
      delivery.value = undefined
      return
    }
    const status = await deliveryApi.status()
    if (current()) delivery.value = status
  } catch (failure) {
    if (current()) accessError.value = describe(failure, 'Mail access and delivery settings could not be loaded.')
  }
}
useHostVisibilityRefresh(async () => {
  library.refresh()
  await loadAccess()
})

const creating = ref(false), uploading = ref(false)
const createIntent = ref<CreateIntent>({})
function create(intent: CreateIntent) {
  createIntent.value = intent
  creating.value = true
}
provide(mailContextKey, {
  library, capabilities, delivery, go: route => { void go(route) }, create,
  upload: () => { uploading.value = true },
  setDirty: value => { dirty.value = value },
  setTitle: value => { openTitle.value = value },
})

const sectionTitles: Record<ResourceSection, (kind: string) => string> = {
  content: kind => kind === 'message' ? 'Message' : kind === 'base' ? 'Layout' : 'Content',
  variables: kind => kind === 'message' ? 'Variables' : 'Inputs',
  'used-by': () => 'Used by',
  history: () => 'History',
}
const sectionIcons: Record<ResourceSection, (kind: string) => string> = {
  content: kind => kindIcons[kind as keyof typeof kindIcons],
  variables: () => 'tabler:variable',
  'used-by': () => 'tabler:link',
  history: () => 'tabler:history',
}

const editLibrary = computed(() => capabilities.value?.edit_library === true)
// Sharing holders reach the library page, and its Sharing action, even when they cannot open the library themselves.
const showLibrary = computed(() => editLibrary.value || canShare(capabilities.value))
const showActivity = computed(() => capabilities.value?.administer_delivery === true)
watch([current, editLibrary, showLibrary, showActivity], ([route, libraryEditable, libraryAllowed, activityAllowed]) => {
  if (libraryEditable || (activityAllowed && route.name === 'activity')) return
  if (libraryAllowed && (route.name !== 'library' || route.section !== 'all')) void go({ name: 'library', section: 'all' })
  else if (!libraryAllowed && activityAllowed) void go({ name: 'activity' })
})
const libraryGroups = computed<SettingsRailGroup[]>(() => [
  ...(editLibrary.value ? [{ heading: 'Library', items: [
    { value: 'messages', label: 'Messages', icon: kindIcons.message },
    { value: 'bases', label: 'Base templates', icon: kindIcons.base },
    { value: 'parts', label: 'Parts', icon: kindIcons.part },
    { value: 'assets', label: 'Images', icon: kindIcons.asset },
  ] }] : []),
  ...(showActivity.value ? [{ heading: 'Delivery', items: [{ value: 'activity', label: 'Activity', icon: 'tabler:activity' }] }] : []),
])
const allResources: SettingsRailItem = { value: 'all', label: 'All resources', icon: 'tabler:table' }

// The open resource's title, as its page read it; the rail shows a placeholder until then.
const openTitle = ref('')
watch(() => pathOf(current.value), () => { openTitle.value = '' })
const resourceRail = computed(() => {
  const route = current.value
  if (!editLibrary.value || route.name !== 'resource') return undefined
  return {
    leading: { value: 'all', label: 'All ' + kindPlurals[route.kind].toLowerCase(), icon: 'tabler:table' },
    groups: [{ heading: openTitle.value || ' ', items: sectionsFor(route.kind).map(section => ({
      value: section, label: sectionTitles[section](route.kind), icon: sectionIcons[section](route.kind),
    })) }],
  }
})
const railValue = computed(() => {
  const route = current.value
  if (route.name === 'resource') return route.section
  if (route.name === 'activity') return 'activity'
  return route.section
})

function selectRail(value: string) {
  const route = current.value
  if (route.name === 'resource') {
    if (value === 'all') void go({ name: 'library', section: sectionOf(route.kind) })
    else void go({ ...route, section: value as ResourceSection })
    return
  }
  if (value === 'activity') void go({ name: 'activity' })
  else void go({ name: 'library', section: value as LibrarySection })
}

const main = ref<HTMLElement>()
watch(() => pathOf(current.value), () => { main.value?.scrollTo({ top: 0 }) })
</script>

<template>
  <main class="kx-shell kx-settings-shell mail-admin">
    <SettingsRail label="Mail sections" title="Mail" :value="railValue"
      :groups="resourceRail ? resourceRail.groups : libraryGroups"
      :leading-item="resourceRail?.leading ?? (showLibrary ? allResources : undefined)" @update:value="selectRail">
    </SettingsRail>
    <div class="kx-main">
      <div ref="main" class="kx-main-scroll mail-main" :class="{ 'mail-main-wide': current.name === 'resource' && current.section === 'content' }">
        <p v-if="accessError" class="kx-notice warn mail-block" role="alert">{{ accessError }}</p>
        <p v-if="lookupError" class="kx-notice warn mail-block" role="alert">{{ lookupError }}</p>
        <template v-if="current.name === 'activity'">
          <ActivityPage v-if="showActivity" :message="current.message" :template="current.template" />
          <p v-else-if="capabilities" class="kx-notice warn mail-block" role="alert">Ask an administrator to grant you access to mail delivery.</p>
        </template>
        <LibraryPage v-else-if="showLibrary && !editLibrary" section="all" />
        <template v-else-if="showLibrary">
          <ResourcePage v-if="current.name === 'resource'" :key="current.kind + '/' + current.resource"
            :kind="current.kind" :name="current.resource" :section="current.section" />
          <AssetsPage v-else-if="current.section === 'assets'" :asset="current.asset" />
          <LibraryPage v-else :section="current.section" />
        </template>
      </div>
    </div>
    <template v-if="editLibrary">
      <CreateResource :visible="creating" :intent="createIntent" @close="creating = false" />
      <UploadAsset :visible="uploading" @close="uploading = false" />
    </template>
  </main>
</template>
