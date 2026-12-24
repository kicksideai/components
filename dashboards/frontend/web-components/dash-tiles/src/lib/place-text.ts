// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * The place of a short text at a point of a plot. All lengths are px from the left and the top edge of the plot. The text
 * stays in the plot and off the lines: it stands above its point, beside it or below it, or else at the nearest free place.
 * The answer is null when no near place is free.
 */

export interface Point { x: number, y: number }
/** A line through its points. Null breaks it. */
export type Line = Array<Point | null>
export interface Size { width: number, height: number }
export interface Place {
  /** The left edge of the text. */
  left: number
  /** The middle of its line. */
  middle: number
}

/** The radius of the point and the space beside it. */
const BESIDE = 9
/** The least space between the text and a line. A curve goes a little past the straight line between two points. */
const CLEAR = 5
const STEP = 3
/** A text that is farther away than this does not belong to its point for the eye. */
const FAR = 26

/** The free height between the text and a line where the line passes it. 0 when they touch, Infinity when it does not pass. */
function clearance({ left, middle }: Place, { width, height }: Size, line: Line): number {
  const [from, to] = [left - CLEAR, left + width + CLEAR]
  let free = Infinity
  line.forEach((point, i) => {
    if (!point)
      return
    const next = line[i + 1] ?? point
    const [a, b] = point.x <= next.x ? [point, next] : [next, point]
    if (b.x < from || a.x > to)
      return
    const at = (x: number) => b.x === a.x ? a.y : a.y + (b.y - a.y) * (Math.min(b.x, Math.max(a.x, x)) - a.x) / (b.x - a.x)
    const ends = b.x === a.x ? [a.y, b.y] : [at(from), at(to)]
    const [top, bottom] = [Math.min(...ends), Math.max(...ends)]
    free = Math.min(free, Math.max(0, top - (middle + height / 2), middle - height / 2 - bottom))
  })
  return free
}

/** Does a line run through the text, or nearer to it than a reader can tell apart? */
export function touches(place: Place, size: Size, line: Line): boolean {
  return clearance(place, size, line) < CLEAR
}

export function placeText(point: Point, size: Size, area: Size, lines: Line[]): Place | null {
  const half = size.height / 2
  const left = Math.max(0, Math.min(point.x - size.width / 2, area.width - size.width))
  const places: Place[] = [{ left, middle: point.y - half - BESIDE + 1 }, { left: point.x - BESIDE - size.width, middle: point.y }, { left: point.x + BESIDE, middle: point.y }]
  for (let away = half + BESIDE - 1; away <= FAR; away += STEP)
    places.push({ left, middle: point.y - away }, { left, middle: point.y + away })
  return places.find(place => place.left >= 0 && place.left + size.width <= area.width && place.middle - half >= 0 && place.middle + half <= area.height
    && !lines.some(line => touches(place, size, line))) ?? null
}
