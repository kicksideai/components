// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { Definition, Draft, Context, EditSession, Flags, Issue, Path } from './core.js'
export function registerControl(key: string, tag: string): void
export type Send = (body: {
  action: 'upload' | 'submit'
  request: string
  field?: string
  content?: string
  label?: string
  answers?: Draft
}) => Promise<{
  message?: string
  receipt?: string
  ending?: string
  score?: number
  file?: string
  issue?: Issue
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
  message(text: string): void
}
declare global {
  interface HTMLElementTagNameMap {
    'kickside-form': FormElement
  }
}
