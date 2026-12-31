// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// For a disposable installation with Workflows, Inbox, and a published workflow.
import { journey } from './journey.mjs'
import assert from 'node:assert/strict'
import { setTimeout as sleep } from 'node:timers/promises'
import { createServer } from 'node:http'
const { FORMS_HOST: base, FORMS_EMAIL: email, FORMS_PASSWORD: password } = process.env
assert.ok(base && email && password, 'Set FORMS_HOST, FORMS_EMAIL and FORMS_PASSWORD')
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const post = async (path, body, token) => {
  const r = await fetch(base + '/api/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { ...(token ? { Authorization: 'Bearer ' + token } : {}), 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await r.json()
  if (!r.ok) throw Error(r.status + ' ' + JSON.stringify(data).slice(0, 250))
  return data
}
const { token } = await post('public/user/token', { email, password })
assert.ok(token)
const other = (path, body) => post('v1/' + path, body, token)
const cmd = (body, endpoint = 'admin') => other('forms/' + endpoint, body)
const wait = async (read) => {
  for (let i = 0; i < 40; i++) {
    const value = await read()
    if (value) return value
    await sleep(250)
  }
  throw Error('Expected state did not arrive')
}
const definition = {
  title: 'Review request',
  audience: 'invite',
  sections: [{ id: 'review', title: 'Review', fields: [{ id: 'notes', label: 'Notes', type: 'text' }] }],
}
const f = await cmd({ action: 'publish', definition })
const { url } = await cmd({ action: 'invite', id: f.id })
const u = new URL(url)
const invitationPage = await fetch(u)
assert.equal(invitationPage.status, 200)
assert.equal(invitationPage.headers.get('cache-control'), 'no-store')
assert.equal(invitationPage.headers.get('referrer-policy'), 'no-referrer')
assert.equal(invitationPage.headers.get('x-content-type-options'), 'nosniff')
assert.match(invitationPage.headers.get('content-security-policy'), /frame-ancestors 'none'/)
await invitationPage.text()
const inviteToken = new URLSearchParams(u.hash.slice(1)).get('invite')
const submit = async (request) => {
  const r = await fetch(url, {
    method: 'POST',
    headers: { Origin: u.origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'submit',
      token: inviteToken,
      revision: 1,
      request,
      answers: { review: [{ id: 'a', values: { notes: 'test' } }] },
    }),
  })
  return r.status
}
const statuses = await Promise.all(Array.from({ length: 8 }, () => submit(crypto.randomUUID())))
console.log(statuses)
assert.equal(statuses.filter((s) => s === 201).length, 1)
assert.equal((await cmd({ action: 'responses', id: f.id })).count, 1)
const updates = await Promise.allSettled(
  Array.from({ length: 4 }, (_, i) =>
    cmd({ action: 'save', id: f.id, version: 1, definition: { ...definition, title: 'Editor ' + i } }),
  ),
)
assert.equal(updates.filter((x) => x.status === 'fulfilled').length, 1)
console.log(updates.map((x) => (x.status === 'fulfilled' ? 200 : x.reason.message.slice(0, 3))))
assert.equal(statuses.filter((s) => s === 409).length, 7)
assert.ok(updates.filter((x) => x.status === 'rejected').every((x) => x.reason.message.startsWith('409')))
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN })
const landing = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html')
  res.end(
    '<script defer src="' +
      u.origin +
      '/assets/embed.js"></script><kickside-public-form form-id="' +
      openId +
      '"></kickside-public-form>',
  )
})
let openId
try {
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
  mobile.setDefaultTimeout(10000)
  const upload = await cmd({
    action: 'publish',
    definition: {
      ...definition,
      sections: [
        {
          id: 'review',
          title: 'Review',
          fields: [{ id: 'attachment', type: 'file', label: 'Attachment', required: true }],
        },
      ],
    },
  })
  const invitation = await cmd({ action: 'invite', id: upload.id })
  await mobile.goto(invitation.url)
  assert.equal(await mobile.title(), 'Invitation')
  await mobile.getByText('You were invited to answer a form.').waitFor()
  await mobile.getByText('Open invitation').click()
  assert.equal(new URL(mobile.url()).hash, '')
  await mobile
    .locator('[type=file]')
    .setInputFiles({ name: 'evidence.txt', mimeType: 'text/plain', buffer: Buffer.from('proof') })
  await mobile.getByText('Attached: evidence.txt').waitFor()
  await mobile
    .locator('[type=file]')
    .setInputFiles({ name: 'empty.txt', mimeType: 'text/plain', buffer: Buffer.alloc(0) })
  await mobile.getByText('This file is empty. Choose another one.').first().waitFor()
  await mobile.locator('button.primary').click()
  assert.equal((await cmd({ action: 'responses', id: upload.id })).count, 0)
  await mobile
    .locator('[type=file]')
    .setInputFiles({ name: 'correct.txt', mimeType: 'text/plain', buffer: Buffer.from('correct') })
  await mobile.getByText('Attached: correct.txt').waitFor()
  await mobile.locator('button.primary').click()
  await mobile.getByText('Thank you. Your response was received.').waitFor()
  const submission = (await cmd({ action: 'responses', id: upload.id })).responses[0]
  const file = await fetch(base + '/api/v1/uploads/' + submission.files[0].id + '/raw', {
    headers: { Authorization: 'Bearer ' + token },
  })
  assert.equal(await file.text(), 'correct')
  console.log('Invitation and private attachment passed')
  await new Promise((resolve) => landing.listen(0, '127.0.0.1', resolve))
  const frame = 'http://127.0.0.1:' + landing.address().port
  openId = (
    await cmd({
      action: 'publish',
      definition: { ...definition, audience: 'open', template: 'split', frame },
    })
  ).id
  const page = await fetch(u.origin + '/f/' + openId)
  assert.equal(page.headers.get('content-security-policy').split('frame-ancestors ')[1], frame)
  await page.text()
  await mobile.goto(frame)
  const panel = mobile.frameLocator('kickside-public-form iframe')
  await panel.locator('aside').waitFor()
  await panel.locator('[data-testid=notes]').fill('from landing')
  await panel.locator('button.primary').click()
  await panel.getByText('Thank you. Your response was received.').waitFor()
  const updated = structuredClone(definition)
  updated.sections[0].fields[0].label = 'Updated'
  await cmd({ action: 'publish', id: openId, version: 1, definition: updated })
  assert.equal((await cmd({ action: 'responses', id: openId })).sections['1'][0].fields[0].label, 'Notes')
  assert.equal((await cmd({ action: 'withdraw', id: openId, version: 2 })).version, 3)
  assert.equal((await fetch(u.origin + '/f/' + openId)).status, 404)
  console.log('Cross-origin embed, version labels and withdrawal passed')
  const title = 'Workspace ' + crypto.randomUUID().slice(0, 8)
  const internal = await cmd({
    action: 'publish',
    definition: { ...definition, title, audience: 'internal' },
  })
  assert.equal((await fetch(u.origin + '/f/' + internal.id)).status, 404)
  const p = await browser.newPage({ viewport: { width: 1440, height: 960 } })
  p.setDefaultTimeout(15000)
  await p.goto(base + '/system/forms')
  await p.fill('#email', email)
  await p.fill('#password', password)
  await p.locator('#submit-btn').click()
  await p.locator('#login-form').waitFor({ state: 'detached' })
  await p.goto(base + '/system/forms')
  const d = p.frameLocator('iframe').first().locator('kickside-forms-admin')
  await d.locator('.rows button').filter({ hasText: title }).click()
  for (const width of [390, 1024, 1440]) {
    await p.setViewportSize({ width, height: 960 })
    const palette = d.locator('.toolbox')
    if (width === 390) {
      const toggle = d.getByRole('button', { name: 'Insert a field' })
      await toggle.waitFor()
      assert.equal(await palette.isVisible(), false)
      await toggle.click()
      await palette.waitFor()
      await d.getByRole('button', { name: 'Hide field types' }).click()
      await palette.waitFor({ state: 'hidden' })
    } else {
      await palette.waitFor()
    }
    assert.ok(
      await d.locator('.workspace').evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      'Editor overflow at ' + width,
    )
  }
  await d.getByRole('tab', { name: 'Publish', exact: true }).click()
  assert.equal(await d.getByRole('button', { name: 'Publish revision' }).count(), 1)
  await d.getByRole('button', { name: 'Connect responses' }).click()
  await d.getByText('Create automation').waitFor()
  const flow = process.env.FORMS_TEST_WORKFLOW
  let automation
  if (flow) {
    const target = (await other('workflows/published')).items.find((x) => x.flow_ref.id === flow)
    assert.ok(target)
    const previous = await cmd(
      {
        action: 'submit',
        id: internal.id,
        request: crypto.randomUUID(),
        revision: 1,
        answers: { review: [{ id: 'a', values: { notes: 'Historical' } }] },
      },
      'respond',
    )
    assert.ok(previous.receipt)
    const sync = d.locator('kickside-sync-create')
    await sync.getByText('Pick a destination').click()
    await sync.getByText('Run Workflow').first().click()
    await sync.getByPlaceholder('Search published Workflows').fill(target.title)
    await sync.locator('button').filter({ hasText: target.title }).first().click()
    await sync.getByLabel('Interval count').fill('1')
    const known = new Set((await other('automations')).automations.map((x) => x.id))
    await d.getByText('Create automation').click()
    await d.getByText('Connected. Manage it in Automations.').waitFor()
    automation = (await other('automations')).automations.find((x) => !known.has(x.id)).id
    console.log('Connected workflow via automation', automation)
  }
  if (!flow) await d.getByRole('button', { name: 'Cancel', exact: true }).click()
  await d.getByText('Add to my Inbox').click()
  await d.getByText('Request added to your Inbox.').waitFor()
  const item = await wait(async () =>
    (await other('inbox')).items.find((x) => x.metadata?.form_id === internal.id),
  )
  await assert.rejects(
    other('inbox/' + item.id + '/submitted', { form: { receipt: crypto.randomUUID() } }),
    /submission_required|Complete this form/,
  )
  await p.goto(base + '/inbox')
  const host = p.frameLocator('iframe').first().locator('kickside-inbox')
  await host.getByText(title, { exact: true }).first().click()
  const el = host.locator('kickside-form-request')
  await el.locator('[data-testid=notes]').fill('Verified through Inbox')
  await el.locator('button.primary').click()
  await wait(async () =>
    (await other('inbox?status=resolved')).items.find((x) => x.id === item.id && x.action === 'submitted'),
  )
  if (flow) {
    const { responses } = await cmd({ action: 'responses', id: internal.id })
    assert.equal(responses.length, 2)
    const runs = async () =>
      (await other('workflows/' + flow + '/runs')).runs.filter(
        (run) => run.automation_ref?.id === automation,
      )
    for (let i = 0; i < 180 && !(await runs()).length; i++) await sleep(1000)
    const delivered = await runs()
    assert.equal(delivered.length, 1)
    assert.ok(delivered[0].dedup_key.includes(responses[1].id))
    console.log('New response delivered exactly once, history excluded')
  }
  console.log('Responsive editor, workflow discovery and Inbox acceptance passed')
  await p.goto(base + '/system/forms')
  const tab = async (name) => d.getByRole('tab', { name, exact: true }).click()
  const click = async (name) => d.getByRole('button', { name, exact: true }).first().click()
  await click('Property review')
  await tab('Preview')
  await d.locator('kickside-form [data-testid=parcel]').waitFor()
  await tab('Publish')
  await d.getByRole('radio', { name: 'Anyone with the link' }).click()
  await click('Publish revision')
  await d.getByLabel('Public link').waitFor()
  const link = await d.getByLabel('Public link').inputValue()
  const q = await browser.newPage()
  q.setDefaultTimeout(5000)
  q.on('pageerror', (e) => console.log(e.message))
  await tab('Responses')
  await d.getByText('Responses · 0').waitFor()
  await q.goto(link)
  await q.locator('[data-testid=name]').fill('Test User')
  await q.locator('[data-testid=email]').fill('user@example.com')
  await q.locator('[data-testid=parcel]').fill('TX-123')
  await q.getByText('Commercial').click()
  await q.locator('button.primary').click()
  await q.getByText('Complete Company name.').waitFor()
  await q.locator('[data-testid=company]').fill('Example')
  await q.locator('button.primary').click()
  await q.getByText('Thank you. Your response was received.').waitFor()
  await q.close()
  await d.getByText('Responses · 1').waitFor()
  await d.locator('summary').filter({ hasText: '#1' }).click()
  await d.getByText('TX-123').waitFor()
  console.log('Constructor, preview, publication, conditional submission and response review passed')
  await journey(mobile, cmd, u.origin)
} finally {
  landing.close()
  await browser.close()
}
