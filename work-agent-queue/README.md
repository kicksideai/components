<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Work Agent Queue

`kickside/work-agent-queue` ships one KickSide Work pack, `Agent Queue`, for
boards where agents or people claim tasks. It requires Work 0.1.53 or newer,
owns no tables and declares no host requirements.

Install the pack on a board from Work Admin or pass
`pack: kickside.work.agent_queue:pack` when creating the board. It adds a
`task` item type with the fields `title`, `claimant` and `claim_expires_at`
and the `agent_queue` process:

- `claim` moves a task from `queued` to `claimed` and requires `claimant` and `claim_expires_at`.
- `renew` keeps the task `claimed` and sets a later expiry.
- `release` moves a task from `claimed` to `queued` and clears the claim.
- `complete` moves a task from `claimed` to `done` and clears the claim.

Claims are fenced by the item version: a transition that carries a stale
version is refused. A timer on `claim_expires_at` releases an expired claim
back to `queued`. The claim fields change only through transitions.
