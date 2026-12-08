<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# KickSide Mail administration

Mail Admin provides the Mail template library and delivery activity under **System → Mail**. Configure the delivery service under **Settings → Integrations → Mail**.

Install this module with a `kickside/mail` release that grants tab discovery through `access` on `kickside.mail:client`, and with `kickside/settings`. Bind `kickside.mail.admin:ui_server` to the host HTTP service that serves components. The `kickside.mail.admin.security:user_security_scope` requirement selects the member scope for the frontend.

**Edit mail library** and **Administer mail delivery** each open the Mail tab. The tab shows the library to editors and Activity to delivery administrators. Mail authorizes library operations against the library component’s access grants. Install a supported driver and assign its separate administration capability to manage its credentials.
