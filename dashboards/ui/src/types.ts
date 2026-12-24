// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export interface ComponentProps {
  path?: string
  basePath?: string
  route?: string
}

// Detail of the `page-state` event of the core page component.
export interface PageState {
  pageId: string
  state: 'loading' | 'pending' | 'unavailable' | 'error' | 'ready'
  title: string
  subtitle: string
}

// Answer of GET /api/v1/kickside-dashboards/pages/{id}/actions. It says what the header may offer.
export interface PageActions {
  can_share: boolean
  can_delete: boolean
  // True for a page made before page access existed. Share then claims the page for the caller.
  claim: boolean
  deleting: boolean
  delete_failed: boolean
}
