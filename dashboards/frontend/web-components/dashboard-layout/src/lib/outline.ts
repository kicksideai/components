// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * The page outline (contract: page-outline, version 1). A capture of a page in inspect mode carries a short text that
 * lists every tile frame, the CSS parts inside each tile, how each part looks where it differs from its parent, and the
 * exact selector that page CSS needs. The agent reads it before it writes page CSS.
 *
 * The outline holds no page text. It drops wrappers, probes, the text for screen readers and the chrome of the frame.
 * Tiles of one type with the same parts fold into one line (`same as <name>`), repeated siblings into `×N`. The
 * text is trimmed, whole tiles from the end, so that the outline stays within OUTLINE_MAX_BYTES.
 */
import type { CompiledTile } from '../types'
import { composedElements } from './inspect'

/** The event that asks the board for an outline. The capture sends it on the board that it draws off screen. */
export const OUTLINE_REQUEST_EVENT = 'dash-outline-request'
export const OUTLINE_VERSION = 1
/** The cap of the whole outline as it travels in JSON (the server allows the same size for its text). */
export const OUTLINE_MAX_BYTES = 12 * 1024

export interface PageOutline {
  version: typeof OUTLINE_VERSION
  width: number
  theme: 'light' | 'dark'
  revision: number
  truncated: boolean
  text: string
}

export interface OutlineMeta {
  width: number
  theme: 'light' | 'dark'
  revision: number
}

/**
 * Theme colours that a part can be named by, in the order of preference. A colour that equals one of them is printed as
 * the custom property, so that the agent writes `var(--p-text-muted-color)` and the page follows the theme.
 */
const COLOUR_TOKENS = [
  '--p-text-color',
  '--p-text-muted-color',
  '--p-primary-color',
  '--p-primary-contrast-color',
  '--p-content-border-color',
  '--p-content-background',
  '--dash-status-good',
  '--dash-status-bad',
  '--dash-status-warning',
  '--dash-status-info',
  '--dash-status-neutral',
]

const PART_NAME = /^[\w-]+$/

interface Look {
  colour: string
  background: string
  size: number
  weight: string
  radius: string
  padding: string
}

interface PartNode {
  /** One `::part(name)` for each part name of the element (never `::part(a b)`), or `nested <tag>` for a nested component without a part name. */
  heads: string[]
  style: string
  note: string
  children: PartNode[]
  /** How many identical siblings this line stands for. */
  count: number
}

interface Open {
  element: Element
  node: PartNode
  look: Look
}

const encoder = new TextEncoder()

/** The bytes of the JSON text of an outline, which is what travels in the capture and what the cap counts. */
export function outlineBytes(outline: PageOutline): number {
  return encoder.encode(JSON.stringify(outline)).length
}

// -- colours --

/** `[r, g, b, a]` of a computed colour in the forms that Chromium returns (`rgb()`, `rgba()`, `color(srgb ...)`). */
function parseColour(value: string): [number, number, number, number] | null {
  const text = value.trim()
  const legacy = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(text)
  if (legacy) {
    const alpha = legacy[4] === undefined ? 1 : legacy[4].endsWith('%') ? Number.parseFloat(legacy[4]) / 100 : Number(legacy[4])
    return [Number(legacy[1]), Number(legacy[2]), Number(legacy[3]), alpha]
  }
  const modern = /^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(text)
  if (modern) {
    const alpha = modern[4] === undefined ? 1 : modern[4].endsWith('%') ? Number.parseFloat(modern[4]) / 100 : Number(modern[4])
    return [Math.round(Number(modern[1]) * 255), Math.round(Number(modern[2]) * 255), Math.round(Number(modern[3]) * 255), alpha]
  }
  return null
}

/** `#rrggbb`, `#rrggbbaa` for a translucent colour, or the original text when the form is unknown. */
function hex(value: string): string {
  if (/^#[\da-f]{3,8}$/i.test(value.trim()))
    return value.trim().toLowerCase()
  const parsed = parseColour(value)
  if (!parsed)
    return value.replace(/\s+/g, '')
  const [r, g, b, a] = parsed
  const part = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')
  return `#${part(r)}${part(g)}${part(b)}${a < 1 ? part(a * 255) : ''}`
}

function isTransparent(value: string): boolean {
  return (parseColour(value)?.[3] ?? 1) === 0
}

/** A colour text in one form (the browser's own), or null when it is no colour. An unparsed colour leaves the old value, so two different old values tell. */
function colourReader(document: Document): (value: string) => string | null {
  const context = document.createElement('canvas').getContext('2d')
  return (value) => {
    if (!context || value === '')
      return null
    context.fillStyle = '#000000'
    context.fillStyle = value
    const first = context.fillStyle
    context.fillStyle = '#ffffff'
    context.fillStyle = value
    return first === context.fillStyle ? first : null
  }
}

/**
 * The theme colours as they resolve in the style context of one tile (its root element, so a token that the tile
 * overrides counts as the tile has it): normalised colour -> custom property. It reads computed custom properties and
 * changes nothing in the page, so a tile never sees a mutation of its own tree.
 */
function themeColours(root: Element, read: (value: string) => string | null): Map<string, string> {
  const found = new Map<string, string>()
  const style = getComputedStyle(root)
  for (const name of COLOUR_TOKENS) {
    const colour = read(style.getPropertyValue(name).trim())
    if (colour !== null && !found.has(hex(colour)))
      found.set(hex(colour), name)
  }
  return found
}

// -- looks --

function round(value: number): string {
  return String(Math.round(value * 10) / 10)
}

/** `12px` -> `12`, `0px 8px` -> `0 8`, and a percentage as it is. */
function lengths(values: string[]): string {
  const printed = values.map(value => /^-?[\d.]+px$/.test(value) ? round(Number.parseFloat(value)) : value)
  const [top, right, bottom, left] = printed
  if (printed.length === 4) {
    if (top === right && right === bottom && bottom === left)
      return top
    if (top === bottom && right === left)
      return `${top} ${right}`
    if (right === left)
      return `${top} ${right} ${bottom}`
  }
  return printed.join(' ')
}

function lookOf(element: Element): Look {
  const style = getComputedStyle(element)
  return {
    colour: hex(style.color),
    background: isTransparent(style.backgroundColor) ? '' : hex(style.backgroundColor),
    size: Number.parseFloat(style.fontSize) || 0,
    weight: style.fontWeight,
    radius: (() => {
      const corners = [style.borderTopLeftRadius, style.borderTopRightRadius, style.borderBottomRightRadius, style.borderBottomLeftRadius]
      return corners.every(corner => /^0(px|%)?$/.test(corner)) ? '' : lengths(corners)
    })(),
    padding: (() => {
      const sides = [style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft]
      return sides.every(side => /^0(px)?$/.test(side)) ? '' : lengths(sides)
    })(),
  }
}

/** The styles of a part that differ from its parent: colour, background, size and weight, radius, padding. */
function styleText(look: Look, parent: Look, colours: Map<string, string>): string {
  const out: string[] = []
  if (look.colour !== parent.colour)
    out.push(`c=${colours.get(look.colour) ?? look.colour}`)
  if (look.background !== '' && look.background !== parent.background)
    out.push(`bg=${colours.get(look.background) ?? look.background}`)
  if (look.size !== parent.size || look.weight !== parent.weight)
    out.push(`fs=${round(look.size)}/${look.weight}`)
  if (look.radius !== '' && look.radius !== parent.radius)
    out.push(`r=${look.radius}`)
  if (look.padding !== '' && look.padding !== parent.padding)
    out.push(`p=${look.padding}`)
  return out.join(' ')
}

// -- parts --

/** The names that a part name has for the page: itself at the top, or every alias that forwarding hosts give it. */
type Visible = (name: string) => string[]

/** The part names of the elements in a shadow root, as the page sees them: those that a host forwards, with each alias. */
function forwarded(host: Element, outer: Visible): Visible {
  const pairs = new Map<string, string[]>()
  for (const entry of (host.getAttribute('exportparts') ?? '').split(',')) {
    const [inner, name = inner] = entry.split(':').map(token => token.trim())
    if (inner && PART_NAME.test(inner) && PART_NAME.test(name))
      pairs.set(inner, [...(pairs.get(inner) ?? []), name])
  }
  return name => (pairs.get(name) ?? []).flatMap(outer)
}

/** The parent of an element in the tree that a viewer sees: its slot, its parent, or the host of its shadow root. */
function flatParent(element: Element): Element | null {
  return element.assignedSlot ?? element.parentElement ?? ((element.parentNode as ShadowRoot | null)?.host ?? null)
}

function isFlatAncestor(ancestor: Element, element: Element): boolean {
  for (let node = flatParent(element); node; node = flatParent(node)) {
    if (node === ancestor)
      return true
  }
  return false
}

function signature(node: PartNode): string {
  return `${node.heads.join('+')}|${node.style}|${node.note}|${node.count}[${node.children.map(signature).join(',')}]`
}

/** Folds consecutive siblings with the same look and the same insides into one line with a count. */
function fold(nodes: PartNode[]): PartNode[] {
  const out: PartNode[] = []
  for (const node of nodes) {
    node.children = fold(node.children)
    const last = out[out.length - 1]
    if (last && signature({ ...last, count: 1 }) === signature({ ...node, count: 1 }))
      last.count += node.count
    else
      out.push(node)
  }
  return out
}

/**
 * The parts of one tile that page CSS reaches with `<tile selector>::part(name)`, as a tree in document order. Only the
 * names that the tile declares in its css block (`declared`) count, as the page sees them: the final public name of an
 * exported alias is checked too. A name that the tile derives from data (`part="customer-123"`) never reaches the outline.
 */
function tilePartTree(host: Element, declared: ReadonlySet<string>, read: (value: string) => string | null): PartNode[] {
  const scope = host.shadowRoot
  if (!scope || declared.size === 0)
    return []
  // The parent of a first-level part is the root element of the tile (the first element of its shadow tree that is no
  // part), or the tile element itself when the tile has no such root.
  const root = Array.from(scope.children).find(child => child.localName !== 'style' && !child.hasAttribute('part')) ?? host
  const colours = themeColours(root, read)
  let rootLook: Look | undefined
  const visibleIn = new Map<Node, Visible>([[scope, name => [name]]])
  // A nested component: its node, and whether any part of its shadow tree reaches the page.
  const nestedIn = new Map<Node, { node: PartNode, element: Element, holds: boolean }>()
  const roots: PartNode[] = []
  const open: Open[] = []
  for (const { element } of composedElements(host, false, true)) {
    if (element === host)
      continue
    const home = element.getRootNode()
    const visible = visibleIn.get(home)
    if (!visible)
      continue
    const nested = element.shadowRoot
    if (nested)
      visibleIn.set(nested, forwarded(element, visible))
    const names = [...new Set((element.getAttribute('part') ?? '').split(/\s+/).filter(name => PART_NAME.test(name))
      // The name that the page sees must be declared, whatever the inner name was: a data-derived alias such as
      // `chip:customer-123` prints nothing unless the tile declares `customer-123`.
      .flatMap(visible).filter(name => declared.has(name)))]
    if (names.length === 0 && !nested)
      continue
    while (open.length > 0 && !isFlatAncestor(open[open.length - 1].element, element))
      open.pop()
    const parent = open[open.length - 1]
    const look = lookOf(element)
    const node: PartNode = {
      heads: names.length > 0 ? names.map(name => `::part(${name})`) : [`nested ${element.localName}`],
      style: names.length > 0 ? styleText(look, parent?.look ?? (rootLook ??= lookOf(root)), colours) : '',
      note: '',
      children: [],
      count: 1,
    }
    if (names.length > 0) {
      // A part inside a nested shadow tree means that every component around it holds parts.
      for (let shadow: Node = home; shadow !== scope; ) {
        const owner = nestedIn.get(shadow)
        if (!owner)
          break
        owner.holds = true
        shadow = owner.element.getRootNode()
      }
    }
    if (nested)
      nestedIn.set(nested, { node, element, holds: false })
    ;(parent?.node.children ?? roots).push(node)
    open.push({ element, node, look })
  }
  for (const { node, element, holds } of nestedIn.values()) {
    if (!holds)
      node.note = node.heads[0].startsWith('::part') ? `no parts inside (${element.localName})` : 'no parts inside'
  }
  return fold(roots)
}

/** One line for each part name of a node, with the same count and style on each; the insides come under the last one. */
function lines(nodes: PartNode[], depth: number): string[] {
  return nodes.flatMap((node) => {
    const indent = '  '.repeat(depth)
    const own = node.heads.map(head => `${indent}${[head, node.count > 1 ? `×${node.count}` : '', node.style, node.note].filter(Boolean).join(' ')}`)
    return [...own, ...lines(node.children, depth + 1)]
  })
}

// -- tiles --

/** A name or id as text in the outline: a control character is a space, a quote or a backslash is escaped. */
function plain(value: string): string {
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u001f\u007f]/g, ' ')
}

function quoted(value: string): string {
  return `"${plain(value).replace(/[\\"]/g, '\\$&')}"`
}

/** One tile block: its line, and its parts, or `same as <name>` when an earlier tile of the type has the same parts. */
function tileBlock(frame: Element, names: Map<string, number>, seen: Map<string, string>, tiles: Record<string, CompiledTile | undefined>, read: (value: string) => string | null): string {
  const id = frame.getAttribute('data-tile-id') ?? ''
  const name = frame.getAttribute('data-tile-name') || id
  const type = frame.getAttribute('data-tile-type') || 'tile'
  const header = frame.classList.contains('frame--inline') || frame.closest('[data-header-controls]') !== null
  const host = frame.querySelector('.frame__tile')?.firstElementChild ?? null
  // A name that two tiles share does not name one tile, so the id does: in the selector and in a `same as` line. So does
  // a name that the text had to change (a control character), because its printed selector would not match the attribute.
  const shared = (names.get(name) ?? 0) > 1 || plain(name) !== name
  const selector = shared ? `[data-tile-id=${quoted(id)}]` : `[data-tile-name=${quoted(name)}]`
  const label = plain(name).replace(/\s+/g, '_')
  const head = `${header ? 'header' : 'tile'} ${label} ${type} ${host ? `${selector} ${host.localName}` : selector}`
  const parts = host ? lines(tilePartTree(host, new Set(tiles[id]?.css_parts ?? []), read), 1) : []
  const key = `${type}\n${parts.join('\n')}`
  const earlier = parts.length > 0 ? seen.get(key) : undefined
  if (earlier !== undefined)
    return `${head} same as ${earlier}`
  if (parts.length > 0)
    seen.set(key, shared ? plain(id).replace(/\s+/g, '_') : label)
  return [head, ...parts].join('\n')
}

/**
 * The outline of the board `root` (the element with class `board`). Every `.frame[data-tile-id]` in it counts, header
 * controls too. `tiles` gives the part names that each tile declares. The result stays within OUTLINE_MAX_BYTES: whole
 * tiles are dropped from the end, and `truncated` says so.
 */
export function buildOutline(root: Element, meta: OutlineMeta, tiles: Record<string, CompiledTile | undefined> = {}): PageOutline {
  const frames = Array.from(root.querySelectorAll('.frame[data-tile-id]'))
  const names = new Map<string, number>()
  for (const frame of frames) {
    const name = frame.getAttribute('data-tile-name') || frame.getAttribute('data-tile-id') || ''
    names.set(name, (names.get(name) ?? 0) + 1)
  }
  const seen = new Map<string, string>()
  const read = colourReader(root.ownerDocument)
  const blocks = frames.map(frame => tileBlock(frame, names, seen, tiles, read))
  const outline: PageOutline = { version: OUTLINE_VERSION, ...meta, truncated: false, text: '' }
  const page = `page ${meta.width} ${meta.theme} rev ${meta.revision}`
  for (;;) {
    outline.text = [page, ...blocks].join('\n')
    if (blocks.length === 0 || outlineBytes(outline) <= OUTLINE_MAX_BYTES)
      return outline
    blocks.pop()
    outline.truncated = true
  }
}
