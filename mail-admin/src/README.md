<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# KickSide Mail administration

Mail Admin provides the Mail template library and delivery activity under **System → Mail**. Configure the delivery service under **Settings → Integrations → Mail**.

Install this module with `kickside/mail` and `kickside/settings`. Bind `kickside.mail.admin:ui_server` to the host HTTP service that serves components. The `kickside.mail.admin.security:user_security_scope` requirement selects the member scope for the frontend.

Mail authorizes library operations against the library component’s access grants. **Administer mail delivery** grants access to delivery activity and the controls for sending a test message and resending failed mail. Install a supported driver and assign its separate administration capability to manage its credentials.
