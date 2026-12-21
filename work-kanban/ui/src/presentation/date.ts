// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

// A stored date or time as the board shows it everywhere; a text that is no date stays as it is.
export function dateText(value: string): string {
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T00:00:00' : value)
  return Number.isNaN(date.valueOf()) ? value : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}
