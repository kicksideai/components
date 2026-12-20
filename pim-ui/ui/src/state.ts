// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Product editor state helpers: where an edited value lives and how a typed
// JSON object field is read.

// coordinateKey names one value: the attribute and the members of the scoped
// dimensions it varies by, so edits in different contexts stay apart.
export function coordinateKey(code: string, scope: string[], context: Record<string, string>): string {
  return code + '|' + JSON.stringify(Object.fromEntries([...scope].sort().map(d => [d, context[d] ?? '*'])))
}

export function parseRecord(text: string): Record<string, unknown> {
  const value: unknown = JSON.parse(text)
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Enter a JSON object.')
  return value as Record<string, unknown>
}
