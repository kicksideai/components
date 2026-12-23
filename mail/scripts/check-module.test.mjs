// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { deepStrictEqual } from 'node:assert'
import { copyFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { basename, dirname, join, resolve } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { run } from '../../scripts/module-rules.mjs'

const scripts = dirname(fileURLToPath(import.meta.url))
const repository = resolve(scripts, '../..')

test('passes Mail driver peers to the structure checker by declaration', async () => {
  const scratch = join(repository, '.wippy')
  await mkdir(scratch, { recursive: true })
  const root = await mkdtemp(join(scratch, 'mail-peer-discovery-'))
  try {
    const mailScripts = join(root, 'components/mail/scripts')
    const sharedScripts = join(root, 'components/scripts')
    await mkdir(mailScripts, { recursive: true })
    await mkdir(sharedScripts, { recursive: true })
    await copyFile(join(scripts, 'check-module.mjs'), join(mailScripts, 'check-module.mjs'))
    await copyFile(join(repository, 'scripts/module-rules.mjs'), join(sharedScripts, 'module-rules.mjs'))
    await writeFile(join(sharedScripts, 'check_structure.mjs'), `console.log(JSON.stringify(process.argv.slice(2).flatMap((arg, i, a) => arg === "--peer" ? [a[i + 1]] : [])))
`)

    const packages = {
      relay: `- kind: contract.binding
  contracts: [{contract: kickside.mail:transport}]
`,
      courier: `- kind: registry.entry
  meta: {type: kickside.mail.driver}
`,
      'mail-archive': `- kind: registry.entry
  meta: {type: unrelated.archive}
`,
    }
    for (const [name, entries] of Object.entries(packages)) {
      const peer = join(root, 'providers', name)
      await mkdir(join(peer, 'src'), { recursive: true })
      await writeFile(join(peer, 'wippy.yaml'), `module: ${name}\n`)
      await writeFile(join(peer, 'src/_index.yaml'), `created: 2026-12-04\nentries:\n${entries}`)
    }

    const output = await run('node', [join(mailScripts, 'check-module.mjs'), '--structure-only'])
    deepStrictEqual(JSON.parse(output).map(peer => basename(peer)).sort(), ['courier', 'relay'])
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
