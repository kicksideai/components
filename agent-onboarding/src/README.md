<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# kickside/agent-onboarding

First-agent creation for every authenticated user who owns no agent, offered
once they can create one: they may create agents and a model works.

Install the module in a KickSide host with `wippy add kickside/agent-onboarding`
and `wippy install`. Bind the host resources declared in
[host-parameters.json](https://github.com/kicksideai/components/blob/main/agent-onboarding/host-parameters.json). The host supplies
the generic splash eligibility and navigation contract.

The platform setup wizard runs first for administrators. The personal prompt
preselects **All Capabilities** and the standard agent defaults available in
the installed public capability catalog.
The user supplies an agent name, adjusts those capabilities, and optionally
chooses a model. Creation uses the agents module under
the current user's identity and opens the agent's chat. Owned agents suppress
the prompt; shared agents do not. Completion and dismissal persist per user.

## Development

Wippy 0.3.47a, Node.js 22, npm, Make, and Python 3 supply the validation tools.
Run `make setup`, `make test`, `make typecheck`, `make build`, and `make lint`
in this directory. PostgreSQL uses the harness's `postgres`
profile and `vars.pg_database`; create a scratch database and drop it after
the gate. SQLite uses an in-memory database.

Commit regenerated `static/` assets with `ui/` changes. Releases use the
repository Release Please configuration.

## License

[KickSide Community License 1.0](https://github.com/kicksideai/components/blob/main/agent-onboarding/LICENSE).

### Host requirements

Bind these exact requirement IDs through the module’s dependency declaration
or Hub plan.

| Requirement | Required host binding |
| --- | --- |
| [`kickside.agent_onboarding:ui_server`](https://github.com/kicksideai/components/blob/main/agent-onboarding/src/_index.yaml) | `app:gateway` |
