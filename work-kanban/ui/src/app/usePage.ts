// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { computed, onScopeDispose, ref, shallowRef, watch, type Ref } from 'vue'
import { checkPlacements } from '../extensions/placements'
import { createViewReader, isSharedTab, runFirstViewPage, sharedTab, viewType, type FirstViewRead, type SavedView, type ViewReader, type ViewTab } from '../presentation/query'
import { boardPath, dismissIssue, issuePath, kanbanRoot, switchBoard, type KanbanRoute, type KanbanTab, type Navigate } from '../route'
import { isAccessLoss, WorkError, type WorkClient } from '../work/client'
import { BoardDirectory } from '../work/directory'
import type { BoardAccess, BoardOption, BoardSchema, WorkExtension } from '../work/types'

const ownTabs: KanbanTab[] = ['board', 'backlog']
const reservedRoles = new Set([...ownTabs, 'issue'])

export function panelRole(entry: WorkExtension): KanbanTab {
  return entry.target.slice('board:'.length)
}

// Board panels of active plugins, one per role, in placement order.
export function boardPanels(schema?: BoardSchema, access?: BoardAccess): WorkExtension[] {
  if (!access) return []
  const active = new Set(schema?.plugins?.filter(plugin => plugin.active).map(plugin => plugin.plugin))
  return checkPlacements(schema?.extensions, access)
    .filter(entry => entry.slot === 'board_panel' && active.has(entry.plugin) && !reservedRoles.has(panelRole(entry))
      && !isSharedTab(panelRole(entry)))
}

export function availableTabs(schema?: BoardSchema, access?: BoardAccess, shared: readonly SavedView[] = []): KanbanTab[] {
  return [...ownTabs, ...shared.map(view => sharedTab(view)!), ...boardPanels(schema, access).map(panelRole)]
}

const visitedBoards = 3

export function usePage(
  route: Readonly<Ref<KanbanRoute | undefined>>,
  work: Pick<WorkClient, 'boards' | 'schema' | 'boardRead' | 'runView'> & Pick<WorkClient, 'systemTabs'>,
  navigate: (request: Navigate) => void,
  subscribe: (board: string, revalidate: () => Promise<void>, gone: () => void) => (() => void) | undefined,
) {
  let directory = new BoardDirectory(work.boards)
  let stopSubscription: (() => void) | undefined
  let subscribed: string | undefined
  const begin = latestRequest()
  const boards = shallowRef<BoardOption[]>([])
  const board = shallowRef<BoardOption>()
  const schema = shallowRef<BoardSchema>()
  const readView = shallowRef<ViewReader>()
  const firstView = shallowRef<FirstViewRead>()
  const loading = ref(false)
  const error = shallowRef<unknown>()
  const missing = ref(false)
  // A requested board the person reads that no app opens.
  const appless = shallowRef<BoardOption>()
  // Whether this person can give that board an app in Work administration.
  const administration = ref(false)
  const paging = ref(false)
  const pagingError = shallowRef<unknown>()
  const hasMore = ref(true)
  const sharedViews = shallowRef<SavedView[]>([])
  const sharedLoaded = ref(false)
  const sharedError = shallowRef<unknown>()
  const allowedTabs = computed(() => availableTabs(schema.value, board.value?.access, sharedViews.value))
  const visited = new Map<string, { board: BoardOption, schema: BoardSchema, readView?: ViewReader }>()

  function remember() {
    const id = board.value?.board_id
    if (!id || !schema.value) return
    visited.delete(id)
    visited.set(id, { board: board.value!, schema: schema.value, readView: readView.value })
    while (visited.size > visitedBoards) visited.delete(visited.keys().next().value!)
  }

  function syncDirectory() {
    boards.value = directory.boards
    hasMore.value = directory.hasMore
  }

  function setSubscription(next?: string) {
    if (subscribed === next) return
    stopSubscription?.()
    subscribed = next
    stopSubscription = next ? subscribe(next, () => refresh(true, next), () => leave(next)) : undefined
  }

  // leave ends the page of a board whose deletion was announced, without reading it again.
  function leave(id: string) {
    if (board.value?.board_id !== id) return
    begin()
    visited.delete(id)
    directory.remove(id)
    syncDirectory()
    clearSelection()
    loading.value = false
    error.value = undefined
    appless.value = undefined
    administration.value = false
    missing.value = true
  }

  function clearSelection() {
    board.value = undefined
    schema.value = undefined
    readView.value = undefined
    firstView.value = undefined
    setSubscription()
  }

  async function refresh(revalidate = false, selected?: string) {
    const active = route.value
    const current = begin()
    if (!active) {
      clearSelection()
      return
    }
    const requested = selected ?? active.board
    const changing = requested !== board.value?.board_id || !board.value
    const known = changing && !revalidate && requested ? visited.get(requested) : undefined
    if (changing) {
      remember()
      clearSelection()
    }
    if (known) {
      board.value = known.board
      schema.value = known.schema
      readView.value = known.readView
      setSubscription(known.board.board_id)
      if (active.board !== known.board.board_id) {
        navigate({ path: boardPath(switchBoard(active, known.board.board_id, availableTabs(known.schema, known.board.access))) })
      }
    }
    missing.value = false
    appless.value = undefined
    administration.value = false
    error.value = undefined
    loading.value = true
    const source = revalidate ? new BoardDirectory(work.boards) : directory
    let found: BoardOption | undefined
    const tab: ViewTab | undefined = active.tab === 'board' ? 'board' : active.tab === 'backlog' ? 'backlog' : undefined
    const selection = source.resolve(requested)
    function prepareView(id: string, lookup: ViewReader) {
      if (!changing || known || !tab) return
      const view = lookup(viewType(tab))
      const page = view.then(saved => {
        if (current() && route.value?.tab === tab) return runFirstViewPage(work, tab, saved)
      })
      void view.catch(() => {})
      void page.catch(() => {})
      return { board: id, tab, view, page }
    }
    const earlySchema = requested ? work.schema(requested) : undefined
    const earlyReader = requested && (changing && !known || revalidate) ? createViewReader(work, requested) : undefined
    const earlyView = requested && earlyReader ? prepareView(requested, earlyReader) : undefined
    // The directory can complete after the schema read rejects.
    void earlySchema?.catch(() => {})
    try {
      found = await selection
      if (!current()) return
      directory = source
      syncDirectory()
      if (!found) {
        if (requested) visited.delete(requested)
        clearSelection()
        const unlisted = requested ? await new BoardDirectory(after => work.boards(after, true)).resolve(requested) : undefined
        if (!current()) return
        const orphan = unlisted?.ui_app ? undefined : unlisted
        const offered = !!orphan?.access.admin && (await work.systemTabs()).some(entry => entry.key === 'work')
        if (!current()) return
        appless.value = orphan
        administration.value = offered
        missing.value = !!requested
        return
      }
      if (found.status && found.status !== 'ready') {
        setSubscription()
        board.value = found
        schema.value = undefined
        readView.value = undefined
        return
      }
      const snapshot = earlySchema ?? work.schema(found.board_id)
      const lookup = earlyReader ?? (changing && !known || revalidate ? createViewReader(work, found.board_id) : readView.value)
      firstView.value = earlyView ?? (lookup && prepareView(found.board_id, lookup))
      setSubscription(found.board_id)
      const next = await snapshot
      if (!current()) return
      readView.value = lookup
      board.value = found
      schema.value = next
      if (!known && (!active.board || selected && active.board !== found.board_id)) {
        const target = switchBoard(active, found.board_id, availableTabs(next, found.access))
        navigate({ path: boardPath(target) })
      }
    } catch (problem) {
      if (!current()) return
      if (isAccessLoss(problem)) {
        if (requested) visited.delete(requested)
        clearSelection()
        if (found && problem instanceof WorkError && problem.status !== 401) directory.remove(found.board_id)
        else directory = new BoardDirectory(work.boards)
        syncDirectory()
        missing.value = true
      } else error.value = problem
    } finally {
      if (current()) loading.value = false
    }
  }

  async function loadMore() {
    if (paging.value) return
    const source = directory
    paging.value = true
    pagingError.value = undefined
    try {
      await source.loadMore()
      if (directory === source) syncDirectory()
    } catch (problem) {
      if (directory === source) pagingError.value = problem
    } finally {
      paging.value = false
    }
  }

  const beginShared = latestRequest()
  watch(readView, async reader => {
    const current = beginShared()
    sharedViews.value = []
    sharedLoaded.value = false
    sharedError.value = undefined
    if (!reader) return
    try {
      const views = await reader.shared()
      if (current()) sharedViews.value = views
    } catch (problem) {
      if (current()) sharedError.value = problem
    } finally {
      if (current()) sharedLoaded.value = true
    }
  })

  watch([() => route.value?.board, () => !!route.value], ([id, valid]) => {
    if (!valid || !board.value || id !== board.value.board_id) void refresh()
  }, { immediate: true })
  onScopeDispose(() => {
    begin()
    stopSubscription?.()
  })

  function openTab(value: KanbanTab) {
    if (!board.value || !allowedTabs.value.includes(value)) return
    navigate({ path: boardPath({ board: board.value.board_id, tab: value }) })
  }

  function openIssue(issue: string, targetBoard = board.value?.board_id) {
    if (targetBoard && route.value) navigate({ path: issuePath(targetBoard, issue) })
  }

  let previousRoute: KanbanRoute | undefined
  watch(route, (_, previous) => { previousRoute = previous }, { flush: 'sync' })
  function closeIssue() {
    const active = route.value
    if (!active?.issue) return
    const destination = dismissIssue(active)
    navigate(previousRoute && !previousRoute.issue && boardPath(previousRoute) === destination.path
      ? destination : { path: destination.path })
  }

  function links() {
    const selected = board.value
    const active = route.value
    if (!selected || !active) return
    const view = { ...active, board: selected.board_id }
    return {
      board: `${kanbanRoot}/${boardPath({ ...view, issue: undefined })}`,
      issue: view.issue ? `${kanbanRoot}/${issuePath(selected.board_id, view.issue)}` : undefined,
    }
  }

  return {
    boards, board, schema, firstView, readView, sharedViews, sharedLoaded, sharedError, allowedTabs, loading, error, missing, appless, administration, paging, pagingError, hasMore,
    refresh, loadMore, openTab, openIssue, closeIssue, links,
    select: (id: string) => id !== board.value?.board_id ? refresh(false, id) : undefined,
    created: (id: string) => refresh(true, id),
  }
}
