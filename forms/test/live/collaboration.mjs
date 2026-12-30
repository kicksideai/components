// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
const { FORMS_HOST: base, FORMS_EMAIL: email, FORMS_PASSWORD: password } = process.env
assert.ok(base && email && password)
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN })
async function editor() {
  const page = await browser.newPage()
  page.setDefaultTimeout(15000)
  await page.goto(base + '/system/forms')
  await page.fill('#email', email)
  await page.fill('#password', password)
  await page.click('#submit-btn')
  await page.waitForURL((url) => !url.pathname.includes('login'))
  await page.goto(base + '/system/forms')
  const app = page.frameLocator('iframe').first()
  const root = app.locator('kickside-forms-admin')
  await root.locator('.library').waitFor()
  return { page, app, root }
}
try {
  const [a, b] = await Promise.all([editor(), editor()])
  const title = 'Team ' + crypto.randomUUID().slice(0, 8)
  const save = async ({ root }, name) => {
    await root.getByLabel('Form title').fill(name)
    await root.getByText('Save draft', { exact: true }).click()
    await root.locator('header [role=status], .who small').getByText('Draft saved').first().waitFor()
  }
  await a.root.getByText('New form', { exact: true }).click()
  await save(a, title)
  await b.root.locator('.rows button').filter({ hasText: title }).click()
  await b.root.getByLabel('Form title').fill('Mine')
  await save(a, title + ' updated')
  await b.root.getByText(/Another editor/).waitFor()
  assert.equal(await b.root.getByLabel('Form title').inputValue(), 'Mine')
  await b.app.getByText('Appearance', { exact: true }).first().click()
  await b.page.getByText('Keep editing', { exact: true }).first().click()
  assert.equal(await b.root.getByLabel('Form title').inputValue(), 'Mine')
  console.log('Realtime creation and remote edit preserve a dirty System draft')
} finally {
  await browser.close()
}
