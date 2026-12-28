<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Icon } from '@iconify/vue'
import { api, loadByTagName, on } from '@wippy-fe/proxy'
import { useEvents, useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { deletePollMs, pageApi, pageComponentTag, pageEntryPrefix, refreshEvent, useComponentProps } from './constants'
import { pageLookup, surfacePath } from './page-route.mjs'
import boardHostCss from './board-host.css?inline'
import { mountShare } from './share'
import type { PageActions, PageState } from './types'

const props = useComponentProps()
const emit = useEvents<{ navigate: string }>()
const page = ref<{ id: string; subPath: string } | null>(null)
const pageId = computed(() => page.value?.id ?? null)
const loading = ref(true)
// The core element loads once. It is not needed to resolve the page.
const viewReady = ref(false)
const viewFailed = ref(false)
const view = ref<HTMLElement | null>(null)
const pageState = ref<PageState | null>(null)

// Navigation gives the registry entry id. The core component takes the page id without the namespace.
const viewPageId = computed(() => pageId.value?.startsWith(pageEntryPrefix) ? pageId.value.slice(pageEntryPrefix.length) : null)

const lookup = pageLookup(async () => {
  const { data } = await api.get('/api/v1/nav/list')
  if (!data.success) throw new Error('Navigation unavailable')
  return data.items
}, (match: typeof page.value, pending: boolean) => {
  page.value = match
  loading.value = pending
})
const load = () => lookup.load(surfacePath(props.value.path, props.value.basePath, props.value.route), props.value.basePath || '')

// A state that belongs to another page is ignored, so a late event cannot
// draw the title of the page that the viewer just left.
function onPageState(event: Event) {
  const detail = (event as CustomEvent<PageState>).detail
  if (detail && detail.pageId === viewPageId.value) pageState.value = detail
}
watch(pageId, () => { pageState.value = null; boardStatus.value = null; announcement.value = '' })

// The board says whether it is live and when its data came, at most once a second. An older core sends nothing.
// The visible line is hidden from assistive tools. A separate live region changes only when live or failed changes.
const boardStatus = ref<{ at: Date; live: boolean; failed: number } | null>(null)
const announcement = ref('')
const tiles = (n: number) => `${n} ${n === 1 ? 'tile' : 'tiles'} could not be refreshed`
function onDashboardStatus(event: Event) {
  const detail = (event as CustomEvent<{ updated_at?: unknown; live?: unknown; failed?: unknown }>).detail
  if (!detail || typeof detail !== 'object') return
  const at = new Date(String(detail.updated_at))
  if (Number.isNaN(at.getTime())) return
  const failed = Number(detail.failed)
  now.value = Date.now()
  boardStatus.value = { at, live: detail.live === true, failed: Number.isFinite(failed) && failed > 0 ? Math.floor(failed) : 0 }
}
const statusFailed = computed(() => boardStatus.value?.failed ?? 0)
const statusLive = computed(() => boardStatus.value?.live ?? false)
// A relative time has no zone, so it cannot disagree with the dates on the page. It counts on by itself, checked
// every 15 seconds and only while the tab is visible. The title keeps the exact local time with its zone.
const now = ref(Date.now())
function ago(ms: number) {
  const minutes = Math.floor(Math.max(0, ms) / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  return `${Math.floor(minutes / 60)} h ago`
}
const statusText = computed(() => {
  const s = boardStatus.value
  if (!s) return ''
  return `${s.live ? 'Live · updated' : 'Updated'} ${ago(now.value - s.at.getTime())}${s.failed > 0 ? ` · ${tiles(s.failed)}` : ''}`
})
const statusTitle = computed(() => boardStatus.value?.at.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZoneName: 'shortOffset' }) ?? '')
let clockTimer: ReturnType<typeof setInterval> | undefined
function tick() { now.value = Date.now() }
function startClock() {
  if (clockTimer === undefined && document.visibilityState !== 'hidden') clockTimer = setInterval(tick, 15000)
}
function stopClock() { if (clockTimer !== undefined) { clearInterval(clockTimer); clockTimer = undefined } }
function onVisibility() {
  if (document.visibilityState === 'hidden') stopClock()
  else { tick(); startClock() }
}
onMounted(() => { startClock(); document.addEventListener('visibilitychange', onVisibility) })
onUnmounted(() => { stopClock(); document.removeEventListener('visibilitychange', onVisibility) })
watch([statusLive, statusFailed, () => boardStatus.value !== null], ([live, failed, has]) => {
  announcement.value = has ? `${live ? 'Live' : 'Not live'}${failed > 0 ? `. ${tiles(failed)}` : ''}` : ''
})

const title = computed(() => pageState.value?.title || 'Dashboard')
const subtitle = computed(() => pageState.value?.subtitle || '')
const canRefresh = computed(() => pageState.value?.state === 'ready')
// On a phone a subtitle of more than 4 lines is cut to 4 and a More button shows the rest. The CSS clamps only a
// collapsed subtitle, so an element that is taller than its box has more than 4 lines.
const subtitleEl = ref<HTMLElement | null>(null)
const subtitleOverflows = ref(false)
const subtitleOpen = ref(false)
let subtitleObserver: ResizeObserver | null = null
function measureSubtitle() {
  const el = subtitleEl.value
  if (el && !subtitleOpen.value) subtitleOverflows.value = el.scrollHeight > el.clientHeight + 1
}
watch([subtitleEl, subtitle], async ([el]) => {
  subtitleOpen.value = false
  subtitleObserver?.disconnect()
  await nextTick()
  measureSubtitle()
  if (el && typeof ResizeObserver !== 'undefined') {
    subtitleObserver = new ResizeObserver(measureSubtitle)
    subtitleObserver.observe(el)
  }
})
onUnmounted(() => subtitleObserver?.disconnect())
function refresh() { view.value?.dispatchEvent(new Event(refreshEvent)) }

// What the caller may do with this page. The header offers Share and Delete only when the plugin says so.
// A failed load leaves the header with Refresh alone. The page stays usable.
const actions = ref<PageActions | null>(null)
const panel = ref<'delete' | 'claim' | null>(null)
const notice = ref('')
const busy = ref(false)
const sharing = ref(false)
const deleted = ref(false)
const shareHost = ref<HTMLElement | null>(null)
const cancelButton = ref<HTMLButtonElement | null>(null)
let actionsToken = 0
let shareToken = 0
let pollTimer: ReturnType<typeof setInterval> | undefined

type Answer = { status: number; data: any }
async function call(method: 'get' | 'post' | 'delete', url: string): Promise<Answer> {
  try {
    const result = await api[method](url)
    return { status: result.status ?? 200, data: result.data }
  } catch (error) {
    const response = (error as { response?: { status?: number; data?: unknown } })?.response
    return { status: response?.status ?? 0, data: response?.data }
  }
}

// A deletion ends only after two missing-page answers in a row. One answer can come from a transient lookup failure,
// because the plugin answers such a failure as for a missing page.
const MISSING_TO_END = 2
let missingInRow = 0
function stopPolling() {
  if (pollTimer !== undefined) { clearInterval(pollTimer); pollTimer = undefined }
}
function gone() {
  stopPolling()
  actions.value = null
  panel.value = null
  deleted.value = true
  load()
}
function syncPolling() {
  const running = !!actions.value?.deleting && !actions.value.delete_failed
  if (!running) { stopPolling(); return }
  if (pollTimer === undefined) pollTimer = setInterval(loadActions, deletePollMs)
}
async function loadActions() {
  const id = viewPageId.value
  const token = ++actionsToken
  if (!id) { actions.value = null; stopPolling(); return }
  const answer = await call('get', pageApi(id, '/actions'))
  if (token !== actionsToken) return
  if (answer.status === 200 && answer.data?.success) {
    missingInRow = 0
    actions.value = answer.data as PageActions
  } else {
    // Two missing-page answers in a row end a deletion that this page started. Any other failure of an accepted
    // deletion keeps the deleting state and the polling. A failure at any other time hides the actions quietly.
    const wasDeleting = !!actions.value?.deleting
    if (answer.status === 404 && wasDeleting) {
      missingInRow += 1
      if (missingInRow >= MISSING_TO_END) { gone(); return }
    } else if (answer.status === 404 || !wasDeleting) {
      actions.value = null
    }
  }
  syncPolling()
}
watch(viewPageId, () => {
  stopPolling()
  shareToken++
  sharing.value = false
  if (shareHost.value) shareHost.value.innerHTML = ''
  missingInRow = 0
  actions.value = null
  panel.value = null
  notice.value = ''
  deleted.value = false
  loadActions()
}, { immediate: true })

async function openPanel(kind: 'delete' | 'claim') {
  notice.value = ''
  panel.value = kind
  await nextTick()
  cancelButton.value?.focus()
}
function closePanel() { panel.value = null }

async function startShare() {
  const id = viewPageId.value
  if (!id || sharing.value || !shareHost.value) return
  const token = ++shareToken
  panel.value = null
  notice.value = ''
  sharing.value = true
  const answer = await call('post', pageApi(id, '/share'))
  if (token !== shareToken || id !== viewPageId.value) return
  if (answer.status === 200 && answer.data?.success && answer.data.component_id && shareHost.value) {
    let element: HTMLElement | null = null
    try {
      element = await mountShare(shareHost.value, answer.data.component_id, title.value, () => {
        if (token !== shareToken) return
        onShareClosed()
      })
    } catch { element = null }
    if (token !== shareToken || id !== viewPageId.value) {
      element?.remove()
      if (shareHost.value) shareHost.value.innerHTML = ''
      return
    }
    if (!element) {
      // The widget did not load, so no close event will come. Release the button.
      sharing.value = false
      notice.value = 'The Share dialog could not load. Try again.'
    }
    return
  }
  sharing.value = false
  if (answer.status === 404) {
    notice.value = 'This dashboard is no longer available to you.'
    loadActions()
  } else {
    notice.value = 'Sharing could not start. Try again.'
  }
}
function onShareClosed() {
  sharing.value = false
  if (shareHost.value) shareHost.value.innerHTML = ''
  loadActions()
}
function pressShare() {
  if (actions.value?.claim) openPanel('claim')
  else startShare()
}

async function confirmDelete() {
  const id = viewPageId.value
  if (!id || busy.value) return
  busy.value = true
  notice.value = ''
  const answer = await call('delete', pageApi(id))
  busy.value = false
  if (answer.status === 202 || answer.status === 200) {
    panel.value = null
    if (actions.value) actions.value = { ...actions.value, deleting: true, delete_failed: false }
    syncPolling()
  } else if (answer.status === 404) {
    gone()
  } else if (answer.status === 403) {
    panel.value = null
    notice.value = 'You may not delete this dashboard.'
    loadActions()
  } else {
    notice.value = 'The dashboard could not be deleted. Try again.'
  }
}

// The core leaves inspect mode by itself and sets its own sub-path to the route without the inspect
// segment. A relative navigate event moves the Kickside URL with it, so a reload does not reopen inspect mode.
function onInspectExit(event: Event) {
  const subPath = (event.currentTarget as HTMLElement).getAttribute('sub-path') ?? ''
  emit('navigate', subPath.replace(/^\/+/, ''))
}

let unsubscribe: (() => void) | undefined
onMounted(() => {
  unsubscribe = on('nav.changed', load)
  loadByTagName(pageComponentTag).then(() => { viewReady.value = true }, () => { viewFailed.value = true })
})
useHostVisibilityRefresh(load)
watch(() => [props.value.path, props.value.basePath, props.value.route], load)
onUnmounted(() => {
  unsubscribe?.()
  lookup.dispose()
  stopPolling()
  actionsToken++
  shareToken++
  sharing.value = false
  if (shareHost.value) shareHost.value.innerHTML = ''
})
</script>

<template>
  <div class="dashboard-surface">
    <p v-if="deleted" role="status">This dashboard was deleted.</p>
    <template v-else-if="pageId && viewPageId && viewReady">
      <header class="kx-head">
        <div class="kx-head-icon"><Icon icon="tabler:layout-dashboard" aria-hidden="true" /></div>
        <div class="kx-head-text">
          <h1 class="kx-title">{{ title }}</h1>
          <p v-if="subtitle" ref="subtitleEl" class="kx-head-sub" :class="{ collapsed: !subtitleOpen }">{{ subtitle }}</p>
          <button v-if="subtitle && (subtitleOverflows || subtitleOpen)" type="button" class="kx-sub-more kx-focus-halo" :aria-expanded="subtitleOpen" @click="subtitleOpen = !subtitleOpen">{{ subtitleOpen ? 'Less' : 'More' }}</button>
          <p class="kx-head-status" :class="{ warn: statusFailed > 0 }" aria-hidden="true"><template v-if="statusText"><span v-if="statusLive" class="kx-status-dot"></span><span :title="statusTitle">{{ statusText }}</span></template></p>
          <span class="kx-sr-only" role="status">{{ announcement }}</span>
        </div>
        <div class="kx-head-actions">
          <button type="button" class="kx-btn kx-btn-ghost kx-focus-halo" aria-label="Refresh" title="Refresh" :disabled="!canRefresh" @click="refresh">
            <Icon icon="tabler:refresh" aria-hidden="true" />
            <span class="kx-btn-label">Refresh</span>
          </button>
          <button v-if="actions?.can_share && !actions.deleting" type="button" class="kx-btn kx-btn-ghost kx-focus-halo" data-action="share" aria-label="Share" title="Share" :disabled="sharing" @click="pressShare">
            <Icon icon="tabler:share-3" aria-hidden="true" />
            <span class="kx-btn-label">Share</span>
          </button>
          <button v-if="actions?.can_delete && !actions.deleting" type="button" class="kx-btn kx-btn-ghost kx-btn-icon kx-focus-halo" data-action="delete" aria-label="Delete dashboard" title="Delete dashboard" @click="openPanel('delete')">
            <Icon icon="tabler:trash" aria-hidden="true" />
          </button>
          <span v-if="actions?.deleting && !actions.delete_failed" class="deleting" role="status">Deleting…</span>
          <template v-if="actions?.deleting && actions.delete_failed">
            <span class="deleting" role="status">Deletion failed.</span>
            <button v-if="actions.can_delete" type="button" class="kx-btn kx-btn-ghost kx-focus-halo" data-action="retry" :disabled="busy" @click="confirmDelete">Retry deletion</button>
          </template>
        </div>
      </header>
      <section v-if="panel" class="confirm" role="alertdialog" aria-labelledby="confirm-title" aria-describedby="confirm-text" @keydown.esc.stop="closePanel">
        <h2 id="confirm-title" class="confirm-title">{{ panel === 'delete' ? 'Delete this dashboard?' : 'Take this dashboard and share it?' }}</h2>
        <p id="confirm-text">
          <template v-if="panel === 'delete'">The dashboard is removed for you and for everyone it is shared with. You cannot undo this.</template>
          <template v-else>This dashboard was made before sharing existed. If you continue, you become its owner. From then on only the people you share it with can open it.</template>
        </p>
        <div class="confirm-actions">
          <button ref="cancelButton" type="button" class="kx-btn kx-btn-ghost kx-focus-halo" data-action="cancel" @click="closePanel">Cancel</button>
          <button v-if="panel === 'delete'" type="button" class="kx-btn kx-btn-danger kx-focus-halo" data-action="confirm-delete" :disabled="busy" @click="confirmDelete">Delete dashboard</button>
          <button v-else type="button" class="kx-btn kx-btn-primary kx-focus-halo" data-action="confirm-claim" :disabled="sharing" @click="startShare">Continue to Share</button>
        </div>
      </section>
      <p v-if="notice" class="notice" role="alert">{{ notice }}</p>
      <div ref="shareHost" class="share-host"></div>
      <dashboard-page-view ref="view" :key="pageId" :page-id="viewPageId" :sub-path="page?.subPath" :host-css="boardHostCss" host-header @page-state="onPageState" @dashboard-status="onDashboardStatus" @inspect-exit="onInspectExit" />
    </template>
    <p v-else-if="pageId && viewFailed" role="alert">The dashboard could not be loaded.</p>
    <wippy-loading v-else-if="pageId || loading" title="Loading dashboard" />
    <p v-else role="status">Page not found or not available.</p>
  </div>
</template>
