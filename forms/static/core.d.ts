// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export type Version = string | number
export type Value = string | string[] | boolean | null
export interface Field {
  id: string
  label: string
  type:
    | 'text'
    | 'email'
    | 'textarea'
    | 'choice'
    | 'lookup'
    | 'decimal'
    | 'date'
    | 'toggle'
    | 'file'
    | 'multi'
    | 'ranking'
    | 'rating'
  required?: boolean
  control?: string
  help?: string
  max?: number
  wide?: boolean
  options?: string[]
  points?: number[]
  when?: { field: string; equals: string | boolean }
}
export interface Section {
  id: string
  title: string
  fields: Field[]
  repeated?: boolean
  when?: Field['when']
}
export interface Definition {
  title: string
  sections: Section[]
  description?: string
  layout?: 'grid' | 'stack' | 'steps'
  audience?: 'internal' | 'open' | 'invite'
  theme?: 'forest' | 'indigo' | 'paper'
  template?: 'split' | 'shell'
  placement?: string
  frame?: string
  submit?: string
  thanks?: string
  resume?: boolean
  insights?: boolean
  outcomes?: { minimum: number; message: string }[]
}
export type Draft = Record<string, { id: string; values: Record<string, Value> }[]>
export type Path = { section: string; rowId: string; field?: string }
export type Change =
  | { op: 'set'; path: Path; value: Value }
  | { op: 'unset' | 'remove'; path: Path }
  | { op: 'insert' | 'move'; path: Path; beforeRowId?: string }
export interface Context {
  expectedVersion?: Version
  recordId?: string
  definitionRev?: Version
  policyRev?: Version
}
export interface Intent extends Context {
  sessionId: string
  requestId: string
  action: string
  draftRevision: number
  changes: Change[]
}
export type Result = { requestId: string } & (
  | { outcome: 'saved'; version: Version; accepted: Path[] }
  | { outcome: 'invalid'; path?: Path; message?: string }
  | { outcome: 'conflict' | 'denied' | 'unknown' }
)
export type Flags = (
  path: Path,
) =>
  | Partial<Record<'visible' | 'enabled' | 'disabled' | 'readOnly' | 'required' | 'participates', boolean>>
  | undefined
export type Step = { name: string; section?: string; command?: boolean; when?: string }
export type Issue = Path & { message?: string }
type MaybeAsync<T> = T | Promise<T>
export interface Host {
  condition?(name: string): boolean
  execute?(intent: Intent): MaybeAsync<Result>
  check?(name: string, draft: Draft): MaybeAsync<Issue | undefined>
  message?(text: string): MaybeAsync<void>
  select?(section: string): MaybeAsync<void>
  focus?(issue: Issue): MaybeAsync<void>
}
export function initial(definition: Definition): Draft
export function activeSections(definition: Definition, draft: Draft): Section[]
export function activeFields(section: Section, values: Record<string, Value>): Field[]
export function projectAnswers(definition: Definition, draft: Draft, flags?: Flags): Draft
export function validate(
  definition: Definition,
  draft: Draft,
  sections?: Section[],
  flags?: Flags,
): Issue | undefined
export function oversized(definition: Definition, request: { answers: Draft }): Issue | { message: string } | undefined
export function answer(values: Record<string, Value>, field: string): Value | undefined
export function changes(base: Draft, draft: Draft): Change[]
export function problem(field: Field, value: Value | undefined): string
export class EditSession {
  constructor(definition: Definition, values?: Draft, context?: Context)
  definition: Definition
  context: Context
  sessionId: string
  baseline: Draft
  draft: Draft
  revision: number
  trace: { step: string; phase: string; revision?: number }[]
  pending?: Intent | null
  busy?: boolean
  conflict?: 'conflict' | 'denied' | null
  issue?: Issue | null
  readonly dirty: Change[]
  readonly canClose: boolean
  patch(change: Change): void
  reset(): void
  reconcile(values: Draft, version: Version): void
  validate(sections?: Section[], flags?: Flags): Issue | undefined
  acknowledge(result: Result): boolean
  focus(issue: Issue, host: Host): Promise<void>
  run(plan: Step[], host: Host): Promise<boolean>
}
