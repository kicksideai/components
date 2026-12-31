<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->

# Forms Admin

Open **System → Forms** at `/system/forms`. A role needs the **Open the Forms designer in System** policy for the page and the **Forms** policy of the Forms module to build and answer forms. The list shows the forms a person owns and those shared with them. Choose a starter or **From provider** to copy an exact registry, database or custom revision into a new private draft.

1. In **Design**, select a section or field to edit it. Add sections, allow repeated rows, choose a grid or guided steps and set visibility from an earlier choice or toggle. Drag a question or use the move buttons. Save with Ctrl+S or Command+S.
2. **Preview** uses the same renderer as the published form. Try narrow layouts and conditional questions. Uploads and submissions are simulated.
3. In **Publish**, select workspace, invitation or open access. Publication replaces the live revision. Open invitations stay valid and show the new one. Draft saves leave the live version intact. To roll back, use a previous revision as a draft and publish again.
4. For open forms enter an exact embedding origin and publish to reveal the iframe and Web Component snippets. Fill in **Placement** to identify the page in downstream records. For invitation access, generate one private link per respondent. Copy it when issued. Only its digest is retained.
5. Use **Add to my Inbox** to try a workspace request. **Connect responses** opens the Data Sync setup with this form as its source. Choose a workflow or another destination and the schedule there. A workflow whose input matches the submission is connected directly. For any other the platform proposes the mapping, which needs a configured model. Check existing routes in Automations first. Each creation is independent and starts with the next response. It sends submission_id, form_id, revision, placement, score and fields grouped by section and row. Use submission_id for downstream idempotency. Monitor, disable or change delivery in Automations.
6. **Responses** shows answers with the labels used when submitted. Treat downloaded attachments as untrusted.

**Share** and **Delete** in the list open the dialogs of the platform. Read access shows a form and its responses, write access edits and publishes it. Deleting a form removes its responses and files.

Install kickside/forms and bind its database, authenticated router and asset server as described in Forms. Bind `kickside.forms.admin:ui_server` to the workspace asset service. Inbox, Data Sync and Workflows require their corresponding modules and permissions. The designer can save and publish independently.

For a branching form, choose Guided steps and add a choice, rating or yes/no question to an earlier section without repeated rows. Select the later section and set **Show step when**. Assign points on choices or ratings and enter increasing score thresholds under **Score endings**. Preview computes the ending locally. Published submissions are scored by the server.

Open pages follow changes of a form through its component notifications, which carry the title, version, live revision and number of responses. The designer reads again when it becomes visible. A stale draft stays open for comparison. Use the System navigation prompt to keep unsaved edits.

Responses load in pages of 100. Expand a response to review it. Deleting a response is permanent for Forms data. Review downstream copies separately. Optional public insights track views, first edits, step visits and completions for the live revision. Refresh to read new visits between submissions.
