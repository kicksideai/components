// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * The largest and the smallest of any count of numbers. `Math.max(...values)` puts each value on the stack, so it fails from
 * about 120,000 values on. Data that a tile reads can have more.
 */
export function largest(values: Iterable<number>, start = -Infinity): number {
  let most = start
  for (const value of values)
    most = Math.max(most, value)
  return most
}

export function smallest(values: Iterable<number>, start = Infinity): number {
  let least = start
  for (const value of values)
    least = Math.min(least, value)
  return least
}
