# Forms

Use Forms to collect structured responses or embed a record editor in another module. Install Forms Admin for the visual designer in **System → Forms** at `/system/forms`. The runtime also works without the designer.

## Install

Bind `kickside.forms:target_db` to the installation SQL database, `api_router` to the authenticated API router and `ui_server` to the workspace asset service. Configure the migration service for that database. Example host entries are below.

```yaml
- name: forms
  kind: ns.dependency
  component: kickside/forms
  version: '*'
  parameters:
    - {name: 'kickside.forms:target_db', value: 'app:db'}
    - {name: 'kickside.forms:api_router', value: 'app:api'}
    - {name: 'kickside.forms:ui_server', value: 'app:gateway'}
    - {name: 'kickside.forms:public_origin', value: 'https://forms.example.org'}
```

For workspace-only installations omit the public origin. It defaults to `disabled`, which prevents publishing open and invitation forms. For external delivery add these entries to the same host under namespace `app`.

```yaml
- name: forms_public
  kind: http.service
  addr: 127.0.0.1:8097
  lifecycle:
    auto_start: true
    security:
      actor:
        id: system:forms-public
        meta:
          system: true
      groups:
        - kickside.forms:visitors
        - kickside.forms.public:visitors
      policies:
        - kickside.forms.public:public_read
- name: forms_router
  kind: http.router
  meta:
    server: app:forms_public
  prefix: /f
  middleware:
    - ratelimit
  options:
    ratelimit.key: ip
    ratelimit.requests: "120"
    ratelimit.window: 1m
- name: public_forms
  kind: ns.dependency
  component: kickside/forms-public
  version: "*"
  parameters:
    - name: kickside.forms.public:public_server
      value: app:forms_public
    - name: kickside.forms.public:public_router
      value: app:forms_router
```

Keep the listener private behind a TLS proxy. Route only the dedicated Forms origin to it and preserve Origin. Use a host outside the scope of workspace cookies. Set body and traffic limits at the proxy. No authenticated API is mounted on this listener.

Set the public origin to `disabled` to pause external delivery. Existing public pages become unavailable and editors cannot create new invitations. This preserves published records and unexpired invitations. Withdraw a form or revoke its invitations for permanent removal of access. Use an HTTPS origin without a path. HTTP is limited to localhost and 127.0.0.1 for development.

Grant **Answer workspace forms** to participants. **Create and manage own forms** limits a designer to forms they created, including access to published database revisions and response files. For scoped designers also grant **Open the Forms designer in System** from Forms Admin. **Manage forms and responses** covers all forms, response downloads and the automation source in this installation. Treat it as an administrative permission. Grant provider access only to trusted editors. The source reads accepted records including their field values. Check destination access and data retention before connecting a workflow.

## Definition contract

Call the authenticated `POST /api/v1/forms/admin` with a JSON command. To resolve a definition, send

```json
{"action":"resolve","ref":{"provider":"kickside.forms:registry_provider","id":"kickside.forms:contact","revision":"1"}}
```

The registry provider requires an entry with `meta.type: kickside.forms:form`, matching string `meta.revision` and a top-level definition. The `kickside.forms:database_provider` takes the published form ID and revision as a string. A custom store implements the same `kickside.forms:definition_provider` binding. Its resolve function receives `{id,revision}` and returns `{id,revision,definition}` or an error. Enforce access in that function. A complete binding and function are in `test/src/_index.yaml` and `test/src/fixture.lua`.

All providers must return the exact requested identity. The designer copies the checked snapshot into a new workspace draft. Changes at the source cannot change a live form. Publication creates an immutable SQL revision. Save, publish and withdraw require the current numeric version for existing forms. A stale write returns 409. Withdrawing removes public and workspace access and revokes active invitations. Existing submissions remain available.

A minimal definition looks like this.

```json
{
  "title":"Request a review","layout":"grid","audience":"internal",
  "sections":[{"id":"details","title":"Details","fields":[
    {"id":"type","type":"choice","label":"Type","options":["Individual","Company"],"control":"cards"},
    {"id":"company","type":"text","label":"Company name","required":true,"when":{"field":"type","equals":"Company"}}
  ]}]
}
```

The schema permits 1–24 sections with 1–48 fields each. IDs start with a letter and are unique across a definition. Mark a section repeated to accept 1–50 keyed rows. Fields use text, email, textarea, decimal, date, toggle, choice, lookup, rating, multi, ranking or file. Use decimal strings, YYYY-MM-DD dates and booleans. Lookup and choice require a list of options. A condition references an earlier field in the same row. Inactive values stay in the draft and are excluded from submission. The server independently checks the pinned revision, allowed keys, row identity, conditions, types, byte limits and attachment ownership.

For guided steps, a section can use `"when":{"field":"attending","equals":true}` with an earlier nonrepeating toggle, choice or rating. Skipping a step also skips rules sourced from it. Multiple answers use a unique array of listed options. A ranking orders every option once. Ratings use option strings, including for numeric scales. Add a parallel array of integer `points` to a rating or choice. The server sums visible answers across rows and chooses the highest qualifying threshold from the ordered `outcomes` array. Each outcome has a minimum and message. Scores and logic are unsuitable for secret assessments since the browser receives the question definitions.

The admin endpoint accepts `list` with a literal search string and zero-based offset. It returns up to 50 entries and a more flag. Use `get` with revisionsOffset and invitesOffset for independent pages of 50. The older and more flags apply to revisions and invitations respectively. Response pages use an exclusive sequence cursor named after and return up to 100 rows. Count includes erased positions. Subtract removals for the active total.

## Embed

In a workspace page or component-capable conversation, render the registered `kickside-form-request` with `form-id`, `revision` and a stable random `request-id` of at least 24 characters. A repeated request opens the existing receipt. For Inbox, create a `form_request` with metadata containing `form_id`, `revision` and a fresh UUID `request_id`. The component dispatches `inbox-resolve` with action `submitted` and a receipt. The callback verifies the actor, form, revision, request and receipt.

### Agent chat and workspace pages

A component-capable host can render the registered view directly. The current viewer needs Answer workspace forms. An editor publishes the form first. An agent with the Artifacts trait can call CreateArtifact in tag mode with the following shape. Substitute the actual published ID, revision and a fresh request UUID.

```json
{
  "title": "Travel request",
  "render": "inline",
  "tag_name": "kickside-form-request",
  "props": {
    "form-id": "FORM_ID",
    "revision": "1",
    "request-id": "a630a133-2828-4be2-976a-8ab291ec3c7e"
  }
}
```

A page using the same registered view can pass those three attributes to `<kickside-form-request>`. The view emits dirty-change with a Boolean dirty flag and completed with a receipt. Answers go directly to Forms. An artifact alone does not grant an agent response access. An HTML-only host that removes components or frames can use a link to the hosted public page.

### Request a form from a workflow

Use the **Request form** block (`kickside.forms:request_form`) in Human. Set form_id and the numeric published revision in the block configuration. Map a fresh UUID to input.request_id. A runner needs access to the form and the Inbox writable sink. The block creates an item for the runner. Repeating the delivery with the same actor, revision and request ID addresses the same item.

The Delivered port returns item_id, form_id, revision and request_id on delivery. It does not suspend execution for an answer. To process responses, connect **Form submissions** to a workflow. Match its request_ref to the delivered item_id when correlating responses. This opaque reference conveys no authorization. Use submission_id for downstream idempotency. For a subsequent human decision, use Inbox review.

### External pages

For an open form, publish the exact HTTPS embedding origin, then paste the iframe from Publish into a trusted site template. Alternatively load the classic Web Component script once on that page.

```html
<script defer src="https://forms.example.org/assets/embed.js"></script>
<kickside-public-form form-id="FORM_ID" label="Review request"></kickside-public-form>
```

The element loads the form on the script's origin in a sandboxed iframe. A CMS that strips scripts or frames can link to the hosted form or render the iframe in a trusted template after sanitization. Allow only the approved Forms origin. Keep invitations out of public pages. Invitation links expire in 24 hours, are single-use and cannot be embedded. The fragment is removed on load. Reopen the original private link after a refresh.

Public page templates are reviewed Jet files in this module. The centered and split templates share the same client. Add new templates to the template set, schema allowlist and designer together. Keep script loading fixed and content escaped. Never put executable template source in a definition.

## Headless editor

Import EditSession from `@kickside/forms` and the component from `@kickside/forms/element`. The declarations beside the modules define the public types. Use the same field order for keyboard navigation and validation. Hosts can supply their own tabs, layout, shortcuts and action plan. The working examples in `test/hosts` show a full editor and a tax-only dialog.

```js
const session = new EditSession(definition, baseline, {
  recordId, expectedVersion, definitionRev, policyRev
})
session.patch({op:'set',path:{section:'details',rowId:'first',field:'type'},value:'Company'})
await session.run([{name:'validate'}, {name:'save',command:true}], host)
```

Drafts map section IDs to arrays of rows with stable id and values. Use set, unset, insert, move and remove. Each command receives an immutable copy of its intent. Return the request ID, saved version and explicit accepted paths. For an inserted row acknowledge its row path together with its accepted values. A section checkpoint leaves other sections dirty. Unknown outcomes retain pending until the host reconciles that request with acknowledge. After a conflict preserve the draft for comparison before calling reconcile with a confirmed baseline. The domain owns writes, locking and idempotency. A plan check can return a path and optional message. The host receives message, select and focus calls in order. The trace records steps without field values.

Mount a kickside-form with a definition and options. Supply send for submission or action for domain editing. Use singleSection and selectSection for host tabs. Flags control visible, enabled, readOnly, required and participates independently. Call draw after changing flags. Listen for dirty-change and completed. A registered custom element receives a model containing value, options, label, path and edit. Register the tag with registerControl in trusted host code. Public definitions accept only bundled controls approved by the server. Use bindSchemaRow from `@kickside/forms/widget` to connect a wc-schema-form and call the returned cleanup function on unmount.

## Operations

Staged files are private SQL records with a one-hour lifetime. Expired staging is swept on upload. Limits are 1 MiB per file, 12 staged files per request and 256 staged per form. PNG, JPEG, PDF and plain text get basic content checks. Files are untrusted. No malware scanner is bundled. Define a scanning, backup and retention policy before accepting sensitive attachments.

On hosts with the KickSide retention service, the Forms owner checks expired staging in batches of 64 and requests another check within an hour. The optional installation parameter `kickside.forms:retention_days` defaults to the string `"0"`, which leaves accepted records in place. Setting 1–36500 days applies to existing and future responses across the installation. Each pass erases up to 32 eligible records. Confirm the host runs retention before depending on automatic deletion.

Manual and scheduled erasure remove stored answers, scores, actor identifiers and linked files in one transaction. A sequence marker, receipt, revision, placement, timestamp and one-way request marker remain to preserve pagination and reject retries. Future workflow pulls skip erased responses. Existing workflow copies, backups and aggregate counters have independent lifetimes.

This is an initial schema for new installations. Recreate disposable databases made with an earlier development schema before installing this build.

Run `make verify` and `make test-pg` with Node 22 and Wippy. PostgreSQL defaults are in test/.wippy.yaml. Override with WIPPY_ARGS for an isolated test database. The browser tests and environment settings are documented in test/live/README.md.
