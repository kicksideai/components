<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Use the agent tools

The adapter has two tools for agents: ListDataSources and DescribeSource. An agent uses them to find a source and to test a read before it builds a tile. See [agent tools](../reference/tools.md) for what each one returns.

## Give the tools to an agent

The adapter ships a private trait with the tools and a short prompt. The trait is not public, so a host adds it to its own trait:

1. Set `build_func_id` on your trait.
2. In your build function, read the entry `kickside.dashboards.data:trait`.
3. Add `data.prompt` to the prompt that your trait gives.
4. For each id in `data.tools`, add a tool contribution `{ id = id }`.

The tools run as the signed-in user. A user needs the policy `kickside.dashboards.data:reader`. See [host policies](../reference/host-policies.md).

## What the agent does

1. ListDataSources shows the sources that the user can use, and up to 50 targets for each.
2. DescribeSource shows the columns, the change mode and up to 20 sample rows of one source and one target.
3. The agent builds a tile with the point `rows`.
4. When a preview fails, the agent calls DescribeSource again. It gives the reason in one sentence.

For the source `http`, the user gives the address. The agent tells the user to take a key out of an address that holds one, and shows any warning that DescribeSource returns.
