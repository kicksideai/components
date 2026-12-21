<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Mailbox

`kickside/mailbox` reads the mailboxes that people connect. It stores no mail:
every search and read goes to the mail service. A driver module connects a
service and implements `kickside.mailbox:driver`.

## Write a driver

1. Declare a `contract.binding` with `meta.provider` equal to the provider of
   your connections and `context_required: [component_id]`.
2. Map the seven methods: `describe`, `list_folders`, `search`, `get_messages`,
   `get_thread`, `get_attachment` and `changes`. Their schemas are in
   `src/_index.yaml`, the Lua types in `src/types.lua`.
3. In every method open the connection of `component_id` with READ access under
   the caller. Accept `deadline` and give it to each request.
4. Return `(value, err)`. Put one of `types.CODES` into `details.code` of the
   error. Refuse a search field the service cannot search with
   `unsupported_query` and name it in `details.field`.
5. Leave the seen flag as it is when a message is read, and fetch no link or
   remote image.
6. Run the cases of `kickside.mailbox.testing:driver_suite` in your tests. Load
   `driver_suite.samples()` into the inbox of your test service, then register
   one `test.it` for each entry of `driver_suite.cases(spec)`.

`test/src/example` is a complete driver held in memory.

## Develop

`make setup lint typecheck check test structure` runs the checks on SQLite,
`make test-pg` the tests on PostgreSQL.
