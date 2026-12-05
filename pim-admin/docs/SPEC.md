<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# PIM administration specification

**System → Catalogs** mounts `kickside-pim-admin`. It lists catalogs the caller can administer and opens `kickside-pim-catalog-settings` inside the selected catalog pane. The settings element also accepts a catalog ID and section from the host.

The catalog settings draft covers definitions, form layout and plugin configuration. Review sends the proposed declaration to PIM for validation. Apply sends the reviewed declaration and its expected schema generation. Term edits and active plugin configuration use their own PIM commands.

The schema response supplies `can_edit_schema` for the signed-in caller and catalog. Form layout and declaration editing require that capability. Install the PIM backend that supplies it before updating PIM Admin. Settings stay readable when an older backend omits the field. Catalog sharing, principal labels and vocabulary term writes keep their respective access checks.

The host supplies an authenticated API router and static server. Module access controls discovery and helper endpoint access. Each helper verifies catalog READ and ADMIN before reading inherited policy defaults or resolving principal labels.

See [setup and conventions](../README.md) for required host bindings, artifact packaging and the SQLite and PostgreSQL harnesses.
