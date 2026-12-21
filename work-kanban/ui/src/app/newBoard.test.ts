// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { BoardCreation, keyPrefixPattern, suggestedPrefix, useKeyPrefix } from './newBoard'
import { kanbanPack, kanbanUiApp, WorkError } from '../work/client'
import type { CreateBoardRequest, CreateBoardResult, PackCatalog } from '../work/types'

const pack = { id: kanbanPack, title: 'Kanban', version: '1.0.0' }
const ready: PackCatalog = { packs: [pack], can_create_board: true }

describe('New board', () => {
  it('separates catalog readiness and creation access', async () => {
    const create = vi.fn()
    const form = new BoardCreation(create, () => 'key')
    for (const catalog of [
      { ...ready, can_create_board: false },
      { ...ready, packs: [{ ...pack, problem: { code: 'invalid_pack' } }] },
      { ...ready, packs: [{ ...pack, plugins: [{ plugin: 'acme.reports:plugin', installed: false }] }] },
    ]) {
      form.configure(catalog)
      expect(await form.submit('Delivery', '')).toBeUndefined()
    }
    expect(create).not.toHaveBeenCalled()
  })

  it('offers every installed pack that opens in Kanban and creates the chosen one', async () => {
    const create = vi.fn().mockResolvedValue({ board_id: 'created', generation: 1 })
    const form = new BoardCreation(create, () => 'key')
    const support = { id: 'acme.support:pack', title: 'Support queue', version: '0.3.0', ui_app: kanbanUiApp }
    const blocked = { id: 'acme.audit:pack', title: 'Audit', version: '1.0.0', ui_app: kanbanUiApp, plugins: [{ plugin: 'acme.audit:plugin', installed: false }] }
    const kinds = form.configure({ ...ready, packs: [support, blocked, { id: 'acme.other:pack', title: 'Other', version: '1.0.0', ui_app: 'acme.other:app' }, { id: 'acme.bare:pack', title: 'Bare', version: '1.0.0' }, pack] }).kinds
    expect(kinds.map(kind => kind.pack.title)).toEqual(['Kanban', 'Audit', 'Bare', 'Support queue'])
    expect(kinds[1].message).toContain('needs an add-on')
    expect(await form.submit('Audit', '', blocked.id)).toBeUndefined()
    await form.submit('Helpdesk', 'HELP', support.id)
    expect(create).toHaveBeenCalledExactlyOnceWith({ title: 'Helpdesk', pack: support.id, version: '0.3.0', starter: false, idempotency_key: 'key', declaration: { key_prefix: 'HELP' } })
  })

  it('opens a board from a pack that names no app in Kanban', async () => {
    const create = vi.fn().mockResolvedValue({ board_id: 'created', generation: 1 })
    const form = new BoardCreation(create, () => 'key')
    form.configure({ ...ready, packs: [{ id: 'acme.queue:pack', title: 'Queue', version: '1.0.0' }] })
    await form.submit('Parcels', '', 'acme.queue:pack')
    expect(create).toHaveBeenCalledExactlyOnceWith({ title: 'Parcels', pack: 'acme.queue:pack', version: '1.0.0', ui_app: kanbanUiApp, starter: false, idempotency_key: 'key' })
  })

  it('reuses the original request after an uncertain write', async () => {
    const create = vi.fn()
      .mockRejectedValueOnce(new WorkError())
      .mockResolvedValueOnce({ board_id: 'created', generation: 1 })
    const key = vi.fn(() => 'original-key')
    const form = new BoardCreation(create, key)
    form.configure(ready)
    await expect(form.submit('Delivery', 'DE')).rejects.toBeInstanceOf(WorkError)
    expect(form.awaitingConfirmation).toBe(true)
    await expect(form.submit('Modified', 'MO')).resolves.toMatchObject({ board_id: 'created' })
    expect(create.mock.calls[1]).toEqual(create.mock.calls[0])
    expect(key).toHaveBeenCalledOnce()
  })

  it('uses a new request when a definite error is corrected', async () => {
    const create = vi.fn()
      .mockRejectedValueOnce(new WorkError({ code: 'key_prefix_taken' }, 409))
      .mockResolvedValueOnce({ board_id: 'created', generation: 1 })
    const key = vi.fn().mockReturnValueOnce('first').mockReturnValueOnce('second')
    const form = new BoardCreation(create, key)
    form.configure(ready)
    await expect(form.submit('Delivery', 'DE')).rejects.toBeInstanceOf(WorkError)
    expect(form.awaitingConfirmation).toBe(false)
    await form.submit('Delivery', 'DEL')
    expect(create.mock.calls[1][0]).toMatchObject({ idempotency_key: 'second', declaration: { key_prefix: 'DEL' } })
  })

  it('suggests a readable key prefix from the board name', () => {
    expect(suggestedPrefix('Platform team')).toBe('PT')
    expect(suggestedPrefix('Engineering')).toBe('ENG')
    expect(suggestedPrefix('QA')).toBe('QA')
    expect(suggestedPrefix('R&D: support / ops')).toBe('RDSO')
    expect(suggestedPrefix('Équipe produit')).toBe('EP')
    expect(suggestedPrefix('Команда Alpha')).toBe('ALP')
    expect(suggestedPrefix('Team 42')).toBe('T4')
    expect(suggestedPrefix('2024 roadmap')).toBe('ROA')
    expect(suggestedPrefix('one two three four five six seven eight nine ten eleven')).toBe('OTTFFSSENT')
  })

  it('suggests no prefix when the name cannot form a valid one', () => {
    for (const name of ['', '   ', 'X', '42', '2024 Q', 'Команда', '项目', '!!!']) expect(suggestedPrefix(name)).toBeUndefined()
  })

  it('suggests only prefixes Work accepts', () => {
    for (const name of ['Platform team', 'a1', 'Mobile v2.0 app', 'ＡＢＣ board', 'straße']) {
      const prefix = suggestedPrefix(name)
      expect(prefix).toBeDefined()
      expect(prefix).toMatch(keyPrefixPattern)
    }
  })

  describe('key prefix field', () => {
    // work stands in for the Work backend: it refuses a declared prefix in use and generates a unique one otherwise.
    function work() {
      const taken = new Set<string>()
      return vi.fn(async (request: CreateBoardRequest): Promise<CreateBoardResult> => {
        const declared = request.declaration?.key_prefix
        if (declared && taken.has(declared)) throw new WorkError({ code: 'key_prefix_taken' }, 409)
        taken.add(declared ?? 'B' + taken.size)
        return { board_id: request.title, title: request.title, replayed: false }
      })
    }
    function dialog(create: ReturnType<typeof work>, name: string) {
      const title = ref(name)
      const field = useKeyPrefix(() => title.value)
      const form = new BoardCreation(create, () => crypto.randomUUID())
      form.configure(ready)
      return { ...field, submit: () => form.submit(title.value, field.prefix.value) }
    }

    it('offers the suggestion without submitting it', async () => {
      const create = work()
      const form = dialog(create, 'Platform Team')
      expect(form.suggestion.value).toBe('PT')
      await form.submit()
      expect(create.mock.calls[0]?.[0].declaration).toBeUndefined()
    })

    it('submits an accepted suggestion', async () => {
      const create = work()
      const form = dialog(create, 'Platform Team')
      form.accept()
      expect(form.prefix.value).toBe('PT')
      expect(form.suggestion.value).toBeUndefined()
      await form.submit()
      expect(create.mock.calls[0]?.[0].declaration).toEqual({ key_prefix: 'PT' })
    })

    it('submits a typed prefix', async () => {
      const create = work()
      const form = dialog(create, 'Platform Team')
      form.prefix.value = 'PLAT'
      expect(form.valid.value).toBe(true)
      await form.submit()
      expect(create.mock.calls[0]?.[0].declaration).toEqual({ key_prefix: 'PLAT' })
    })

    it('submits no prefix once the field is cleared', async () => {
      const create = work()
      const form = dialog(create, 'Platform Team')
      form.accept()
      form.prefix.value = ''
      expect(form.suggestion.value).toBe('PT')
      await form.submit()
      expect(create.mock.calls[0]?.[0].declaration).toBeUndefined()
    })

    it('validates a typed prefix', () => {
      const form = dialog(work(), 'Platform Team')
      form.prefix.value = 'pt'
      expect(form.valid.value).toBe(false)
    })

    it('creates boards whose names share a suggestion when the field is untouched', async () => {
      const create = work()
      await expect(dialog(create, 'Platform Team').submit()).resolves.toMatchObject({ board_id: 'Platform Team' })
      await expect(dialog(create, 'Product Triage').submit()).resolves.toMatchObject({ board_id: 'Product Triage' })
    })

    it('surfaces the refusal of an accepted prefix in use', async () => {
      const create = work()
      const first = dialog(create, 'Platform Team')
      first.accept()
      await first.submit()
      const second = dialog(create, 'Product Triage')
      second.accept()
      await expect(second.submit()).rejects.toMatchObject({ code: 'key_prefix_taken' })
    })
  })
})
