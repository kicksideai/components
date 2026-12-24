// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createAppRouter } from '@wippy-fe/router'
import { config } from '@wippy-fe/proxy'
import { inspectWidthFromSearch } from './inspectRoute'
import { splitLease } from './leaseRoute'
import { mountPage } from './pageMount'
import './styles.css'
import './mount.css'

/** Remove `inspect_width` from the location of the page, so that a reload does not turn the mode on again. */
function removeLocationRequest(): void {
  try {
    if (inspectWidthFromSearch(globalThis.location?.search) === null)
      return
    const url = new URL(globalThis.location.href)
    url.searchParams.delete('inspect_width')
    globalThis.history.replaceState(globalThis.history.state, '', url)
  }
  catch {
    // A page in a frame without a usable location keeps its address.
  }
}

async function main(): Promise<void> {
  const root = document.getElementById('app')
  if (!root)
    return

  // The host can pass the registry entry id instead of the page id.
  const resourceId = config.context?.resourceId ? String(config.context.resourceId) : ''
  const pageId = resourceId.slice(resourceId.lastIndexOf(':') + 1)
  const initialRoute = splitLease(config.context?.route).route || '/'
  const mount = mountPage(root, pageId, {
    route: initialRoute,
    locationWidth: inspectWidthFromSearch(globalThis.location?.search),
    onPropsAccepted({ title }) {
      if (typeof title === 'string' && title.trim() !== '')
        document.title = title
    },
    onInspectExit(route) {
      removeLocationRequest()
      void router.replace(route || '/')
    },
  })
  if (!await mount.ready)
    return

  const router = createAppRouter(
    [{ path: '/:pathMatch(.*)*', component: { render: () => null } }],
    { initialPath: initialRoute },
  )
  let starting = true
  router.afterEach(async (to) => {
    if (!starting)
      await mount.setRoute(to.fullPath)
  })
  await router.replace(initialRoute)
  starting = false
}

void main()
