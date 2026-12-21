<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# Work Agent Queue

Put tasks in a queue and let agents take them, one agent per task.

An agent claims a task before it starts, so two agents never work on the same one. If an agent stops without finishing, its claim runs out and the task goes back to the queue.

## Install

1. Install `kickside/work` and `kickside/work-agent-queue` from **System → Modules**.
2. Create a board with the **Agent Queue** pack.

## First steps

1. Add a task to the board.
2. Give an agent the **Work** capability, share the board with it and ask it to take the next task.

## More

[KickSide Work](https://github.com/kicksideai/components/tree/main/work) · [Developing this module](https://github.com/kicksideai/components/tree/main/work-agent-queue)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/LICENSE.md) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
