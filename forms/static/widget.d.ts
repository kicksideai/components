// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { EditSession } from './core.js'
export function bindSchemaRow(
  widget: HTMLElement,
  session: EditSession,
  section: string,
  rowId: string,
  schema: { properties: Record<string, unknown> },
): () => void
