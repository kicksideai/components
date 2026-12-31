<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

# Forms Public

This optional adapter mounts only the hosted forms and their assets. Bind kickside.forms.public:public_server to the dedicated HTTP service and kickside.forms.public:public_router to its rate-limited /f router. Set kickside.forms:public_origin on Forms to the externally visible HTTPS origin. See the Forms installation example. Do not bind this adapter to a workspace router.

Open forms can enable device resume. Only respondents who select **Remember answers on this device** save a local draft. Storage is keyed by form path and holds until the answers are submitted, the respondent clears the selection or a new revision is published. Closing the browser keeps it. Avoid enabling this option on shared devices or for sensitive data. Attachments and invitation tokens are excluded. Submission clears the local copy.

Optional insights count each view, first edit and guided step once per page load. Reloads may count again. The server counts completions when a submission commits. These are aggregate events, without a respondent identifier or a unique visitor count. Plan router capacity for these requests and for file uploads.

The Web Component checks the message origin and source before resizing its iframe. The configured embedding origin must match the landing page exactly. Pages that render a plain iframe control their own height.
