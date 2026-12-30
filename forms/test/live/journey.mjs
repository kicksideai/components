// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import assert from 'node:assert/strict'
export async function journey(page, cmd, origin) {
  const definition = {
    title: 'Choose a workshop',
    audience: 'open',
    layout: 'steps',
    resume: true,
    insights: true,
    outcomes: [{ minimum: 2, message: 'See you at the workshop' }],
    sections: [
      {
        id: 'interest',
        title: 'Choose',
        fields: [
          {
            id: 'join',
            type: 'rating',
            label: 'Interested?',
            options: ['No', 'Yes'],
            points: [0, 2],
            required: true,
          },
        ],
      },
      {
        id: 'topics',
        title: 'Preferences',
        when: { field: 'join', equals: 'Yes' },
        fields: [
          {
            id: 'skills',
            label: 'Your interests',
            type: 'multi',
            options: ['Design', 'Research'],
            required: true,
          },
          { id: 'priority', label: 'Rank', type: 'ranking', options: ['First', 'Second'], required: true },
        ],
      },
      { id: 'closing', title: 'Review', fields: [{ id: 'comment', label: 'Notes', type: 'text' }] },
    ],
  }
  const form = await cmd({ action: 'publish', definition })
  const url = origin + '/f/' + form.id
  const next = () => page.locator('button.primary').click()
  try {
    await page.goto(url)
    await page.getByRole('checkbox', { name: /Remember answers/ }).check()
    await page.evaluate(() => {
      const key = 'kickside.forms.draft.' + location.pathname
      const value = JSON.parse(localStorage.getItem(key))
      localStorage.setItem(key, JSON.stringify({ ...value, revision: value.revision + 1 }))
    })
    await page.reload()
    const remember = page.getByRole('checkbox', { name: /Remember answers/ })
    await remember.waitFor()
    assert.equal(await remember.isChecked(), false)
    await remember.check()
    const request = await page.locator('kickside-form').evaluate((el) => el.request)
    await page.getByText('Yes', { exact: true }).click()
    await next()
    await page.getByText('Design', { exact: true }).click()
    await page.getByText('Research', { exact: true }).click()
    await page.getByText('Second', { exact: true }).click()
    await next()
    await page.getByText('Rank every option.').waitFor()
    await page.getByText('First', { exact: true }).click()
    await page.reload()
    await page.getByText(/Your answers are back/).waitFor()
    assert.equal(await page.locator('kickside-form').evaluate((el) => el.request), request)
    await page.getByText('1. Second', { exact: true }).waitFor()
    await next()
    await page.getByText('Back', { exact: true }).click()
    await page.getByText('Back', { exact: true }).click()
    assert.equal(
      await page.locator('kickside-form').evaluate((el) => el.shadowRoot.activeElement.tagName),
      'BUTTON',
    )
    await page.getByText('No', { exact: true }).click()
    await page.getByText('Step 1 of 2').waitFor()
    await page.getByText('Yes', { exact: true }).click()
    await next()
    await next()
    await next()
    await page.getByText('See you at the workshop').waitFor()
    assert.equal(
      await page.locator('kickside-form').evaluate((el) => el.shadowRoot.activeElement.tagName),
      'H2',
    )
    assert.equal(
      await page.evaluate(() => localStorage.getItem('kickside.forms.draft.' + location.pathname)),
      null,
    )
    const pageData = await cmd({ action: 'responses', id: form.id })
    assert.equal(pageData.count, 1)
    assert.equal(pageData.counts.completed, 1)
    assert.ok(
      pageData.counts.start >= 1 && pageData.counts.view >= 2 && pageData.counts['step.topics'] >= 1,
    )
    const [r] = pageData.responses
    assert.equal(r.score, 2)
    assert.deepEqual(r.answers.topics[0].values.priority, ['Second', 'First'])
    assert.deepEqual(r.answers.topics[0].values.skills, ['Design', 'Research'])
    console.log('Resume, branching, ranking, multi-select, scoring, focus and anonymous counts passed')
  } finally {
    await cmd({ action: 'withdraw', id: form.id, version: form.version })
  }
}
