# Browser verification

Use Node 22 with Playwright and Chromium. Set PLAYWRIGHT_MODULE to an absolute Playwright module path when installed outside this project. CHROME_BIN optionally selects an installed Chrome executable.

- Run `node test/live/hosts.mjs` for the synthetic editor and tax dialog. Add `--serve` for an interactive loopback demo.
- Run `node test/live/verify.mjs` against a disposable local installation with Forms, Forms Admin, Forms Public, Inbox, Workflows, a published test workflow, and a dedicated public loopback listener. Set FORMS_HOST to the workspace origin, FORMS_EMAIL and FORMS_PASSWORD to test operator credentials. The test creates forms, invitations, attachments and Inbox items that remain in that installation.
- Set FORMS_TEST_WORKFLOW only for a disposable workflow with no external effects. This also creates an enabled Data Sync, sends one record to that workflow and verifies the receipt in its run history. Use the Automations page to manage the resulting route. The flow must accept the Forms source payload.
