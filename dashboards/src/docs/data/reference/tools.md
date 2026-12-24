<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Agent tools

Both tools run as the signed-in user. They need the policy `kickside.dashboards.data:reader`. See [use the agent tools](../guides/agent-tools.md) to give them to an agent.

## ListDataSources

Lists the sources that the user can use.

- It gives up to 50 targets for each source. When a source has more, `targets_note` says so and asks for a search with `query`.
- An optional `query` text is matched against the title, the description and the id of a source, and against the title, the description and the id of each target, such as a table. A source whose own text does not match shows only its matching targets. The targets that match come first, so the limit of 50 does not hide them.
- ListDataSources calls `list` of every source each time, also when the source does not match the `query`.
- A source whose `list` is denied or fails stays in the answer with no targets and `targets_error` set to `denied` or `failed`. The error text of the source is never shown.
- A source can return in `unavailable` the readers that gave no targets. `targets_error` is then `partial`. `targets_note` names up to 10 readers that did not answer and up to 10 readers that the user has no access to, and gives the number of the others.
- For a source with `targets_error` set to `failed` or `partial`, `targets_note` tells the agent not to say that a target does not exist, to call ListDataSources once more, and to tell the user when targets are still missing.
- With a `query`, a source with `targets_error` set to `failed` or `partial` stays in the answer also when it does not match. A source with `denied` stays only when it matches.
- For the source `http`, the user gives the address. It has no list of targets.

## DescribeSource

Describes one source and one target.

- It returns the columns, the change mode and up to 20 sample rows.
- The change mode is `signal` when change notices are enabled, the target gives valid notice keys, and every notice reader has a declaration in its own namespace. Otherwise it is `version` when the source has a version function, and `none` when it has not.
- It passes on the `warnings` of the source. See [the source http](http-source.md) for the warning about keys in an address.
- When a read fails, it shows one fixed sentence for each cause that the builder can change, cut to 300 characters, with the code. Every other error keeps the fixed text. A viewer of a page always sees the fixed text. See [troubleshooting](../troubleshooting.md).
- A source that refuses a wrong query gives kind `invalid` and the code `invalid_query` with one safe sentence. DescribeSource shows that sentence.

Both tools keep the kind and the code of a source error and use a generic message for the rest.
