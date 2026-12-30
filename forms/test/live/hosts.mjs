// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright')
const root = new URL('../../', import.meta.url)
const server = createServer(async (req, res) => {
  const path = req.url === '/' ? '/test/hosts/index.html' : req.url
  if (!/^\/(static|test\/hosts)\/[\w-]+\.(js|html|css)$/.test(path)) return res.writeHead(404).end()
  try {
    const source = await readFile(new URL('.' + path, root))
    res.setHeader('Content-Type', 'text/' + (path.endsWith('.js') ? 'javascript' : path.split('.').pop()))
    res.end(source)
  } catch {
    res.writeHead(404).end()
  }
})
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const url = 'http://127.0.0.1:' + server.address().port + '/test/hosts/index.html'
if (process.argv.includes('--serve')) {
  console.log(url)
  await new Promise(() => {})
}
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN })
try {
  const p = await browser.newPage()
  p.setDefaultTimeout(3500)
  const field = (id) => p.locator('#full [data-testid=' + id + ']')
  const click = (name) => p.getByRole('button', { name, exact: true }).click()
  const focused = async (id) =>
    p.waitForFunction(
      (id) =>
        document.querySelector('#full').shadowRoot.activeElement?.closest('[data-testid]')?.dataset
          .testid === id,
      id,
    )
  await p.goto(url)
  await field('parcel').fill('101')
  await field('parcel').press('Enter')
  await focused('owner')
  assert.deepEqual(await p.locator('#full').evaluate((el) => el.session.trace.map((t) => t.step)), [
    'tax',
    'tax',
    'save-parcels',
    'save-parcels',
    'ownership',
    'ownership',
  ])
  assert.equal(await p.locator('#full').evaluate((el) => el.canClose), true)
  await field('owner').fill('Sample')
  await click('Save record')
  await focused('document')
  await field('document').fill('A')
  await click('Save record')
  await focused('codes')
  await field('codes').locator('input').fill('1')
  await click('Save record')
  await p.getByText('Saved', { exact: true }).waitFor()
  await click('Tax only')
  await p.locator('#tax [data-testid=parcel]').fill('002')
  await click('Check tax')
  assert.deepEqual(await p.locator('#tax').evaluate((el) => el.session.trace.map((t) => t.step)), [
    'tax',
    'tax',
  ])
  await click('Close')
  await click('Tax')
  await field('parcel').fill('102')
  await click('Simulate competing save')
  await click('Save record')
  await p.getByText(/Conflict/).waitFor()
  assert.equal(await field('parcel').inputValue(), '102')
  assert.equal(await p.locator('#full').evaluate((el) => el.canClose), false)
  for (const include of [false, true]) {
    await p.reload()
    await p.check('#disabled')
    if (include) await p.check('#include')
    await field('parcel').fill('103')
    await click('Save record')
    await p
      .locator('main > [role=status]')
      .filter({ hasText: include ? 'Complete Owner.' : 'Complete Document type.' })
      .first()
      .waitFor()
  }
  console.log('Both hosts, keyboard, partial save, focus, flags, custom field and conflict passed')
} finally {
  await browser.close()
  server.close()
}
