// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The entry of the Chromium test of the polish overlay (polishRun.browser.test.ts). It exposes the real page code.
import { mountPage } from './pageMount'
import { measureContrast } from './contrast'

;(window as unknown as { PolishHarness: unknown }).PolishHarness = { mountPage, measureContrast }
