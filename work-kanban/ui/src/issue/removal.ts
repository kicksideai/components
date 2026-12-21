// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { title } from './model'
import type { Issue } from './types'
import type { IssueWork } from './work'

// removalMessage names the issue and the child issues that go to the trash with it.
export async function removalMessage(work: IssueWork, board: string, issue: Issue): Promise<string> {
  const { total } = await work.boardRead<{ total: number }>(board, 'count', { where: { field: 'parent', op: 'eq', value: issue.id } })
  const below = total ? ` and its ${total === 1 ? 'child issue' : total + ' child issues'}` : ''
  return `${issue.key} “${title(issue)}” goes to the trash with its comments and history${below}. An administrator or an agent can restore it until the board empties its trash.`
}
