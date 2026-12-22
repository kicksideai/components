<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useNoun } from '../presentation/noun'
import { Icon } from '@iconify/vue'
import { host } from '@wippy-fe/proxy'
import Disclosure from '@kickside/ui-kit/Disclosure.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import Button from 'primevue/button'
import Popover from 'primevue/popover'
import { computed, nextTick, onScopeDispose, ref, shallowReactive, shallowRef, useId, watch } from 'vue'
import KanbanSkeleton from '../app/KanbanSkeleton.vue'
import type { MovePlan } from '../board/move'
import { principalRef, statusSeverity } from '../presentation/context'
import IssueStatus from '../presentation/IssueStatus.vue'
import IssueType from '../presentation/IssueType.vue'
import { titleOf, type ItemSummary } from '../presentation/query'
import { issuePath, kanbanRoot } from '../route'
import { isAccessLoss } from '../work/client'
import type { BoardOption, BoardSchema } from '../work/types'
import FieldControl from './FieldControl.vue'
import IssueField from './IssueField.vue'
import IssueStreams from './IssueStreams.vue'
import { useCursorPage, workRows } from './cursor'
import { linkRows, openBlockers, withPeers, type LinkRow } from './links'
import { compiledSchema, fieldChanges, isCommon, issueProblem, KeyedWrite, provided, stateLabel, statusChoices, title, transitionInputs, visibleFields } from './model'
import { removalMessage } from './removal'
import { principal, usePrincipalNames } from './principals'
import type { Detail, Field, FieldValue, Issue, Link, Operation, Transition, Values } from './types'
import { applyIssue, readIssue, type IssueWork } from './work'
import { usePanelSize } from './usePanelSize'

const noun = useNoun()

const props = defineProps<{
  board: BoardOption; schema: BoardSchema; work: IssueWork; issue?: string; sequence?: number;
  plannedMove?: MovePlan; fullPage?: boolean; copyStatus?: string; surface?: HTMLElement;
  summaryItem?: ItemSummary; summaryAssignee?: string;
  initialIssue?: (board: string, issue: string, writable: boolean, minSeq?: number) => ReturnType<typeof readIssue> | undefined;
}>()
const emit = defineEmits<{
  close: []; open: [id: string, board?: string]; copy: []; changed: [sequence?: number, revalidate?: boolean, token?: string]; denied: [problem: unknown]; moveFinished: [];
  fullPage: [value: boolean];
}>()
const selected = shallowRef<Detail>()
const parent = shallowRef<Issue>()
const loading = ref(false)
const parentError = shallowRef<unknown>()
const readError = shallowRef<unknown>()
const writeError = shallowRef<unknown>()
const pane = usePanelSize(() => props.surface)
const statusPopover = ref<InstanceType<typeof Popover>>()
const statusOpen = ref(false)
const header = ref<HTMLElement>()
const scrolled = ref(false)
function onScroll(event: Event) {
  scrolled.value = (event.currentTarget as HTMLElement).scrollTop > 0
}
const id = useId()
const begin = latestRequest()
const beginParent = latestRequest()
const pendingWrites = shallowReactive(new Map<string, IssueWrite>())
const currentWrite = computed(() => props.issue ? pendingWrites.get(props.issue) : undefined)
const saving = computed(() => currentWrite.value?.saving ?? false)
const uncertain = computed(() => currentWrite.value?.command.uncertain ?? false)
const busy = computed(() => saving.value || uncertain.value)
const schema = computed(() => compiledSchema(props.schema))
const item = computed<Issue | undefined>(() => {
  const summary = props.summaryItem
  if (selected.value?.item.id === props.issue) return selected.value?.item
  if (!summary || summary.id !== props.issue || isAccessLoss(readError.value)) return
  const { id, key, type, state, version, parent } = summary
  const values: Values = { title: titleOf(summary) }
  if (Object.hasOwn(summary.values, 'assignee')) values.assignee = principalRef(summary.values.assignee)
  const value_states = Object.fromEntries(Object.keys(values).map(code => [code, 'visible']))
  return { id, key, type, state, version, parent, values, value_states }
})
const kind = computed(() => schema.value.item_types.find(row => row.id === item.value?.type))
const process = computed(() => schema.value.processes.find(row => row.id === kind.value?.process))
const state = computed(() => process.value?.states.find(row => row.id === item.value?.state))
const fields = computed(() => item.value ? visibleFields(schema.value, item.value) : [])
const editable = computed(() => fields.value.filter(field => selected.value?.field_edit?.[field.code] === 'editable'))
const frequent = computed(() => fields.value.filter(field => isCommon(field) || state.value?.require?.includes(field.code)))
const optional = computed(() => fields.value.filter(field => !frequent.value.includes(field)))
// What this issue is linked to, with the issues that block it named at the top of the panel.
const links = useCursorPage(async (after?: string): Promise<{ rows: LinkRow[]; after?: string }> => {
  const issue = props.issue
  if (!issue) return { rows: [] }
  const board = props.board.board_id
  const page = await props.work.boardRead<{ links: Link[]; after?: string }>(board, 'list_links', { item: { id: issue }, limit: 50, after })
  return { rows: await withPeers(props.work, board, linkRows(schema.value, board, issue, page.links)), after: page.after }
}, row => JSON.stringify([row.type, row.outward, row.board, row.item]))
const blockers = computed(() => openBlockers(schema.value, links.rows.value))
const streams = ref<InstanceType<typeof IssueStreams>>()
function linkBlocker() {
  statusPopover.value?.hide()
  streams.value?.openLinkForm('blocks:inward')
}
const choices = computed(() => selected.value ? statusChoices(schema.value, selected.value, blockers.value.map(row => row.peer!.key)) : [])
const summary = computed(() => fields.value.find(field => field.code === 'title') ?? fields.value.find(field => field.code === 'name'))
const description = computed(() => fields.value.find(field => field.code === 'description'))
const properties = computed(() => frequent.value.filter(field => !['title', 'name', 'description'].includes(field.code)))
const inline = shallowRef<{ field: string; item: Issue; value: FieldValue }>()
const writable = computed(() => props.board.access.write && selected.value?.access.write === true)
const knownAssignee = computed(() => props.summaryAssignee && principalRef(props.summaryItem?.values.assignee))
function knownName(value: FieldValue) {
  const known = knownAssignee.value
  const target = principal(value)
  if (known && target?.id === known.id && target.kind === known.kind) return props.summaryAssignee
}
const lookupPerson = usePrincipalNames(() => [
  ...fields.value.filter(row => row.type === 'principal' || row.form === 'principal').map(row => item.value?.values[row.code]),
  ...(item.value?.gate?.approvals.map(row => row.principal) ?? []),
].filter(value => !knownName(value)))
const person = (value: FieldValue) => knownName(value) ?? lookupPerson(value)

interface Draft {
  fields: string[]
  values: Values
  operations: Operation[]
}
const form = ref<Draft>()
const formFields = computed(() => schema.value.fields.filter(field => form.value?.fields.includes(field.code)))
const resolvedMove = computed(() => props.plannedMove?.operations.find(op => op.op === 'transition'))
interface IssueWrite {
  command: KeyedWrite<{ ops: Operation[] }, Awaited<ReturnType<typeof applyIssue>>>
  saving: boolean
  success?: () => void
  // The write takes the issue away, so nothing is left to read.
  removes?: boolean
  problem?: unknown
}

function clear() {
  selected.value = undefined
  parent.value = undefined
  form.value = undefined
  inline.value = undefined
}

function deny(error: unknown) {
  if (!isAccessLoss(error)) return
  begin()
  beginParent()
  clear()
  loading.value = false
  readError.value = error
  emit('denied', error)
}

async function loadParent(parentId?: string) {
  const request = beginParent()
  parentError.value = undefined
  parent.value = undefined
  if (!parentId) return
  try {
    const result = await readIssue(props.work, props.board.board_id, parentId)
    if (request()) parent.value = result.item
  } catch (error) {
    if (request() && !isAccessLoss(error)) parentError.value = error
  }
}

// A later read of the issue replaces an earlier one, such as the read of a live update the read of a write.
let newestRead: Promise<void> = Promise.resolve()
function load(minSeq?: number, first = false, token?: string) {
  return newestRead = read(minSeq, first, token)
}

// A write ends with the newest read, so the next edit starts from the version the panel shows.
async function loadWritten(seq?: number, token?: string) {
  void load(seq, false, token)
  let last: Promise<void>
  do await (last = newestRead)
  while (last !== newestRead)
}

async function read(minSeq?: number, first = false, token?: string) {
  const issue = props.issue
  if (!issue) return
  const current = begin()
  loading.value = true
  readError.value = undefined
  try {
    const board = props.board.board_id
    const writable = props.board.access.write
    const initial = first ? props.initialIssue?.(board, issue, writable, minSeq) : undefined
    const detail = await (initial ?? readIssue(props.work, board, issue, writable, minSeq, token))
    if (!current()) return
    selected.value = detail
    void links.load()
    if (!detail.access.write && !uncertain.value) {
      form.value = undefined
      inline.value = undefined
    }
    if (minSeq === undefined || parent.value?.id !== detail.item.parent) void loadParent(detail.item.parent)
    const planned = resolvedMove.value
    if (planned && planned.item === issue && !form.value) {
      const edge = workRows(detail.transitions).find(row => row.id === planned.transition && row.region === planned.region)
      if (edge) openTransition(edge, props.plannedMove?.operations.map(op => ({ ...op })))
      else writeError.value = new Error('It cannot move to that status. Review the workflow and try again.')
    }
  } catch (error) {
    if (current()) {
      readError.value = error
      deny(error)
    }
  } finally {
    if (current()) loading.value = false
  }
}

defineExpose({
  openedItem: computed(() => selected.value?.item),
  refresh: (minSeq?: number) => {
    if (props.issue && !isAccessLoss(readError.value)) return load(minSeq)
  },
})

function trackIssue(issue?: string) {
  begin()
  beginParent()
  statusPopover.value?.hide()
  clear()
  links.reset()
  loading.value = false
  parentError.value = undefined
  readError.value = undefined
  writeError.value = currentWrite.value?.problem
  if (issue) {
    void load(props.sequence, true)
    void nextTick(() => {
      header.value?.focus({ preventScroll: true })
      const scroll = header.value?.parentElement
      if (scroll) scroll.scrollTop = 0
    })
  }
}

watch([() => props.issue, () => props.sequence, () => props.board.access.write, () => props.plannedMove],
  ([issue, sequence, writable, move], [previousIssue, previousSequence, previousWritable, previousMove]) => {
    if (issue !== previousIssue) trackIssue(issue)
    else if (issue && (sequence !== previousSequence || writable !== previousWritable || move && move !== previousMove)) void load(sequence)
  }, { immediate: true })
onScopeDispose(() => { begin(); beginParent() })

function openRelated(id: string, board?: string) {
  if (!busy.value) emit('open', id, board)
}

function follow(event: MouseEvent, id?: string) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (id) openRelated(id)
}
function openParent(event: MouseEvent) {
  follow(event, parent.value?.id)
}

function close() {
  if (!busy.value) emit('close')
}

function retryIssue() {
  header.value?.focus({ preventScroll: true })
  void load()
}

async function remove() {
  const target = item.value
  if (!target || busy.value) return
  writeError.value = undefined
  let message: string
  try {
    message = await removalMessage(props.work, props.board.board_id, target, noun.value)
  } catch (error) {
    if (props.issue === target.id) writeError.value = error
    return
  }
  const accepted = await host.confirm({
    header: 'Delete ' + noun.value.one, message, icon: 'tabler:alert-triangle',
    acceptLabel: 'Delete', rejectLabel: 'Cancel', acceptClass: 'p-button-danger',
  })
  if (accepted) await submit([{ op: 'delete', item: target.id }], () => emit('close'))
}

// The status menu closes itself on Escape before the key reaches the panel, so the panel notes that it was open.
let statusWasOpen = false
function noteStatus() {
  statusWasOpen = statusOpen.value
}
function escape(event: KeyboardEvent) {
  if (event.defaultPrevented || busy.value) return
  if (statusWasOpen) statusPopover.value?.hide()
  else if (form.value) cancelMove()
  else close()
}

function edit(field: Field) {
  if (!item.value || !canEdit(field) || busy.value || form.value || inline.value) return
  inline.value = { field: field.code, item: item.value, value: item.value.values[field.code] }
  writeError.value = undefined
}

function canEdit(field: Field) {
  return writable.value && editable.value.includes(field)
}

function fieldBindings(field: Field) {
  const draft = inline.value
  const editing = draft?.field === field.code
  return {
    field,
    value: editing ? draft.value : item.value?.values[field.code],
    editable: canEdit(field),
    editing,
    saving: busy.value || !!form.value,
    board: props.board.board_id,
    work: props.work,
    name: person,
    onEdit: () => edit(field),
    onInput: updateInline,
    onCommit: commitInline,
    onCancel: cancelInline,
  }
}

function updateInline(value: FieldValue) {
  if (inline.value) inline.value = { ...inline.value, value }
}

function cancelInline() {
  inline.value = undefined
  writeError.value = undefined
}

async function commitInline() {
  const draft = inline.value
  if (!draft || busy.value) return
  if (!editable.value.some(field => field.code === draft.field)) return cancelInline()
  const changes = fieldChanges(draft.item.values, { [draft.field]: draft.value }, [draft.field])
  if (!changes.values && !changes.clear) return cancelInline()
  await submit([{ op: 'set', item: draft.item.id, expect_version: draft.item.version, ...changes }], cancelInline)
}

function cancelMove() {
  form.value = undefined
  writeError.value = undefined
  if (props.plannedMove) emit('moveFinished')
}

function statusReasonId(edge: Transition) {
  return [id, 'transition', edge.id, edge.region].filter(Boolean).join('-')
}

function pickTransition(edge: Transition) {
  statusPopover.value?.hide()
  openTransition(edge)
}

function approve() {
  statusPopover.value?.hide()
  if (item.value) void submit([{ op: 'approve', item: item.value.id, visit: item.value.visit, decision: 'approve' }])
}

async function submit(ops: Operation[], onSuccess?: () => void, retry = false): Promise<boolean> {
  if (!writable.value || saving.value || !item.value || (uncertain.value && !retry)) return false
  const target = item.value.id
  const board = props.board.board_id
  const action = currentWrite.value ?? {
    command: new KeyedWrite<{ ops: Operation[] }, Awaited<ReturnType<typeof applyIssue>>>(body => applyIssue(props.work, board, body)),
    saving: false,
    success: onSuccess,
    removes: ops.some(op => op.op === 'delete'),
  }
  pendingWrites.set(target, { ...action, saving: true })
  writeError.value = undefined
  let problem: unknown
  try {
    const result = await action.command.submit({ ops })
    const seq = result.seq ?? result.as_of
    if (props.issue === target) {
      action.success?.()
      if (!action.removes) await loadWritten(seq, result.token)
    }
    emit('changed', seq, false, result.token)
    return true
  } catch (error) {
    problem = error
    if (props.issue === target) {
      writeError.value = error
      if (isAccessLoss(error)) {
        // A failed write can also mean that only WRITE was revoked.
        if (selected.value) selected.value = { ...selected.value, access: { ...selected.value.access, write: false }, field_edit: undefined }
        await load()
      }
    }
    if (isAccessLoss(error)) emit('denied', error)
    return false
  } finally {
    if (action.command.uncertain) pendingWrites.set(target, { ...action, saving: false, problem })
    else pendingWrites.delete(target)
  }
}
async function retryWrite() {
  if (uncertain.value) await submit([], undefined, true)
}
function openTransition(edge: Transition, operations?: Operation[]) {
  if (!selected.value || !writable.value || busy.value) return
  const required = transitionInputs(schema.value, selected.value, edge.id, edge.region)
  if (!required) return
  const snapshot = selected.value.item
  const [transition, ...position] = operations ?? [{ op: 'transition', item: snapshot.id, transition: edge.id, region: edge.region }]
  const ops = [{ ...transition, expect_version: snapshot.version }, ...position]
  if (!required.length && !operations) void submit(ops)
  else form.value = { fields: required.map(field => field.code), values: {}, operations: ops }
}
function saveMove() {
  const draft = form.value
  if (!draft || !writable.value || busy.value || draft.fields.some(code => !provided(draft.values[code]))) return
  const [transition, ...position] = draft.operations
  void submit([{ ...transition, values: draft.values } as Operation, ...position], cancelMove)
}
</script>

<template>
  <aside v-if="issue" class="kx-drawer kanban-issue-drawer" :data-full-page="fullPage || undefined"
    :style="{ '--kanban-issue-width': pane.width.value + 'px' }" :role="fullPage ? 'region' : 'dialog'"
    :aria-labelledby="id + '-identity'" @keydown.esc.capture="noteStatus" @keydown.esc="escape">
    <div v-if="!fullPage" class="kanban-issue-resizer" role="separator" tabindex="0"
      :aria-label="noun.One + ' panel width'" aria-orientation="vertical" :aria-controls="id + '-panel'"
      :aria-valuemin="pane.minimum" :aria-valuemax="pane.available.value" :aria-valuenow="pane.width.value"
      @pointerdown="pane.start" @pointermove="pane.move" @pointerup="pane.stop"
      @pointercancel="pane.stop" @lostpointercapture="pane.stop" @keydown="pane.key" />
    <div :id="id + '-panel'" class="kanban-issue-scroll" :data-scrolled="scrolled || undefined" @scroll.passive="onScroll">
      <header class="kx-drawer-h kanban-issue-header">
        <IssueType v-if="item" :type="item.type" :label="kind?.title" />
        <div :id="id + '-identity'" ref="header" class="kx-drawer-title kanban-issue-identity" tabindex="-1">
          <span>{{ item?.key ?? noun.One + ' details' }}</span>
        </div>
        <span v-if="kind" class="kanban-issue-kind kx-head-sub" :title="kind.title">{{ kind.title }}</span>
        <div class="kanban-issue-header-actions">
          <Button v-if="item" type="button" severity="secondary" text class="kanban-icon-action"
            :aria-label="fullPage ? 'Open side panel' : 'Open full page'"
            :title="fullPage ? 'Open side panel' : 'Open full page'" :disabled="busy"
            @click="emit('fullPage', !fullPage)">
            <template #icon><Icon :icon="fullPage ? 'tabler:layout-sidebar-right' : 'tabler:maximize'" aria-hidden="true" /></template>
          </Button>
          <Button v-if="item" type="button" severity="secondary" text class="kanban-icon-action"
            aria-label="Copy link" :title="copyStatus || 'Copy link'" @click="emit('copy')">
            <template #icon><Icon :icon="copyStatus?.endsWith(' link copied.') ? 'tabler:check' : 'tabler:link'" aria-hidden="true" /></template>
          </Button>
          <Button v-if="selected?.access.delete" type="button" severity="secondary" text class="kanban-icon-action"
            :aria-label="'Delete ' + noun.one" :title="'Delete ' + noun.one" :disabled="busy" @click="remove">
            <template #icon><Icon icon="tabler:trash" aria-hidden="true" /></template>
          </Button>
          <Button type="button" severity="secondary" text class="kanban-icon-action"
            :aria-label="'Close ' + noun.one + ' details'" :title="'Close ' + noun.one + ' details'" :disabled="busy" @click="close">
            <template #icon><Icon icon="tabler:x" aria-hidden="true" /></template>
          </Button>
        </div>
      </header>
      <div class="kx-drawer-b kanban-issue-body">
        <div v-if="readError" class="kx-notice error kanban-issue-problem" role="alert">
          {{ issueProblem(readError, schema).message }}
          <Button type="button" text size="small" label="Retry" @click="retryIssue" />
        </div>
        <KanbanSkeleton v-if="loading && !item" variant="issue" label="Loading issue…" />
        <template v-if="item">
          <nav v-if="item.parent" class="kanban-issue-breadcrumb" aria-label="Parent issue">
            <Icon icon="tabler:hierarchy-2" aria-hidden="true" />
            <a v-if="parent" class="kanban-issue-link" :href="kanbanRoot + '/' + issuePath(board.board_id, parent.id)"
              :aria-disabled="busy || undefined" @click="openParent">{{ parent.key }} · {{ title(parent) }}</a>
            <template v-else-if="parentError">
              <span>The parent could not be loaded.</span>
              <Button type="button" text size="small" label="Retry parent" @click="loadParent(item.parent)" />
            </template>
            <span v-else class="kanban-issue-pending" role="status">Loading parent issue…</span>
          </nav>
          <IssueField v-if="summary" v-bind="fieldBindings(summary)" :heading="title(item)" />
          <h2 v-else class="kanban-issue-title kx-title" dir="auto">{{ title(item) }}</h2>
          <div v-if="writeError" class="kx-notice error kanban-issue-problem" role="alert">
            {{ issueProblem(writeError, schema).message }}
            <small v-if="issueProblem(writeError, schema).code">{{ issueProblem(writeError, schema).code }}</small>
            <Button v-if="uncertain" type="button" text size="small" label="Retry change" :loading="saving" @click="retryWrite" />
          </div>
          <div v-for="stop in item.stopped" :key="stop.visit" class="kx-notice warn kanban-issue-stopped" role="status">
            <Icon icon="tabler:player-pause" aria-hidden="true" />
            <span class="kx-notice-text">{{ stop.message }}</span>
          </div>
          <div v-if="blockers.length" class="kanban-issue-blockers" role="group" aria-label="Blocked by">
            <Icon icon="tabler:ban" aria-hidden="true" />
            <span>Blocked by</span>
            <ul>
              <li v-for="row in blockers" :key="row.item">
                <a class="kanban-issue-link" :href="kanbanRoot + '/' + issuePath(row.board!, row.item!)" :title="title(row.peer!)"
                  @click="follow($event, row.item!)">{{ row.peer!.key }} · {{ title(row.peer!) }}</a>
                <small>{{ stateLabel(schema, row.peer!) }}</small>
              </li>
            </ul>
          </div>
          <dl class="kanban-issue-fields">
            <div>
              <dt class="kx-head-sub">Status</dt>
              <dd>
                <div v-if="writable && (choices.length || item.gate?.can_approve)" class="kanban-status-anchor">
                  <Button type="button" size="small" severity="secondary" class="kanban-status-trigger"
                    :aria-label="'Status: ' + stateLabel(schema, item)"
                    aria-haspopup="dialog" :aria-expanded="statusOpen" :disabled="busy || !!form"
                    @click.stop="statusPopover?.toggle($event)">
                    <span class="kanban-column-signal" :data-status-tone="statusSeverity(state)" aria-hidden="true" />
                    <span>{{ stateLabel(schema, item) }}</span>
                    <Icon icon="tabler:chevron-down" aria-hidden="true" />
                  </Button>
                  <Popover ref="statusPopover" append-to="self" aria-label="Change status"
                    :pt="{ root: { class: 'kanban-status-popover' } }" @show="statusOpen = true" @hide="statusOpen = false">
                    <ul class="kanban-status-options">
                      <li v-for="({ edge, reason, needsBlocker }, index) in choices" :key="edge.id + ':' + (edge.region ?? '')">
                        <Button type="button" text severity="secondary" size="small" :label="edge.name" :autofocus="index === 0"
                          :aria-disabled="reason ? true : undefined" :aria-describedby="reason ? statusReasonId(edge) : undefined"
                          @click="!reason && pickTransition(edge)" />
                        <small v-if="reason" :id="statusReasonId(edge)">{{ reason }}</small>
                        <Button v-if="needsBlocker" type="button" text size="small" label="Link what blocks it" @click="linkBlocker" />
                      </li>
                    </ul>
                    <Button v-if="item.gate?.can_approve" type="button" text severity="secondary" size="small"
                      label="Approve" @click="approve" />
                  </Popover>
                </div>
                <IssueStatus v-else :label="stateLabel(schema, item)" :tone="statusSeverity(state)" />
                <small v-if="item.gate" class="kanban-issue-approval">
                  {{ item.gate.approvals.filter(row => row.decision === 'approve').length }} approvals<span
                    v-if="state?.release_when?.approvals"> of {{ state.release_when.approvals.min }} required</span>
                </small>
              </dd>
            </div>
            <div v-for="field in properties" :key="field.code">
              <dt class="kx-head-sub">{{ field.title }}</dt>
              <dd><IssueField v-bind="fieldBindings(field)" /></dd>
            </div>
          </dl>
          <KanbanSkeleton v-if="loading && !selected" variant="issue" :label="'Loading ' + noun.one + ' details…'" />
          <form v-if="form" class="kanban-issue-edit" @submit.prevent="saveMove">
            <h3>Confirm status change</h3>
            <FieldControl v-for="field in formFields" :key="field.code" v-model="form.values[field.code]"
              :field="field" :work="work" :board="board.board_id" required :disabled="busy || !writable" />
            <div class="kanban-issue-form-actions">
              <Button type="button" label="Cancel" severity="secondary" text size="small" :disabled="busy" @click="cancelMove" />
              <Button type="submit" label="Confirm move" size="small" :loading="saving" :disabled="!writable || uncertain" />
            </div>
          </form>
          <Disclosure v-if="optional.length" label="More fields">
            <dl class="kanban-issue-fields">
              <div v-for="field in optional" :key="field.code">
                <dt class="kx-head-sub">{{ field.title }}</dt>
                <dd><IssueField v-bind="fieldBindings(field)" /></dd>
              </div>
            </dl>
          </Disclosure>
          <section v-if="description" class="kanban-issue-description" aria-label="Description">
            <h3 class="kx-head-sub">{{ description.title }}</h3>
            <IssueField v-bind="fieldBindings(description)" />
          </section>
          <IssueStreams v-if="selected" ref="streams" :links="links" :item="selected.item" :schema="schema" :board="board.board_id" :work="work" :writable="writable"
            :locked="busy || !!form" :sequence="sequence" :submit="submit" @open="openRelated" @denied="deny" />
          <slot v-if="selected" name="extensions" :issue="selected.item" />
        </template>
      </div>
    </div>
  </aside>
</template>
