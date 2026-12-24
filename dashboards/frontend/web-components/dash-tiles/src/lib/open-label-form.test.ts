// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { nextTick, ref } from 'vue'
import { expect, it } from 'vitest'
import { useOpenLabel } from '../use-open-label.ts'

it('moves the text of an open point to the legend when the plot has no place, and keeps it there until the state changes', async () => {
  const height = ref(200)
  const width = ref(0)
  // This plot has a place for the text only when it is low: without a memory, the key of the legend would come and go.
  const { label, inLegend } = useOpenLabel(() => height.value < 180 ? 'place' : null, () => width.value === 0 ? null : String(width.value))
  expect([label.value, inLegend.value]).toEqual([null, false])
  width.value = 300
  await nextTick()
  expect([label.value, inLegend.value]).toEqual([null, true])
  height.value = 170
  await nextTick()
  expect([label.value, inLegend.value]).toEqual([null, true])
  width.value = 400
  await nextTick()
  expect([label.value, inLegend.value]).toEqual(['place', false])
})
