// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// For a disposable installation with Workflows and Inbox.
import assert from 'node:assert/strict'
import { setTimeout as sleep } from 'node:timers/promises'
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
const title = 'Team travel ' + crypto.randomUUID().slice(0, 6)
const form = await cmd({
  action: 'publish',
  definition: {
    title,
    layout: 'steps',
    audience: 'internal',
    sections: [
      {
        id: 'purpose',
        title: 'Trip purpose',
        fields: [
          {
            id: 'reason',
            label: 'Why are you traveling?',
            type: 'choice',
            control: 'cards',
            required: true,
            options: ['Conference', 'Client visit'],
          },
        ],
      },
      {
        id: 'guests',
        title: 'Attendees',
        repeated: true,
        when: { field: 'reason', equals: 'Conference' },
        fields: [
          { id: 'attendee', type: 'text', label: 'Full name', required: true },
          {
            id: 'meal',
            label: 'Dietary needs',
            type: 'multi',
            options: ['Vegetarian', 'Dairy free', 'Gluten free'],
          },
        ],
      },
      {
        id: 'summary',
        title: 'Additional details',
        fields: [{ id: 'notes', type: 'textarea', label: 'Notes' }],
      },
    ],
  },
})
const flow = (await other('workflows', { title })).flow_id
const schema = {
  type: 'object',
  properties: { request_id: { type: 'string' } },
  additionalProperties: true,
}
const commands = [
  {
    type: 'node.add',
    body: { id: 'start', kind: 'start', title: 'Input', config: { input_schema: schema } },
  },
  {
    type: 'node.add',
    body: { id: 'finish', kind: 'finish', title: 'Delivery receipt', config: { output_schema: schema } },
  },
  {
    type: 'node.add',
    body: {
      id: 'request',
      kind: 'block',
      title: 'Request form',
      ref: 'kickside.forms:request_form',
      config: { form_id: form.id, revision: 1 },
    },
  },
  ...['out', 'result'].map((source_port, i) => ({
    type: 'edge.add',
    body: {
      id: 'route' + i,
      source_id: i ? 'request' : 'start',
      target_id: i ? 'finish' : 'request',
      source_port,
      target_port: 'in',
    },
  })),
]
const request_id = crypto.randomUUID()

const path = 'workflows/' + flow
await other(path + '/apply', { commands })
const { version } = await other(path + '/publish', { message: 'Request travel details' })
async function deliver() {
  const { run_id } = await other(path + '/run', { version, input: { request_id } })
  const run = await wait(async () => {
    const { run } = await other(path + '/runs/' + run_id)
    if (run.status === 'failed') throw Error(run.error)
    return run.status === 'completed' ? run : null
  })
  assert.equal(run.output.result.request_id, request_id)
  return run.output.result.item_id
}
const first = await deliver()
assert.equal(await deliver(), first)
const matching = async () =>
  (await other('inbox')).items.filter((i) => i.metadata?.request_id === request_id)
await wait(async () => (await matching()).length)
assert.equal((await matching()).length, 1)
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN })
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } })
page.setDefaultTimeout(15000)
const shot = async (name) => {
  if (process.env.FORMS_SHOTS)
    await page.screenshot({ path: process.env.FORMS_SHOTS + '/' + name + '.png' })
}
try {
  await page.goto(base + '/system/forms')
  await page.fill('#email', email)
  await page.fill('#password', password)
  await page.click('#submit-btn')
  await page.waitForURL((url) => !url.pathname.includes('login'))
  const app = page.frameLocator('iframe').first()
  await page.goto(base + '/workflows')
  await app.getByText(title, { exact: true }).first().click()
  await app.getByText('Request form', { exact: true }).first().waitFor()
  await shot('flow')
  await page.goto(base + '/inbox')
  const host = app.locator('kickside-inbox')
  await host.getByText(title, { exact: true }).first().click()
  const el = host.locator('kickside-form-request')
  await el.getByText('Conference', { exact: true }).click()
  await shot('inbox')
  const next = () => el.locator('button.primary').click()
  await next()
  await el.locator('[data-testid=attendee]').fill('Casey')
  await el.getByText('Vegetarian', { exact: true }).click()
  await el.getByText('+ Add item', { exact: true }).click()
  await el.locator('[data-testid=attendee]').last().fill('Morgan')
  await el.getByText('Dairy free', { exact: true }).last().click()
  await shot('composite')
  await next()
  await el.locator('[data-testid=notes]').fill('Overnight travel')
  await next()
  const item = await wait(async () =>
    (await other('inbox?status=resolved')).items.find((i) => i.metadata?.request_id === request_id),
  )
  assert.equal(item.action, 'submitted')
  const { responses } = await cmd({ action: 'responses', id: form.id })
  assert.equal(responses.length, 1)
  assert.deepEqual(
    responses[0].answers.guests.map((row) => row.values.attendee),
    ['Casey', 'Morgan'],
  )
  console.log('Submitted both rows', item.id)
  await page.goto(base + '/system/forms')
  const d = app.locator('kickside-forms-admin')
  await d.locator('.rows button').filter({ hasText: title }).first().click()
  await d.getByRole('tab', { name: 'Responses', exact: true }).click()
  await d.locator('summary').filter({ hasText: '#1' }).click()
  await d.getByText('Morgan', { exact: true }).waitFor()
  await shot('record')

  assert.equal(item.id, first)
  assert.equal(await deliver(), first)
  assert.equal((await matching()).length, 0)
  console.log('Native workflow delivery, composite submission, review and redelivery passed')
} finally {
  await browser.close()
}
