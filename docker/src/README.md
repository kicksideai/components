<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Docker

Open Docker to browse the containers, Compose projects, images, volumes and networks on an engine configured by your administrator. Select a host by name, select a row for details, or filter by status and stack. Use the host menu for engine information and activity from this session.

## Configuration

Bind ui_server to the shell HTTP service and api_router to the authenticated router with endpoint firewall. Set KICKSIDE_DOCKER_HOSTS on the server to a JSON object mapping display IDs to absolute Unix socket paths, for example `{"build":"/var/run/docker.sock"}`. Restart after changes. No engine is selected by default. Configure the same set of sockets on each serving node. Socket locations must refer to the same engines on every node.

## Permissions

Assign View Docker in System to grant page discovery and read-only inventory. Add Read Docker logs for log output, Operate Docker containers for start, stop, pause, resume and restart, Manage Docker resources for creation, pulling and removal, or Execute Docker commands for one-shot commands. Additional permissions require View Docker. Grants cover all configured hosts.

Use dedicated engines. Treat resource management and command execution as privileged host administration. Logs and command results can include sensitive data. Never expose Docker sockets to untrusted users. Do not manage the engine hosting KickSide from this module.

The default private socket policy allows only `/var/run/docker.sock`. For other sockets, bind `kickside.docker:socket_policy` to a private service policy listing the approved paths under `http_client.unix_socket`. The environment mapping and transport policy must agree. Place sockets under administrator control. Remote engines require an administrator-managed local Unix socket transport.

## Operations

- Inspect reads current health, exit status, restart and resource settings from the engine. Its JSON export omits command arguments, environment variables, health logs, host paths and labels.
- Pull images before creating containers. Port mappings use comma-separated `host:container` TCP pairs, published only on loopback. A named volume can mount into the container. Avoid secrets in environment variables.
- Stacks are grouped by the Docker Compose project label. Deploy accepts a subset of Compose YAML with up to 20 services, each with an image and optional TCP port pairs. Review the service preview and check unmatched image references before deployment. Pull missing images first. Deployment creates a dedicated bridge. It does not interpret build scripts, external files, or other Compose keys. Creation failures trigger best-effort cleanup of resources created by this operation. Review inventory after any error.
- Stop containers before removal. Removal is non-forced and retains named volumes. Group actions apply only to eligible containers. Review the confirmation list.
- Logs show up to 200 recent lines. Enable five-second refresh in Logs to reload the latest snapshot while the workspace is visible. Switching tabs or closing the drawer stops refresh. The terminal runs individual commands through the container's shell. It has no persistent working directory. A timeout does not terminate the process.
- Activity shows actions from this open workspace. Server logs record actor, engine, operation and result without logging command bodies or output.
