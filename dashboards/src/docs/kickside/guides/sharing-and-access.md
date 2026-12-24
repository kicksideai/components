<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Sharing and access

In Kickside, a new dashboard is private to the user who made it. The creator can share it with users or groups, and can delete it. Other users do not see the page in the navigation. Every page endpoint of the core answers as for a missing page when the caller has no access. A plain Wippy app without this plugin keeps the core default.

## Who sees what

- The plugin sets `kickside.dashboards:page_access_binding` to `kickside.dashboards:page_access_kickside`. The binding implements the core contract `kickside.dashboards:page_access`.
- Each page has one Kickside component of the closed kind `kickside.dashboards:dashboard`. The component holds the owner and the grants of the Share dialog. The page itself stays in `kickside/dashboards`. A new page with an old id starts private again.
- A page with a component: viewing needs READ and editing needs WRITE on the component.
- A page with no component and a creator: only the creator may view and edit.
- A page with no component and no creator (made before the access contract): viewing follows the static `view` right on the page entry, and editing follows `dashboards.publish`.
- There is no administrator rule. A user with `dashboards.publish` or an administrator group cannot open a private page. To recover a page, an administrator adopts its component with `component.adopt`.
- A failed check, an unknown action or a missing actor gives no access. A service principal never owns a page.
- After each publish, the core calls the binding, and the binding makes the component of a new page for its creator. A failure becomes a warning, and Share repairs it.

## Create, Share and Delete

- **Header.** The header of the page shows Share and Delete when the caller may use them. A reader sees neither. A failed load of the actions leaves Refresh alone.
- **Share.** Share opens the Kickside Share dialog (`kickside-share`) for the component. A share gives access to the page, not to its data. The tile sources still check the data rights of each viewer. Share also repairs a missing component of the creator.
- **Claim a page made before the access contract.** Such a page has no creator. A caller who can view it and holds the claim permission `dashboards.claim` can claim it through Share, after a confirmation. Kickside administrators hold that permission. No member policy gives it. A claim makes the caller the owner and ends the old audience of the page. From then on, only the grants decide.
- **Delete.** Delete asks for confirmation and starts the Kickside deletion of the component. A page that is already gone counts as success, so a retry is safe. The header Delete needs READ and DELETE on the component.
- **Create.** A member creates a dashboard through the permission `dashboards.create` on `kickside.dashboards:dashboards`. The member rights of the plugin give it.

The page endpoints are `GET /api/v1/kickside-dashboards/pages/{id}/actions`, `POST .../share` and `DELETE .../{id}`. `{id}` is the page id without the namespace. They need the `api_router` requirement, which defaults to `the host API router (`api_router`)`. A lookup failure before access is known answers as for a missing page (404).

## Member rights

The plugin gives its member rights to the group in `kickside.dashboards.security:user_security_scope`. The default is `kickside.security.groups:members`. The rights let a member:

- read the plugin and core entries that a page needs, but not the page entries themselves, because an entry shows the title and route of a page, also of a private page;
- call the functions of the core and of the plugin that a member needs;
- use the page endpoints of the core and of this plugin;
- create a dashboard.

The navigation lists only the pages that the viewer may open.

## Limits

- A grantee with DELETE and no READ does not see the page, so the header offers no Delete. The Kickside deletion itself still accepts DELETE alone.
- A member who publishes cannot see page entries of other members in the registry. The route check of a publish reads the registry as the member, so it misses hand-written `view.page` entries that the member cannot read. The route check against stored pages is complete.
- An administrator view of private pages and bulk sharing are not available.
