// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { AttributeView, GetResult, Placement, PluginView, SchemaView } from '../types'

export const attribute: AttributeView = { id: 1, type: 'kickside.pim.types:text', form: 'text', scope: [], cardinality: 'one', index: 'none', index_contexts: [], unique: false, config: {}, width: 'full' }

export function createSchema(): SchemaView {
  return {
    access: { read: true, write: true, admin: true }, schema_generation: 1,
    declaration: { aspects: [{ namespace: 'core', attributes: [{ code: 'name', type: attribute.type }] }], scopes: [] },
    attributes: { 'core.name': { ...attribute } },
    families: { generic: { code: 'generic', owner: { 'core.name': 0 }, levels: [], item_level: 0, requirements: [] } },
    channels: {}, dimensions: [], vocabularies: {}, sources: {}, plugins: [], as_of: 0, generation: 1, rebuilding: false,
  }
}
export const schema = createSchema()

export function plugin(placements: Placement[], overrides: Partial<PluginView> = {}): PluginView {
  return { plugin: 'example.binding:plugin', installed: true, active: true, requires: [], tools: [], lifecycle: { state: 'ready' }, projections: {}, placements, ...overrides }
}

export function withPlacements(placements: Placement[], base = createSchema()): SchemaView {
  return { ...base, plugins: [plugin(placements)] }
}

export function createProduct(version = 1, value = 'Original'): GetResult {
  return { product: { product_id: 'p1', sku: 'P1', family: 'generic', level: 0, is_item: true, status: 'active', version, root_id: 'p1' }, values: { 'core.name': { state: 'provided', value } }, as_of: 1 }
}
export const product = createProduct()

export function deferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (error: Error) => void
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no })
  return { promise, resolve, reject }
}
