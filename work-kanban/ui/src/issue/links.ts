// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { queryIssues, type IssueWork } from './work'
import type { Issue, Link, Operation, Schema } from './types'

export interface LinkRow {
  type: string
  label: string
  // The open issue holds the link; otherwise the other issue does.
  outward: boolean
  // Absent when the other issue is not visible to this person.
  item?: string
  board?: string
  peer?: Issue
}

export interface RelationChoice { id: string; type: string; outward: boolean; label: string }

export function linkRows(schema: Schema, board: string, item: string, links: Link[]): LinkRow[] {
  return links.map(link => {
    const outward = 'item' in link.source && link.source.board === board && link.source.item === item
    const relation = schema.relation_types.find(row => row.id === link.type)
    const other = outward ? link.target : link.source
    return {
      type: link.type, outward, label: (outward ? relation?.outward : relation?.inward) ?? link.type,
      ...('item' in other ? { item: other.item, board: other.board } : {}),
    }
  })
}

// One read names every linked issue of this board.
export async function withPeers(work: IssueWork, board: string, rows: LinkRow[]): Promise<LinkRow[]> {
  const ids = [...new Set(rows.filter(row => row.item && row.board === board).map(row => row.item!))]
  if (!ids.length) return rows
  const page = await queryIssues(work, board, { where: { field: 'id', op: 'in', value: ids }, limit: ids.length })
  const issues = new Map(page.rows.map(issue => [issue.id, issue]))
  return rows.map(row => row.item && row.board === board ? { ...row, peer: issues.get(row.item) } : row)
}

export function isOpen(schema: Schema, issue: Issue): boolean {
  const process = schema.processes.find(row => row.id === schema.item_types.find(type => type.id === issue.type)?.process)
  const states = typeof issue.state === 'string' ? [issue.state] : Object.values(issue.state)
  return states.some(id => !['completed', 'canceled'].includes(process?.states.find(state => state.id === id)?.category ?? ''))
}

export function openBlockers(schema: Schema, rows: LinkRow[]) {
  return rows.filter(row => row.type === 'blocks' && !row.outward && row.peer && isOpen(schema, row.peer))
}

// What blocks this issue is the link a person looks for first, so inward comes before outward.
export function relationChoices(schema: Schema): RelationChoice[] {
  return schema.relation_types.flatMap(({ id, outward, inward, symmetric }) => [
    ...(symmetric ? [] : [{ id: id + ':inward', type: id, outward: false, label: inward }]),
    { id: id + ':outward', type: id, outward: true, label: outward },
  ])
}

export function linkOperation(item: string, relation: RelationChoice, other: string): Operation {
  const [holder, target] = relation.outward ? [item, other] : [other, item]
  return { op: 'link', item: holder, type: relation.type, target: { item: target } }
}

// A link another board holds is removed on that board.
export function unlinkOperation(board: string, item: string, row: LinkRow): Operation | undefined {
  if (!row.item) return
  if (row.outward) return { op: 'unlink', item, type: row.type, target: { item: row.item, board: row.board } }
  if (row.board === board) return { op: 'unlink', item: row.item, type: row.type, target: { item } }
}
