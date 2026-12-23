<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# KickSide Work

Track tasks on boards that people and agents share.

- **Boards** hold tasks, bugs, stories, requests or whatever types you set up.
- **Steps** say how a task moves, for example from *To Do* to *Done*, and what it needs before it can move.
- **Links** show what blocks what. A blocked task cannot be finished while its blocker is open.
- **Approvals** hold a task until the right person agrees.
- **Automated steps** start a workflow when a task arrives and move it on when the workflow passes.
- **Every change is recorded**, with who made it and when.

This module keeps the boards. To see and use them on a screen, install `kickside/work-kanban`; to configure boards in **System → Work**, install `kickside/work-admin`.

## Install

1. Open **System → Modules** in KickSide.
2. Install `kickside/work`, `kickside/work-kanban`, and `kickside/work-admin`.
3. In **System → Security**, give **Work** access to the people who use boards.

## First steps

1. Open **Kanban** in the menu.
2. Create a board, name it and accept the suggested key, such as `SHOP`.
3. Choose **Create issue** and add your first task.

To let an agent work on a board, give it the **Work** capability and share the board with it. The read-only variant lets it look without changing anything.

## More

[KickSide Work](https://github.com/kicksideai/components/tree/main/work) · [Developing this module](https://github.com/kicksideai/components/tree/main/work)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/LICENSE.md) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
