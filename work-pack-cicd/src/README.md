<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-dark.png">
  <img src="https://raw.githubusercontent.com/kicksideai/docs/main/getting-started/assets/brand/kickside-logo-light.png" alt="KickSide" width="320">
</picture>

# Release pipeline

A ready-made board that takes a software release from plan to done.

1. A release is planned and sent for review.
2. Someone other than its author approves it.
3. The build runs. If it fails, it is tried again.
4. Two checks run side by side, and the release is done when both pass.

The **Runs** tab of a release shows every build attempt with its result.

## Install

1. Install `kickside/work`, `kickside/work-kanban` and `kickside/work-pack-cicd` from **System → Modules**.
2. Create a board from the **Release pipeline** pack.
3. In **System → Work**, connect the build step to the workflow that builds your software. **System → Work** comes with `kickside/work-admin`.

Removing this module later keeps the boards you made from it, with everything on them.

## More

[KickSide Work](https://github.com/kicksideai/components/tree/main/work) · [Developing this module](https://github.com/kicksideai/components/tree/main/work-pack-cicd)

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/LICENSE.md) · [Third-party notices](https://github.com/kicksideai/components/blob/main/THIRD_PARTY_NOTICES.md)
