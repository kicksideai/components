<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Contributing to PIM administration

Follow the [KickSide contribution guide](https://github.com/kicksideai/.github/blob/main/CONTRIBUTING.md). Install Wippy, Node.js, Make and Docker Compose.

```sh
make setup lint strict check build typecheck test-ui test
make postgres-up
make test-pg
make postgres-down
```

Exercise the public contracts in the harness and run both database engines for changes to persistence or authorization. Build and commit the served static artifacts when the UI changes.
