// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { SurfaceBase } from '../types'

/** The rule of a surface type name in the engine (`src/surfaces.lua`): underscores, at most 40 characters. */
const SURFACE_NAME = /^[a-z][a-z0-9_]*$/
/** The rule of a readable page or tile name (tile contract section 4.7): hyphens, at most 41 characters. */
const READABLE_NAME = /^[a-z][a-z0-9-]{0,40}$/

export interface Surface {
  name: string
  base: SurfaceBase
}

/**
 * The surface of a tile as the frame draws it. A missing, unsafe or not text name gives the card, with
 * the base card too: a base never applies without its name.
 */
export function surfaceOf(surface: unknown, base: unknown): Surface {
  if (typeof surface !== 'string' || surface.length > 40 || !SURFACE_NAME.test(surface))
    return { name: 'card', base: 'card' }
  return { name: surface, base: base === 'plain' ? 'plain' : 'card' }
}

/**
 * A page or tile name for the markup: the stored name when it has the readable form, else the id with each
 * `_` written as `-` (the default name). Nothing when there is neither.
 */
export function readableName(name: unknown, id: unknown): string | undefined {
  if (typeof name === 'string' && READABLE_NAME.test(name))
    return name
  return typeof id === 'string' && id !== '' ? id.replace(/_/g, '-') : undefined
}
