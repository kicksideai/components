// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
const semanticColors = [
  '--p-primary-color',
  '--p-accent-color',
  '--p-info-color',
  '--p-success-color',
  '--p-warn-color',
  '--p-help-color',
  '--p-primary-active-color',
  '--p-accent-active-color',
] as const

// The probe inherits its parent's hex colour when a token makes this declaration invalid.
export function seriesColor(index: number, fallback: string): string {
  const slot = index + 1
  const color = `var(--dash-chart-${slot}, var(--wippy-chart-${slot}, var(${semanticColors[index]}, ${fallback})))`
  return index === 0 ? `var(--dash-chart-accent, var(--dash-hero-accent, ${color}))` : color
}
