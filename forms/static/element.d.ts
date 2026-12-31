// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { Definition, Draft, Context, EditSession, Flags, Issue, Path } from './core.js'
export function registerControl(key: string, tag: string): void
// The element builds the whole request, and send transmits it unchanged. An
// attachment arrives as FormData.
export type Send = (
  body: { action: 'submit'; request: string; answers: Draft } | FormData,
) => Promise<{
  error?: string
  details?: { issue?: Issue }
  receipt?: string
  ending?: string
  score?: number
  file?: string
  uncertain?: boolean
}>
export class FormElement extends HTMLElement {
  session: EditSession
  readonly canClose: boolean
  readonly definition: Definition
  mount(
    definition: Definition,
    options: {
      values?: Draft
      request?: string
      // What names the form to its server: its id, its revision, an invitation.
      body?: Record<string, string | number>
      initialSection?: string
      step?: (id: string) => void
      context?: Context
      flags?: Flags
      singleSection?: boolean
      actionLabel?: string
    } & (
      { send: Send } | { action: (session: EditSession, view: FormElement) => Promise<void>; send?: Send }
    ),
  ): void
  selectSection(id: string): void
  issue(error: Issue): void
  focusPath(path: Path): void
  draw(): void
  submit(): Promise<void>
  message(text: string, action?: { label: string; run: () => void }): void
}
declare global {
  interface HTMLElementTagNameMap {
    'kickside-form': FormElement
  }
}
