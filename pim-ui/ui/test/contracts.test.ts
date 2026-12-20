// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { parse } from 'yaml'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('../../', import.meta.url))
const read = (path: string) => parse(readFileSync(resolve(root, path), 'utf8'))

it('declares the product page and its navigation as the only views', () => {
  const registry = read('src/_index.yaml')
  const views = registry.entries.filter((entry: { meta?: { type?: string } }) => entry.meta?.type === 'view.component')
  expect(views.map((entry: { name: string }) => entry.name)).toEqual(['page'])
  expect(views[0].meta).toMatchObject({ tag_name: 'kickside-pim', entry_point: 'index.js', announced: true, auto_register: true })
  expect(views[0].props.properties.route).toHaveProperty('description')
  const nav = registry.entries.find((entry: { name: string }) => entry.name === 'nav')
  expect(nav).toMatchObject({ meta: { type: 'ui.nav_item', path: '/pim', component_tag: 'kickside-pim' } })
  expect(registry.entries.some((entry: { meta?: { type?: string } }) => entry.meta?.type === 'ui.settings_tab')).toBe(false)
})

it('grants members exact discovery and asset access through the host scope', () => {
  const security = read('src/security/_index.yaml')
  const policy = (name: string) => security.entries.find((entry: { name: string }) => entry.name === name)
  expect(policy('module_access').policy).toMatchObject({ resources: ['kickside.pim.ui:page', 'kickside.pim.ui:nav'], actions: ['registry.get', 'registry.find'] })
  expect(policy('member_endpoints').policy).toMatchObject({ resources: ['kickside.pim.ui:page', 'kickside.pim.ui:ui_static'], actions: 'access' })
  expect(policy('user_security_scope').default).toBe('kickside.security.groups:members')
})
