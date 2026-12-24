// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The entry of the Chromium test of the capture (capture.browser.test.ts). It exposes the real capture code to the page.
import { listenForCapture } from './capture'

;(window as unknown as { CaptureHarness: unknown }).CaptureHarness = { listenForCapture }
