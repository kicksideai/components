<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Page access

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

A host app can decide who may create, view, edit and remove each dashboard page. It binds its own rules to the contract `kickside.dashboards:page_access`. The core ships a default binding that keeps the static permissions of a plain Wippy app. A plain app needs no change.

## Contract

`kickside.dashboards:page_access` has two methods. Both run in the security context of the caller. `security.actor()` inside a binding is the caller. The core never calls a binding from the page service or from the broker identity.

`can({ action, page })` returns `{ allowed = boolean }`.

- `action` is `create`, `view`, `edit` or `remove`.
- `page` is the snapshot `{ page_id, entry_id, created_by, creation_id, created_at, revision }` when the page row exists. `created_by` and `creation_id` are absent for a page that was made before their migrations. For a create check of a new id, `page` is `{ page_id, entry_id }`. For a create check with no id yet, `page` is absent. For a view, edit or remove check of a page that has no row, the core does not call a host binding and answers false.
- `creation_id` names one creation of a page. A page id that is removed and created again gets a new `creation_id`. `created_at` has whole-second precision and cannot do this.

`published({ pages })` returns `{ warnings = [text, ...] }` or nothing. `pages` are the snapshots of the pages that were just committed. The core gives the hook only a snapshot whose `revision` equals the revision that the publication committed. See "The published hook".

## Default binding and requirement

The requirement `kickside.dashboards:page_access_binding` selects the binding. Its default is `kickside.dashboards:page_access_default`. It writes the id into `kickside.dashboards:page_access_config` (`meta.page_access_binding`).

The default `can` answers `view` with `security.can("view", "page:" .. entry_id)`. It answers `create`, `edit` and `remove` with `security.can("dashboards.publish", "kickside.dashboards:pages")`. The default `published` does nothing, and the core skips it.

With the default binding, a refused caller gets the answers that a plain app always gave (for example 403 on the props). One answer is new for every binding: a build collision or a build replay names a stored page only when the caller may `view` it (see "Collision, conflict and replay answers"). With a host binding, a refused caller gets the answer for a missing page on every path below.

## Rights that a host binding needs

The core calls a host binding with `contract.open` and a method call, as the caller. The caller's scope therefore needs `contract.open` on the binding id and `contract.call` on the method names `can` and `published`. A host that binds its own implementation adds these rights to the scope of its users (for example to the group that `user_security_scope` names). Without them, every check fails closed. The scope also needs the right to read the registry entry `kickside.dashboards:page_access_config`: a caller that is refused this read gets the default binding, because a plain app always behaved so. Without the right, a host binding would not apply to that caller. The core logs a warning on the first such refusal in each Lua state. The default binding needs none of this: the core runs its code in place.

## Helper

`access.can(action, page_id)` loads the snapshot, opens the configured binding and returns true or false. The helper fails closed. It answers false, with a warning that holds no page details, for each of these:

- The configuration entry is missing, its read fails, or it holds a value that is not text. (An entry with an unset or empty value selects the default binding. A read that the registry refuses for lack of the right also gives the default binding; see the rights above.)
- The binding cannot be opened, the call fails, or the answer has the wrong shape.
- The read of the page row fails. This is not the same as "no row". It answers false for every action, `create` included.

Under a host binding, `edit` and `remove` are true only when the binding also allows `view` for the same page. A caller that may change a page but may not see it gets the answer for a missing page. Otherwise the conflict, check-only and success answers of an edit would show the page. The helper asks `view` first, so a host binding does not need to repeat this rule. The default binding is not affected.

`access.published(pages)` takes `{ page_id, revision }` for each page, calls the hook and returns warning texts. An error of the hook becomes one warning. It never fails a publication.

## Gates

| Path | Check |
|---|---|
| Props (`page_view.lua`, both checks), reads (`read.lua`), actions (`actions.lua`) | `view`. The tile action permission stays a second check. |
| Live subscribe and renewal | `view`. A renewal runs a real read, so a stream re-checks access at each lease renewal. A revocation reaches an open stream at the next renewal. |
| Live unsubscribe | None. It ends only a subscription of the caller, found by its id, page, point and arguments, and it reveals nothing about the page. |
| ReadDashboardPage, polish snapshot, review, capture start | `view`. `design_editable` is the `edit` answer. |
| Capture answer (the browser posts an image) | `view`, checked again when the answer is accepted. A refusal answers as for an unknown request. |
| ChangeDashboardPage, the polish restore | `edit` |
| BuildDashboard, PreviewDataPoint, build begin, commit and abort | `create` |
| Publish | See below. |
| Remove | `remove` |

Each check runs before any answer that depends on page state.

## Publish rules

Publish runs in the caller's request, before the broker is called. With a host binding:

- No page row: the caller needs `create`, and the publication is create-only.
- A missing or invalid page id needs `create` without a page id before the core claims a key.
- A row exists and the caller may `edit`: an edit must name the revision seen by the host check. The core checks that revision after it looks for a stored answer for the key. The transaction also checks the revision before it writes.
- A row exists and the caller may not `edit`. The caller needs `create` to proceed. Without it, the core returns `403 denied`, as it does for a missing page. With it, the request is create-only and the transaction refuses an existing row as `page_exists`.
- A row exists, the caller may `edit`, and the request has no `base_revision` (or `0`): the core treats the request as create-only if the caller supplies an idempotency key and may `create` the page. A retry can get its stored answer. A new request gets `page_exists` if the page still exists. In other cases the core returns `base_revision_required` before it stores anything.
- A page staged in a build always needs `create` for its own id, with a row or without one. Staging refuses an id that exists. Build begin, commit and abort stay tied to the caller's own staging.

With the default binding, the request keeps the rules it always had. The default gives create and edit alike, so no rule changes.

## The published hook

After a successful publish or build commit, the core calls `published(pages)` in the caller's request with the committed snapshots. The response includes any hook warnings as `{ code = "publish_hook", message }`. Staging, `check_only`, dry runs, aborted builds, failed publishes, stored publish replies and agent build replays skip the hook.

The core reads each page again just before the call. It gives the hook only a snapshot whose `revision` equals the committed revision. A page that another actor changed or removed in between is left out, with one warning. A read that fails is also one warning.

A direct retry of `commit_build` with the same token can call the hook again. If a publish or commit request times out, the broker can still commit the page without a hook call.

A binding must make repeated calls safe and repair missing hook results later. Its access rules must also cover pages that the hook missed. For example, a host can use `created_by` from the page snapshot.

## Navigation

A host binding turns off the module's Web Host routes and navigation. Web Host checks only the static `view` permission on `page:<entry id>`. The host serves the dashboard URLs and shows pages through the `dashboard-page-view` component.

## Collision, conflict and replay answers

A build refusal names a stored page (its id) only when the caller may `view` it. Otherwise the answer says that another page holds the id, title or route. A replay of a committed build gives the id, route and link of a page only when the caller may still `view` it.

Limit: a title, route or id collision still tells the caller that some page exists. The core cannot hide this, because a build never replaces a page.

## Cleanup removal

`remove(id, { cleanup = { creation_id } })` is for a host that removes the page of a record that it deleted. For a page made before the `creation_id` migration, the host passes `{ cleanup = { legacy = true } }` instead. That removes only a row whose `creation_id` is NULL, so a later creation of the same id stays. The caller needs `security.can("dashboards.cleanup", "kickside.dashboards:pages")`. The `remove` access check does not run. The delete statement names `creation_id`, so only that creation is removed. An absent row, or a row with another `creation_id`, answers `{ id, removed = false }`, and a newer creation stays. The delete also drops the queued publications of the page. A publication that is queued in the same instant can lose its intent and must be repeated.

A normal removal under a host binding with no `revision` is bound to the revision that the access check read. A page that was edited or replaced after the check stays, and the answer is `{ id, removed = false, skipped = true }`.

## Changes for plain apps

These answers are stricter than before, also with the default binding:

- A build refusal names the stored page (its id) only when the caller may `view` it.
- A replay of a committed build gives the id, route and link of a page only when the caller may still `view` it. A caller that may not gets the title and a check that holds only the widths.
- The capture answer (the browser posts an image) is checked for `view` again when it is accepted. A refusal answers as for an unknown request.
