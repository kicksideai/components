// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

// The issue key a person typed: a full key in any case, or a bare number for an issue of this board.
export function issueKey(text: string, prefix?: string): string | undefined {
  const typed = text.trim().toUpperCase()
  if (/^\d+$/.test(typed)) return prefix && prefix + '-' + typed
  return /^[A-Z][A-Z0-9]*-\d+$/.test(typed) ? typed : undefined
}
