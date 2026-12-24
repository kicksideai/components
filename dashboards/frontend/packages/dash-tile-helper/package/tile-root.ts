// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { defineComponent, h } from 'vue'

/**
 * The tile's size container (tile contract section 5.4). A tile renders it as its outermost element
 * inside its shadow root. It is one element named `tile` with `container-type: inline-size`, as wide and as
 * high as the tile element, with no padding and no scrolling of its own, so its width always equals the
 * width that the board measures for `size-class`: a scrollbar never makes it narrower. Tile CSS then
 * writes rules such as `@container tile (min-width: 640px)`.
 *
 * Content that is taller than the tile scrolls in a child of the container (`data-tile-scroll`), which
 * holds the tile's own elements. Padding goes on elements inside it.
 *
 * The styles are inline on purpose: the tile author needs no stylesheet for them.
 */
export const TILE_ROOT_STYLE = {
  containerType: 'inline-size',
  containerName: 'tile',
  display: 'block',
  boxSizing: 'border-box',
  width: '100%',
  height: '100%',
  margin: '0',
  padding: '0',
  overflow: 'hidden',
} as const

/** The scrolling child of the container. A scrollbar takes its width, not the width of the container. */
export const TILE_SCROLL_STYLE = {
  display: 'block',
  boxSizing: 'border-box',
  width: '100%',
  height: '100%',
  margin: '0',
  padding: '0',
  overflow: 'auto',
} as const

export const TileRoot = defineComponent({
  name: 'TileRoot',
  setup(_props, { slots }) {
    return () => h(
      'div',
      { class: 'dash-tile-root', 'data-tile-root': '', style: TILE_ROOT_STYLE },
      [h('div', { class: 'dash-tile-scroll', 'data-tile-scroll': '', style: TILE_SCROLL_STYLE }, slots.default?.())],
    )
  },
})
