# Contributing to KickSide Components

Follow the [organization contribution guide](https://github.com/kicksideai/.github/blob/main/CONTRIBUTING.md),
[Code of Conduct](https://github.com/kicksideai/.github/blob/main/CODE_OF_CONDUCT.md), and
[CLA](https://github.com/kicksideai/.github/blob/main/CLA.md). The CLA check on your pull
request explains how to sign.

## Development and testing

Install Wippy, Node.js 22, npm, and Make (all repository scripts are pure
Node.js `.mjs` and Lua; `0 .py` files). Read the
[canonical module handbook](https://github.com/kicksideai/docs/blob/main/building-modules/canonical-handbook.md).
From the repository root:

```sh
make -C dashboard build
make -C dashboard lint
make -C dashboard test
make -C research build
make -C research lint
make -C research test
```

Run the targets for the module you change. Research's test target includes
architecture checks, backend tests, and UI tests. Root `make test` covers backend
harnesses only; use the module targets for the complete checks. Keep regenerated
tracked `static/` bundles with their `ui/` source. Consult each harness for its
database profiles and exercise PostgreSQL when relevant to persistence changes.

### PIM and Work upgrades

PIM 0.2.2 and Work 0.1.64 are the first supported installation baselines.
Keep released migrations intact. Add a forward migration when existing data or
schema needs to change. For subsequent releases, verify both a fresh install
and an in-place update from a populated supported release on SQLite and
PostgreSQL. Install the published package before populating the upgrade fixture.
After updating, exercise the same records through the module, including pending
work where applicable.

## Pull requests

Create a focused branch and submit a GitHub pull request to this repository.
Use a commit subject such as
`docs: clarify setup` or `fix: handle an empty result`. Explain the behavior and
validation in the PR; include relevant commands and outcomes. Maintainers review
and merge GitHub pull requests after the required checks and CLA confirmation.
