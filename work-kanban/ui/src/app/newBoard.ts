// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, ref } from 'vue'
import { kanbanPack, kanbanUiApp, newBoardRequest, WorkError } from '../work/client'
import type { CreateBoardRequest, CreateBoardResult, PackCatalog, PackSummary } from '../work/types'

export const keyPrefixPattern = /^[A-Z][A-Z0-9]{1,9}$/

// suggestedPrefix derives a key prefix from a board name: the initials of a name of several words,
// or the first three characters of a single word. It returns undefined when the Latin letters
// and digits of the name cannot form a valid prefix.
export function suggestedPrefix(name: string): string | undefined {
  const words = name.normalize('NFKD').replace(/\p{M}/gu, '').toUpperCase().match(/[A-Z0-9]+/g) ?? []
  const lettered = words.find(word => /^[A-Z]/.test(word))
  const candidates = [words.length > 1 ? words.map(word => word[0]).join('') : undefined, lettered?.slice(0, 3)]
  return candidates
    .map(candidate => candidate?.replace(/^[0-9]+/, '').slice(0, 10))
    .find((candidate): candidate is string => !!candidate && keyPrefixPattern.test(candidate))
}

// useKeyPrefix holds the key prefix the person typed or accepted. The prefix suggested by the board name
// is offered while the field is empty and is submitted only once accepted; an empty field lets Work
// generate the prefix.
export function useKeyPrefix(title: () => string) {
  const prefix = ref('')
  const suggestion = computed(() => prefix.value.trim() ? undefined : suggestedPrefix(title()))
  const valid = computed(() => !prefix.value.trim() || keyPrefixPattern.test(prefix.value.trim()))
  return {
    prefix,
    suggestion,
    valid,
    accept() {
      if (suggestion.value) prefix.value = suggestion.value
    },
  }
}

// A kind of board Kanban opens, from an installed pack.
export interface BoardKind {
  pack: PackSummary
  message?: string
}

export interface BoardCreationReadiness {
  kinds: BoardKind[]
  enabled: boolean
  message?: string
}

export class BoardCreation {
  private readiness: BoardCreationReadiness = { kinds: [], enabled: false }
  private request?: CreateBoardRequest

  constructor(
    private readonly create: (request: CreateBoardRequest) => Promise<CreateBoardResult>,
    private readonly key: () => string,
  ) {}

  get awaitingConfirmation(): boolean {
    return this.request !== undefined
  }

  configure(catalog: PackCatalog): BoardCreationReadiness {
    // Kanban's own pack comes first, the other packs by title.
    const kinds = catalog.packs
      .filter(pack => pack.id === kanbanPack || pack.ui_app === kanbanUiApp || (!pack.ui_app && !pack.problem))
      .sort((a, b) => Number(b.id === kanbanPack) - Number(a.id === kanbanPack) || a.title.localeCompare(b.title))
      .map((pack): BoardKind => ({
        pack,
        ...(pack.problem || pack.plugins?.some(plugin => !plugin.installed || plugin.problem)
          ? { message: 'This kind of board needs an add-on that is not installed or not ready.' } : {}),
      }))
    const message = !catalog.can_create_board ? 'Creating a board requires Work administration.'
      : !kinds.length ? 'No kind of board is available. Install a board pack first.' : undefined
    this.readiness = { kinds, enabled: message === undefined, message }
    return this.readiness
  }

  async submit(title: string, prefix: string, packId = kanbanPack): Promise<CreateBoardResult | undefined> {
    const { kinds, enabled } = this.readiness
    const kind = kinds.find(entry => entry.pack.id === packId)
    const request = this.request ?? (enabled && kind && !kind.message && title.trim()
      // A board from a pack that names no app opens in Kanban.
      ? { ...newBoardRequest(title, prefix, kind.pack, this.key()), ...(kind.pack.ui_app ? {} : { ui_app: kanbanUiApp }) } : undefined)
    if (!request) return
    this.request = request
    try {
      const result = await this.create(request)
      this.request = undefined
      return result
    } catch (error) {
      if (error instanceof WorkError && !error.retryable) this.request = undefined
      throw error
    }
  }
}
