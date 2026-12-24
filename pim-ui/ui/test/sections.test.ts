// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { currentSection } from '../src/app/sections'

it('names the last section that has passed the line under the bar', () => {
  expect(currentSection([80, 400, 900], 100, false)).toBe(0)
  expect(currentSection([-300, 90, 590], 100, false)).toBe(1)
  expect(currentSection([-900, -420, 60], 100, false)).toBe(2)
})

it('starts with the first section and ends with the last, however short they are', () => {
  expect(currentSection([140, 400], 100, false)).toBe(0)
  expect(currentSection([-60, 500, 700], 100, true)).toBe(2)
})
