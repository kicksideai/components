// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { componentDeletionEvent } from '@kickside/ui-kit/componentRealtime'
import { on } from '@wippy-fe/proxy'
import type { createCoordinator } from './coordinator'

// A deletion of the board ends its page; any other board event revalidates it.
export function subscribeBoard(board: string, coordinator: ReturnType<typeof createCoordinator>, gone: () => void) {
  const invalidate = () => coordinator.invalidate(undefined, true)
  const stopBoard = on('component.' + board, (message: unknown) => {
    if (componentDeletionEvent(message, board)) gone()
    else invalidate()
  })
  const stopReconnect = on('@reconnect', invalidate)
  return () => {
    stopBoard()
    stopReconnect()
  }
}
