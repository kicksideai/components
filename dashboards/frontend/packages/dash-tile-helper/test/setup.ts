// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, vi } from 'vitest'

// The helper spreads the reads of tiles and tabs with a random delay. The tests check exact times, so it is 0 here. A test
// of the delay itself sets its own value.
beforeEach(() => {
  vi.spyOn(Math, 'random').mockReturnValue(0)
})
