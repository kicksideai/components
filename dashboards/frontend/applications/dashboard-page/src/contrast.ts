// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The contrast of the text on a drawn board (WCAG 2, success criterion 1.4.3), measured on the ground that each text has.
// A finding needs proof: a text whose ground is not known for certain (a picture, a blend mode, a running change of colour, another element
// under it) gives none. The text inside a canvas, an SVG, an input or a pseudo-element is not measured.

type Rgb = [number, number, number]
type Rgba = [number, number, number, number]
interface Box { left: number, top: number, right: number, bottom: number }

export interface ContrastFinding {
  /** The tile of the text. It is left out for the page header. */
  tile?: string
  /** The nearest named part of the tile, as page CSS selects it with `::part(name)`. */
  part?: string
  /** The start of the text, as a sample. */
  text: string
  ratio: number
  limit: 3 | 4.5
  color: string
  background: string
}

const MAX_FINDINGS = 30
const MAX_SAMPLE = 60
const PART_NAME = /^\s*([\w-]{1,64})(?=\s|$)/
const LARGE_PX = 24
const LARGE_BOLD_PX = 18.66
const GRADIENT_STEPS = 16
const COLOR_IN_GRADIENT = /rgba?\([^()]*\)/g
/** A picture, or a gradient that the browser mixes in another colour space than sRGB. */
const UNKNOWN_IMAGE = /url\(|image-set\(|cross-fade\(|element\(|\bin |(?:lab|lch|color)\(/
/** An inset shadow of this many pixels can reach the text. A thin one is a border. */
const DEEP_INSET_PX = 8
const PAINTED = new Set(['canvas', 'svg', 'img', 'picture', 'video', 'iframe', 'object', 'embed'])
const CUTS = new Set(['hidden', 'clip'])
const NO_TEXT = new Set(['style', 'script', 'template', 'select', 'textarea', ...PAINTED])

/**
 * One possible ground of a text. `color` is the ground before the opacity of the elements around it. A colour `c` that
 * is painted there shows as `shift + scale * c`.
 */
interface Ground { color: Rgb, shift: Rgb, scale: number }

interface State {
  grounds: Ground[]
  /** The area that the elements around it cut for good. A text outside it is never seen. */
  clip: Box
  /** The area that shows without scrolling, inside `clip`. */
  view: Box
  tile?: string
  part?: string
  /** False below something that has no single colour, for example a picture or a blend mode. */
  known: boolean
}

interface Painter { element: Element, box: Box }

function over(front: Rgba, back: Rgb): Rgb {
  return [0, 1, 2].map(i => front[i]! * front[3] + back[i]! * (1 - front[3])) as Rgb
}

function shown(ground: Ground, color: Rgb): Rgb {
  return color.map((value, i) => ground.shift[i]! + ground.scale * value) as Rgb
}

function luminance(color: Rgb): number {
  const [r, g, b] = color.map(value => value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4)
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}

function contrastOf(one: Rgb, two: Rgb): number {
  const [a, b] = [luminance(one), luminance(two)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function write(color: Rgb): string {
  return `rgb(${color.map(value => Math.round(value)).join(', ')})`
}

/** Reads any CSS colour: the browser paints it over black and over white, and the two pixels give its channels and alpha. */
function colorReader(): ((value: string) => Rgba | undefined) | undefined {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context)
    return undefined
  const known = new Map<string, Rgba | undefined>()
  const paint = (ground: string, value: string) => {
    context.fillStyle = ground
    context.fillRect(0, 0, 1, 1)
    context.fillStyle = value
    context.fillRect(0, 0, 1, 1)
    return context.getImageData(0, 0, 1, 1).data
  }
  const read = (value: string): Rgba | undefined => {
    // An unreadable value leaves fillStyle unchanged, so two start values give two answers.
    context.fillStyle = '#000000'
    context.fillStyle = value
    const first = context.fillStyle
    context.fillStyle = '#ffffff'
    context.fillStyle = value
    if (first !== context.fillStyle)
      return undefined
    const [black, white] = [paint('#000000', value), paint('#ffffff', value)]
    const alpha = 1 - (white[0]! - black[0]!) / 255
    if (alpha <= 0)
      return [0, 0, 0, 0]
    return [...[0, 1, 2].map(i => Math.min(255, black[i]! / alpha)), alpha] as Rgba
  }
  return (value) => {
    if (!known.has(value))
      known.set(value, read(value))
    return known.get(value)
  }
}

/**
 * The colours between two colours of a gradient. They can be darker than both: between red and green lies a dark brown.
 * The browser mixes the sRGB values, with the alpha already applied, so a step between the two results is exact.
 */
function between(from: Rgb, to: Rgb): Rgb[] {
  return Array.from({ length: GRADIENT_STEPS + 1 }, (_, step) => from.map((value, i) => value + (to[i]! - value) * step / GRADIENT_STEPS) as Rgb)
}

/** Only the darkest and the lightest ground count: a text that fails on both fails on every ground between them. */
function extremes(grounds: Ground[]): Ground[] {
  if (grounds.length < 3)
    return grounds
  const sorted = [...grounds].sort((a, b) => luminance(shown(a, a.color)) - luminance(shown(b, b.color)))
  return [sorted[0]!, sorted.at(-1)!]
}

function hasDeepInset(shadow: string): boolean {
  return shadow.split(/,(?![^(]*\))/).some(layer => layer.includes('inset')
    && (layer.match(/[\d.]+px/g) ?? []).reduce((sum, length) => sum + Number.parseFloat(length), 0) > DEEP_INSET_PX)
}

function meet(a: Box, b: Box): Box {
  return { left: Math.max(a.left, b.left), top: Math.max(a.top, b.top), right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) }
}

function visible(box: Box): boolean {
  return box.right - box.left > 1 && box.bottom - box.top > 1
}

function childrenOf(element: Element): Iterable<Node> {
  if (element.shadowRoot)
    return element.shadowRoot.childNodes
  if (element instanceof HTMLSlotElement) {
    const assigned = element.assignedNodes()
    return assigned.length ? assigned : element.childNodes
  }
  return element.childNodes
}

/**
 * The texts below `target` whose contrast is under the limit: 4.5, or 3 for large text. `background` is the opaque
 * colour behind `target`. One finding stands for all texts of a tile part with the same colours, worst ratio first.
 */
export function measureContrast(target: Element, background: string): ContrastFinding[] {
  const readColor = colorReader()
  const base = readColor?.(background)
  if (!readColor || !base || base[3] < 1)
    return []

  const painters: Painter[] = []
  const texts: { element: Element, box: Box, finding: ContrastFinding }[] = []

  /** The grounds with the background of one box on top, or undefined when the box has no single colour. */
  function lay(grounds: Ground[], style: CSSStyleDeclaration): Ground[] | undefined {
    if (style.backgroundClip.includes('text'))
      return style.backgroundImage === 'none' ? grounds : undefined
    const color = readColor!(style.backgroundColor)
    if (!color)
      return undefined
    let result = color[3] > 0 ? grounds.map(ground => ({ ...ground, color: over(color, ground.color) })) : grounds
    if (style.backgroundImage === 'none')
      return result
    if (UNKNOWN_IMAGE.test(style.backgroundImage) || style.backgroundImage.split('gradient(').length > 2)
      return undefined
    const stops = (style.backgroundImage.match(COLOR_IN_GRADIENT) ?? []).map(readColor!)
    if (!stops.length || stops.includes(undefined))
      return undefined
    const everywhere = /^(?:auto|cover|100%(?: 100%)?)$/.test(style.backgroundSize)
      && (style.backgroundRepeat === 'repeat' || /^0(?:%|px) 0(?:%|px)$/.test(style.backgroundPosition))
    const mixed = result.flatMap((ground) => {
      const colors = stops.map(stop => over(stop!, ground.color))
      return colors.flatMap((color, i) => i ? between(colors[i - 1]!, color) : [color]).map(color => ({ ...ground, color }))
    })
    result = [...everywhere ? [] : result, ...mixed]
    return extremes(result)
  }

  function enter(element: Element, style: CSSStyleDeclaration, box: Box, state: State): State {
    const next = { ...state }
    if (element instanceof HTMLElement && element.matches('.frame[data-tile-id]')) {
      next.tile = element.dataset.tileId
      next.part = undefined
    }
    next.part = element.getAttribute('part')?.match(PART_NAME)?.[1] ?? next.part
    const moves = style.transitionDuration !== '0s' || style.animationName !== 'none'
    if (style.mixBlendMode !== 'normal' || style.filter !== 'none' || style.clipPath !== 'none' || hasDeepInset(style.boxShadow)
      || (moves && element.getAnimations().some(animation => animation.playState === 'running')))
      next.known = false
    const opacity = Number(style.opacity)
    if (opacity < 1) {
      next.grounds = next.grounds.map(({ color, shift, scale }) => ({
        color,
        shift: shift.map((value, i) => value + scale * (1 - opacity) * color[i]!) as Rgb,
        scale: scale * opacity,
      }))
    }
    let grounds = lay(next.grounds, style)
    // A pseudo-element can lie under the text or beside it, so its ground is one more possible ground.
    for (const name of ['::before', '::after']) {
      const pseudo = getComputedStyle(element, name)
      if (!grounds || pseudo.content === 'none' || pseudo.content === 'normal' || pseudo.display === 'none' || Number(pseudo.opacity) === 0)
        continue
      const covered = lay(grounds, pseudo)
      grounds = covered && extremes(covered === grounds ? grounds : [...grounds, ...covered])
    }
    next.known &&= grounds !== undefined
    next.grounds = grounds ?? next.grounds
    const color = readColor!(style.backgroundColor)
    if (visible(meet(box, state.view)) && (PAINTED.has(element.localName) || style.backgroundImage !== 'none' || (color && color[3] > 0)))
      painters.push({ element, box: meet(box, state.view) })
    if (style.overflowX !== 'visible' || style.overflowY !== 'visible') {
      next.view = meet(next.view, box)
      // The reader reaches the rest of a scroll area, so only an area that cannot scroll cuts its texts.
      next.clip = meet(next.clip, {
        left: CUTS.has(style.overflowX) ? box.left : -Infinity,
        right: CUTS.has(style.overflowX) ? box.right : Infinity,
        top: CUTS.has(style.overflowY) ? box.top : -Infinity,
        bottom: CUTS.has(style.overflowY) ? box.bottom : Infinity,
      })
    }
    return next
  }

  function measure(node: Text, element: Element, style: CSSStyleDeclaration, state: State): void {
    const text = node.data.replace(/[\s\p{Cc}]+/gu, ' ').trim()
    if (!state.known || !/[\p{L}\p{N}]/u.test(text) || style.visibility !== 'visible' || style.textShadow !== 'none' || state.grounds.some(ground => ground.scale < 0.05))
      return
    const range = document.createRange()
    range.selectNodeContents(node)
    const box = meet(range.getBoundingClientRect(), state.clip)
    const color = readColor!(style.webkitTextFillColor || style.color)
    if (!visible(box) || !color || color[3] === 0)
      return
    const size = Number.parseFloat(style.fontSize)
    const limit = size >= LARGE_PX || (size >= LARGE_BOLD_PX && Number(style.fontWeight) >= 700) ? 3 : 4.5
    const best = state.grounds
      .map((ground) => {
        const [front, back] = [shown(ground, over(color, ground.color)), shown(ground, ground.color)]
        return { front, back, ratio: contrastOf(front, back) }
      })
      .sort((a, b) => b.ratio - a.ratio)[0]!
    if (best.ratio >= limit)
      return
    texts.push({
      element,
      box,
      finding: {
        ...(state.tile ? { tile: state.tile } : {}),
        ...(state.tile && state.part ? { part: state.part } : {}),
        text: [...text].slice(0, MAX_SAMPLE).join(''),
        // A value just below the limit stays below it: 4.498 is 4.49 and not 4.5.
        ratio: Math.min(Math.round(best.ratio * 100) / 100, limit - 0.01),
        limit,
        color: write(best.front),
        background: write(best.back),
      },
    })
  }

  function walk(element: Element, state: State): void {
    const style = getComputedStyle(element)
    if (style.display === 'none' || element.matches(':disabled, [aria-disabled="true"], [data-inspect-bar], [data-inspect-text]'))
      return
    // An element without a box of its own passes its state to its children.
    const next = style.display === 'contents' ? state : enter(element, style, element.getBoundingClientRect(), state)
    if (NO_TEXT.has(element.localName))
      return
    for (const child of childrenOf(element)) {
      if (child.nodeType === Node.ELEMENT_NODE)
        walk(child as Element, next)
      else if (child.nodeType === Node.TEXT_NODE)
        measure(child as Text, element, style, next)
    }
  }

  const everything = { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity }
  walk(target, { grounds: [{ color: [base[0], base[1], base[2]], shift: [0, 0, 0], scale: 1 }], clip: everything, view: everything, known: true })

  const found = new Map<string, ContrastFinding>()
  for (const { element, box, finding } of texts) {
    const [x, y] = [(box.left + box.right) / 2, (box.top + box.bottom) / 2]
    const covered = painters.some(({ element: other, box: area }) =>
      x >= area.left && x <= area.right && y >= area.top && y <= area.bottom && !holds(other, element))
    if (covered)
      continue
    const key = [finding.tile, finding.part, finding.color, finding.background, finding.limit].join('|')
    if (!found.has(key))
      found.set(key, finding)
  }
  return [...found.values()].sort((a, b) => a.ratio / a.limit - b.ratio / b.limit).slice(0, MAX_FINDINGS)
}

/** True when `outer` is `inner` or an ancestor of it in the composed tree. */
function holds(outer: Element, inner: Element): boolean {
  for (let node: Element | null = inner; node; node = node.assignedSlot ?? node.parentElement ?? ((node.getRootNode() as ShadowRoot).host ?? null)) {
    if (node === outer)
      return true
  }
  return false
}
