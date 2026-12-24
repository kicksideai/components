// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { useProps } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps } from './types'
export const useComponentProps = () => useProps<ComponentProps>()

// The core page component, and the event that asks it to refresh the board.
export const pageComponentTag = 'dashboard-page-view'
export const refreshEvent = 'dash-refresh-request'

// Namespace of the dashboard page registry entries. The core component takes the id after it.
export const pageEntryPrefix = 'kickside.dashboards.pages:'

// Endpoints of the plugin for the page header. {id} is the page id without the namespace.
export const pageApi = (pageId: string, tail = '') => `/api/v1/kickside-dashboards/pages/${encodeURIComponent(pageId)}${tail}`
// How often the page asks for the end of a deletion, in milliseconds.
export const deletePollMs = 2000
