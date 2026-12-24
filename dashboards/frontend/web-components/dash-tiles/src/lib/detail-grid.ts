// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/** The space between two details of a number card, in px. */
const GAP = 12
/** The least width of a detail: three of them stand in one row from a card of about 420 px on. Two need less in a small card. */
const LEAST = 110
const LEAST_OF_TWO = { hero: 132, other: 80 }

/** The least and the most size of a number in the details of a wide lead card, in px. */
const WIDE_SIZE = { least: 20, most: 28 }

/** The width of a number in ems, a little wide. */
const ems = (text: string) => [...text].reduce((sum, glyph) => sum + (/[\s.,:%]/.test(glyph) ? 0.3 : 0.62), 0)

/** The numbers of columns that leave no detail alone in the last row, the most first. */
function columnCounts(count: number): number[] {
  return Array.from({ length: count - 1 }, (_, i) => count - i)
    .filter(columns => count % columns === 0 || (count % columns === columns - 1 && columns > 2))
}

/**
 * The columns of the details as CSS, because the width of the card is known only there. `track` is the least width of a
 * grid track: the share of the most columns that fit, else the full width. `basis` is 100% in a grid, where the label
 * stands above its number, and 0 in one column, where both share a line. `size` is the largest size at which all numbers
 * fit side by side. 100cqi is the width of the details.
 */
export function detailGrid(values: string[], hero: boolean): { track: string, basis: string, size: string } {
  const font = values.length > 2 ? (hero ? 24 : 18) : hero ? 30 : 18
  const widest = Math.max(1, ...values.map(ems))
  const longest = Math.ceil(widest * font)
  const count = Math.max(1, values.length)
  const size = `clamp(${WIDE_SIZE.least}px, calc((100cqi - ${(count - 1) * GAP}px) / ${(count * widest).toFixed(2)}), ${WIDE_SIZE.most}px)`
  const steps = columnCounts(values.length).map((columns) => {
    const least = Math.max(longest, columns > 2 ? LEAST : hero ? LEAST_OF_TWO.hero : LEAST_OF_TWO.other)
    // A tenth of a pixel less, so that the rounding of the browser never drops a column.
    return { from: columns * least + (columns - 1) * GAP, share: `calc((100cqi - ${(columns - 1) * GAP}px) / ${columns} - 0.1px)` }
  })
  // A step counts only below the width from which the step before it fits.
  const below = (from: number, width: string) => `min(${width}, max(0px, (${from}px - 100cqi) * 999))`
  const track = steps.map(({ share }, i) => i === 0 ? share : below(steps[i - 1]?.from ?? 0, share))
  const last = steps[steps.length - 1]
  if (!last)
    return { track: '100cqi', basis: '0px', size }
  return { track: `max(${[...track, below(last.from, '100cqi')].join(', ')})`, basis: `min(100%, max(0px, (100cqi - ${last.from - 0.5}px) * 999))`, size }
}
