// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { title } from './model'
import type { Noun } from '../presentation/noun'
import type { Issue } from './types'
import type { IssueWork } from './work'

// removalMessage names the issue and the child issues that go to the trash with it.
export async function removalMessage(work: IssueWork, board: string, issue: Issue, noun: Noun): Promise<string> {
  const { total } = await work.boardRead<{ total: number }>(board, 'count', { where: { field: 'parent', op: 'eq', value: issue.id } })
  const below = total ? ` and its ${total === 1 ? 'child ' + noun.one : total + ' child ' + noun.many}` : ''
  return `${issue.key} “${title(issue)}” goes to the trash with its comments and history${below}. An administrator or an agent can restore it until the board empties its trash.`
}
