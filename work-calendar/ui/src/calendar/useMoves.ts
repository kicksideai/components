// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onScopeDispose, shallowRef, triggerRef } from 'vue'
import { onDay } from '../days'
import type { Dates, Entry, Values } from '../types'
import { setValues } from '../work'

export interface Days { start?: string; due: string }

interface Move extends Days { entry: Entry; writing: boolean; timer?: ReturnType<typeof setTimeout> }

// Shows a move at once and writes it. The moved days stay on screen until a read has them.
// Moves of one item are written one after the other, and only the last of several waiting ones.
export function useMoves(options: {
  board: () => string
  dates: () => Dates
  written: (sequence?: number) => Promise<unknown>
  refused: (entry: Entry, error: unknown) => void
}) {
  const moves = shallowRef(new Map<string, Move>())
  let disposed = false

  function place(entry: Entry): Entry {
    const move = moves.value.get(entry.id)
    return move ? { ...entry, start: move.start ?? move.due, due: move.due } : entry
  }

  function move(entry: Entry, days: Days, delay = 0) {
    const current = moves.value.get(entry.id)
    clearTimeout(current?.timer)
    const next: Move = { ...days, entry, writing: current?.writing ?? false }
    moves.value.set(entry.id, next)
    triggerRef(moves)
    if (!next.writing) next.timer = setTimeout(() => void write(next), delay)
  }

  function drop(move: Move) {
    if (moves.value.get(move.entry.id) !== move) return
    moves.value.delete(move.entry.id)
    triggerRef(moves)
  }

  async function write(move: Move) {
    const { due, start } = options.dates()
    const { values: before } = move.entry.item
    const values: Values = { [due.code]: onDay(before[due.code], move.due) }
    if (start && before[start.code] != null && move.start) values[start.code] = onDay(before[start.code], move.start)
    move.writing = true
    let sequence: number | undefined
    try {
      sequence = await setValues(options.board(), move.entry.id, values)
    } catch (error) {
      if (!disposed) options.refused(move.entry, error)
    }
    move.writing = false
    if (disposed) return
    const latest = moves.value.get(move.entry.id)
    if (latest && latest !== move) return void write(latest)
    await options.written(sequence)
    drop(move)
  }

  onScopeDispose(() => {
    disposed = true
    for (const move of moves.value.values()) {
      if (move.timer === undefined || move.writing) continue
      clearTimeout(move.timer)
      void write(move)
    }
  })
  return { place, move, moved: () => [...moves.value.values()].map(move => move.entry), moving: (id: string) => moves.value.has(id) }
}
