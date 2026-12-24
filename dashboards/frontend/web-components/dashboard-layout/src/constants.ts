// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { InjectionKey, Ref } from 'vue'
import { useProps, useEvents, usePropsErrors } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps, CompiledTile, FrameMetrics, TileEventDetail } from './types.ts'
import type { ParamValues } from './lib/params.ts'

export interface Events {
  load: undefined
  unload: undefined
  error: { message: string, error: unknown }
  invalid: { message: string }
}

export const useComponentProps = () => useProps<ComponentProps>()
export const useComponentEvents = () => useEvents<Events>()
export const useComponentPropsErrors = usePropsErrors

export interface TileStatus {
  live: boolean | null
  failed: boolean
}

/** What the board shares with the tile frames it renders. */
export interface BoardContext {
  layer: Readonly<Ref<HTMLElement | null>>
  pageUrl: Readonly<Ref<string>>
  tiles: Readonly<Ref<Record<string, CompiledTile>>>
  values: Readonly<Ref<ParamValues>>
  /** Current request-id of each tile. A new id gives the tile a new configuration. */
  requestIds: Record<string, string>
  /** How often an action asked each input of each tile to read again. */
  epochs: Record<string, Record<string, number>>
  /** How often the viewer asked to refresh each input of each tile (the refresh controls). The tile helper reads an input whose counter rose. */
  refreshes: Record<string, Record<string, number>>
  /** The frame metrics: the width and height that a frame adds to a tile. */
  frame: Readonly<Ref<FrameMetrics>>
  footer: Readonly<Ref<'full' | 'quiet' | 'report'>>
  /**
   * The time at which one tile last got its data, for the report line and the host. `null` for a tile that shows data but has no time (the line then
   * says unknown). `undefined` for a tile that shows no data: its time leaves the report line (tile contract section 5.6).
   */
  reportFreshness: (tileId: string, readTime: string | null | undefined) => void
  /** Whether the subscriptions of one tile deliver (`null` without one), and whether the tile could not read. `null` when the tile leaves. */
  reportStatus: (tileId: string, status: TileStatus | null) => void
  /** Give one tile a new request-id. */
  retry: (tileId: string) => void
  /** The refresh control of one tile: read every input of the tile once. */
  refreshTile: (tileId: string) => void
  /** A `tile-event` from one tile. The board applies the tile's `change` or `on` rule. */
  tileEvent: (tileId: string, detail: TileEventDetail) => void
}

export const BOARD_KEY: InjectionKey<BoardContext> = Symbol('dashboard-layout-board')
