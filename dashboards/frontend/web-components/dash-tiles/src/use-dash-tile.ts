// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { useEvents, useProps } from '@wippy-fe/webcomponent-vue'
import { computed } from 'vue'
import { useTile } from '@kickside/dashboards-tile-helper'
import { tilePropsSchema } from '@kickside/dashboards-tile-helper'
import type { EmitFn, InputValidator, RenderStateDetail } from '@kickside/dashboards-tile-helper'

/** Optional board metadata for chart keyboard actions. Older boards leave charts text only. */
export const chartPropsSchema = {
  ...tilePropsSchema,
  properties: {
    ...tilePropsSchema.properties,
    'event-bindings': { type: 'object', default: {}, description: 'Map of tile event names to the distinct $event fields read by compiled on rules, for example { select: ["series"] }. Chart tables offer one filter button per series, row or cell according to these fields. Missing bindings keep the table text only.' },
  },
}

/** Events of every tile element (contracts section 8), plus the lifecycle events of the base class. */
export interface TileEvents {
  'render-state': RenderStateDetail
  'tile-event': { request_id: string, name: string, detail: unknown }
  'load': undefined
  'unload': undefined
  'error': { message: string, error: unknown }
  'invalid': { message: string }
}

/**
 * The tile composable with this package's wiring: the props and the event emitter of the element.
 * Call it once in `<script setup>` of a tile. `validate` checks the data of an input before the tile
 * reports `ready`. `optionalInputs` names the inputs of the claim with `required: false`.
 */
export function useDashTile(validate?: Record<string, InputValidator>, optionalInputs?: string[]) {
  const props = useProps<Record<string, unknown>>()
  const emit = useEvents<TileEvents>() as unknown as EmitFn
  const selectFields = computed<string[]>(() => {
    const bindings = props.value.eventBindings ?? props.value['event-bindings']
    const fields = bindings !== null && typeof bindings === 'object' && !Array.isArray(bindings)
      ? (bindings as Record<string, unknown>).select : undefined
    return Array.isArray(fields) && fields.every(field => typeof field === 'string') ? [...new Set(fields)] : []
  })
  const selectEnabled = computed(() => selectFields.value.length > 0)
  return { ...useTile({ props, emit, validate, optionalInputs }), selectFields, selectEnabled }
}
