// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// when formats a stored RFC 3339 time for the reader's locale.
export function when(at: string): string {
  const date = new Date(at)
  return Number.isNaN(date.getTime()) ? at : date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}
