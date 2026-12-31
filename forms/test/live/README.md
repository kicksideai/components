<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

# Browser verification

Use Node 22 with Playwright and Chromium. Set PLAYWRIGHT_MODULE to an absolute Playwright module path when installed outside this project. CHROME_BIN optionally selects an installed Chrome executable.

- Run `node test/live/hosts.mjs` for the synthetic editor and tax dialog. Add `--serve` for an interactive loopback demo.
- Run `node test/live/verify.mjs` against a disposable local installation with Forms, Forms Admin, Forms Public, Inbox, Workflows, a published test workflow, and a dedicated public loopback listener. Set FORMS_HOST to the workspace origin, FORMS_EMAIL and FORMS_PASSWORD to test operator credentials. The test creates forms, invitations, attachments and Inbox items that remain in that installation.
- Set FORMS_TEST_WORKFLOW only for a disposable workflow with no external effects. This also creates an enabled Data Sync, sends one record to that workflow and verifies the receipt in its run history. Use the Automations page to manage the resulting route. The input schema of its Start step is the item schema of the Form submissions source, so the platform connects the two without a transform.
- Run `node test/live/collaboration.mjs` with the same workspace credentials for two simultaneous editor sessions, remote draft creation, conflict warnings and the System navigation guard.
- The live verification includes a mobile journey with local drafts, ranking, multiple answers, branch changes, focus, scores, counters and a second browser submitting while the Responses tab is open.
- Run `node test/live/workflow.mjs` with the same workspace credentials and Workflows enabled. It creates a published workflow and a workspace form, runs the Request form block repeatedly with one request ID, submits two conditional rows in Inbox and checks the resulting response. Set FORMS_SHOTS to an existing output directory to capture the canvas, Inbox, repeated section and response.
