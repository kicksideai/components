<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Docker for KickSide

One Docker workspace in the KickSide shell for inspecting and operating explicitly configured engines. See [installation and roles](src/README.md). This plugin uses the Userspace Docker HTTP client, also used by the Userspace Docker service. It does not start that service or take ownership of its reconciliation database.

## Development

Use Node 22, npm 10 and Wippy. Run `make verify` from this folder. It materializes the locked UI Kit, installs browser dependencies, builds the lazy web component, checks types, resolves the client, lints Lua, runs the tests and packs the plugin. Commit the generated static bundle. The test harness does not require access to Docker or a database.

## Release checks

1. Install in a disposable KickSide host with the authenticated API router, UI server and a dedicated test engine.
2. Sign in as a standard Member. The Docker entry must be absent. Assign a custom role with only View Docker and verify inventory, with no lifecycle, log, resource management or execution controls.
3. Grant each additional permission separately. Confirm its controls appear and other operations remain unavailable. Remove View Docker and check that the workspace disappears.
4. On a disposable workload check the stats, logs, stop and start actions and verify resulting inventory. Test an unreachable engine and a failed two-service deployment. Confirm only newly created resources are rolled back.
5. Publish a loopback TCP port on a temporary two-service stack. Check the engine sees an empty object for each exposed TCP port. Repeat with an occupied port and verify a useful conflict message and complete rollback.
6. In light and dark mode at 390, 768 and 1440 px, test a long engine name, an empty inventory and a failed refresh. Verify Tab stays inside the drawer, Escape closes only the topmost dialog and focus returns to the opener. Confirm Inspect omits private fields and log refresh stops when the tab closes.
7. Verify the shell loads the entry and one deferred App chunk. The entry owns the wrapper. A split shared runtime adds an eager request. The bundle test also prevents the lazy implementation from importing the entry a second time.
