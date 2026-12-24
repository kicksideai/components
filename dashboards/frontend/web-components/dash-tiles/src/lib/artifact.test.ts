// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { createTileController, parseTileAttributes } from '@kickside/dashboards-tile-helper'
import type { RenderStateDetail } from '@kickside/dashboards-tile-helper'
import { MAX_PROPS_BYTES, hostTypeOf, localStateOf, propAttributes, readArtifactOptions, resolveArtifactView } from './artifact.ts'

describe('readArtifactOptions', () => {
  it('reads an artifact by id, and maps the type to the Host type', () => {
    expect(readArtifactOptions({ artifact_id: '5f1c', artifact_type: 'page' })).toEqual({ kind: 'artifact', id: '5f1c', hostType: 'page' })
    expect(readArtifactOptions({ artifact_id: '5f1c', artifact_type: 'component' })).toEqual({ kind: 'artifact', id: '5f1c', hostType: 'artifact' })
    expect(readArtifactOptions({ artifact_id: '5f1c' })).toEqual({ kind: 'artifact', id: '5f1c', hostType: 'artifact' })
  })

  it('reads a component by tag with fixed props', () => {
    expect(readArtifactOptions({ tag: 'wc-thread-picker', props: { 'thread-id': '42', 'readonly': true } }))
      .toEqual({ kind: 'component', tag: 'wc-thread-picker', props: { 'thread-id': '42', 'readonly': true } })
    expect(readArtifactOptions({ tag: 'wc-thread-picker' })).toEqual({ kind: 'component', tag: 'wc-thread-picker', props: {} })
  })

  it('refuses both forms at once, neither, an unknown type, a bad tag and props that are not an object', () => {
    expect(readArtifactOptions({ artifact_id: 'a', tag: 'wc-x' }).kind).toBe('invalid')
    expect(readArtifactOptions({}).kind).toBe('invalid')
    expect(readArtifactOptions({ artifact_id: 'a', artifact_type: 'widget' }).kind).toBe('invalid')
    expect(readArtifactOptions({ tag: 'script' }).kind).toBe('invalid')
    expect(readArtifactOptions({ tag: 'wc-x"><script>' }).kind).toBe('invalid')
    expect(readArtifactOptions({ tag: 'wc-x', props: ['a'] }).kind).toBe('invalid')
  })
})

describe('the four sources of the target', () => {
  it('reads a fixed artifact', () => {
    expect(readArtifactOptions({ artifact_id: 'fixed-1', artifact_type: 'page' }, { params: { pick: 'other' } }))
      .toEqual({ kind: 'artifact', id: 'fixed-1', hostType: 'page' })
  })

  it('reads an artifact from a parameter, and follows the parameter', () => {
    const options = { artifact_id: { $param: 'pick' }, artifact_type: 'page' }
    expect(readArtifactOptions(options, { params: { pick: 'a-1' } })).toEqual({ kind: 'artifact', id: 'a-1', hostType: 'page' })
    expect(readArtifactOptions(options, { params: { pick: 'a-2' } })).toEqual({ kind: 'artifact', id: 'a-2', hostType: 'page' })
  })

  it('reads an artifact from the record of the data input main', () => {
    const options = { artifact_type: 'component' }
    expect(readArtifactOptions(options, { record: { artifact_id: 'from-data' }, mainBound: true }))
      .toEqual({ kind: 'artifact', id: 'from-data', hostType: 'artifact' })
    // The fields of the record other than artifact_id and props do not matter.
    expect(readArtifactOptions(options, { record: { artifact_id: 'from-data', note: 'x' }, mainBound: true }).kind).toBe('artifact')
  })

  it('reads an installed component, with props from the options, from parameters and from the record', () => {
    const options = { tag: 'wc-thread-picker', props: { 'thread-id': { $param: 'thread' }, 'readonly': true, 'mode': 'a' } }
    expect(readArtifactOptions(options, { params: { thread: '42' } }))
      .toEqual({ kind: 'component', tag: 'wc-thread-picker', props: { 'thread-id': '42', 'readonly': true, 'mode': 'a' } })
    // A record key replaces the base key of the same name; the other base keys stay.
    expect(readArtifactOptions(options, { params: { thread: '42' }, record: { props: { mode: 'b', extra: 1 } }, mainBound: true }))
      .toEqual({ kind: 'component', tag: 'wc-thread-picker', props: { 'thread-id': '42', 'readonly': true, 'mode': 'b', 'extra': 1 } })
    // A record without props leaves the base as it is.
    expect(readArtifactOptions(options, { params: { thread: '42' }, record: {}, mainBound: true }).kind).toBe('component')
  })

  it('replaces a nested value whole and resolves only the top level', () => {
    const nested = { tag: 'wc-x', props: { cfg: { a: 1, b: { $param: 'p' } }, flag: { $param: 'p' } } }
    expect(readArtifactOptions(nested, { params: { p: 'v' } }))
      .toEqual({ kind: 'component', tag: 'wc-x', props: { cfg: { a: 1, b: { $param: 'p' } }, flag: 'v' } })
    expect(readArtifactOptions(nested, { params: { p: 'v' }, record: { props: { cfg: { c: 2 } } }, mainBound: true }))
      .toEqual({ kind: 'component', tag: 'wc-x', props: { cfg: { c: 2 }, flag: 'v' } })
    // A record value that looks like a marker stays literal.
    expect(readArtifactOptions({ tag: 'wc-x' }, { record: { props: { a: { $param: 'p' } } }, mainBound: true }))
      .toEqual({ kind: 'component', tag: 'wc-x', props: { a: { $param: 'p' } } })
  })

  it('takes a value of 0 or false from a parameter as a value', () => {
    expect(readArtifactOptions({ tag: 'wc-x', props: { n: { $param: 'n' }, b: { $param: 'b' } } }, { params: { n: 0, b: false } }))
      .toEqual({ kind: 'component', tag: 'wc-x', props: { n: 0, b: false } })
  })
})

describe('invalid_options', () => {
  it('refuses an artifact id from the record when the options also give an artifact_id or a tag', () => {
    const record = { artifact_id: 'r1' }
    for (const options of [{ artifact_id: 'fixed' }, { artifact_id: { $param: 'p' } }, { tag: 'wc-x' }]) {
      expect(readArtifactOptions(options, { record, mainBound: true, params: { p: 'v' } })).toMatchObject({ kind: 'invalid', field: 'artifact_id' })
    }
  })

  it('refuses a record without a usable artifact_id when the record is the source', () => {
    expect(readArtifactOptions({}, { record: {}, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'artifact_id' })
    expect(readArtifactOptions({}, { record: { artifact_id: '' }, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'artifact_id' })
    expect(readArtifactOptions({}, { record: { artifact_id: 7 }, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'artifact_id' })
    // No record yet is not a failure.
    expect(readArtifactOptions({}, { record: null, mainBound: true })).toEqual({ kind: 'empty' })
  })

  it('refuses a record props beside an artifact id, from any of the three sources', () => {
    const record = { props: { a: 1 } }
    expect(readArtifactOptions({ artifact_id: 'x' }, { record, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'props' })
    expect(readArtifactOptions({ artifact_id: { $param: 'p' } }, { record, mainBound: true, params: { p: 'v' } })).toMatchObject({ kind: 'invalid', field: 'props' })
    expect(readArtifactOptions({}, { record: { artifact_id: 'r', props: {} }, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'props' })
  })

  it('refuses props of the record that are not an object, and a merge over 16 KiB', () => {
    expect(readArtifactOptions({ tag: 'wc-x' }, { record: { props: ['a'] }, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'props' })
    const big = { blob: 'x'.repeat(MAX_PROPS_BYTES) }
    expect(readArtifactOptions({ tag: 'wc-x' }, { record: { props: big }, mainBound: true })).toMatchObject({ kind: 'invalid', field: 'props' })
    const fits = { blob: 'x'.repeat(MAX_PROPS_BYTES - 20) }
    expect(readArtifactOptions({ tag: 'wc-x' }, { record: { props: fits }, mainBound: true }).kind).toBe('component')
  })

  it('refuses an artifact_id that is not a text or a marker, and a parameter that holds no text', () => {
    expect(readArtifactOptions({ artifact_id: 7 })).toMatchObject({ kind: 'invalid', field: 'artifact_id' })
    expect(readArtifactOptions({ artifact_id: { $param: 'p' } }, { params: { p: 7 } })).toMatchObject({ kind: 'invalid', field: 'artifact_id' })
  })

  it('names the field of an unknown type and of a bad tag', () => {
    expect(readArtifactOptions({ artifact_id: 'a', artifact_type: 'widget' })).toMatchObject({ kind: 'invalid', field: 'artifact_type' })
    expect(readArtifactOptions({ tag: 'script' })).toMatchObject({ kind: 'invalid', field: 'tag' })
    expect(readArtifactOptions({ tag: 'wc-x', props: 'a' })).toMatchObject({ kind: 'invalid', field: 'props' })
  })

  it('shows an invalid value as the tile error with the code and the field', () => {
    const view = resolveArtifactView({ artifact_id: 'a', artifact_type: 'widget' }, {}, null)
    expect(view).toEqual({ kind: 'error', error: { code: 'invalid_options', message: 'artifact_type must be page or component.', field: 'artifact_type' } })
    expect(localStateOf(view)).toEqual({ status: 'error', error: { code: 'invalid_options', message: 'artifact_type must be page or component.', field: 'artifact_type' } })
  })
})

describe('a parameter without a value', () => {
  it('an artifact tile whose artifact_id parameter has no value shows the empty state', () => {
    const options = { artifact_id: { $param: 'pick' }, artifact_type: 'page' }
    for (const params of [{}, { pick: null }, { pick: '' }]) {
      const view = resolveArtifactView(options, params, null)
      expect(view).toEqual({ kind: 'empty' })
      expect(localStateOf(view)).toEqual({ status: 'empty' })
    }
    // With a value the tile shows the artifact.
    expect(resolveArtifactView(options, { pick: 'a-1' }, null)).toEqual({ kind: 'show', target: { kind: 'artifact', id: 'a-1', hostType: 'page' } })
  })

  it('an artifact tile whose props parameter has no value shows the empty state and loads no component', () => {
    const options = { tag: 'wc-thread-picker', props: { 'thread-id': { $param: 'thread' }, 'mode': 'a' } }
    for (const params of [{}, { thread: null }]) {
      const view = resolveArtifactView(options, params, null)
      // No target at all: the tile mounts nothing, and the marker is not dropped from the props.
      expect(view).toEqual({ kind: 'empty' })
      expect(localStateOf(view)).toEqual({ status: 'empty' })
    }
    expect(resolveArtifactView(options, { thread: '42' }, null)).toEqual({ kind: 'show', target: { kind: 'component', tag: 'wc-thread-picker', props: { 'thread-id': '42', 'mode': 'a' } } })
  })

  it('needs a value for every props parameter, also for a key that the record replaces', () => {
    const options = { tag: 'wc-x', props: { a: { $param: 'pa' }, b: { $param: 'pb' } } }
    const main = { status: 'ready' as const, data: { props: { a: 'from-record' } }, error: null }
    // pa has no value: the tile stays empty and loads no component, although the record gives `a`.
    expect(resolveArtifactView(options, { pa: null, pb: 'v' }, main)).toEqual({ kind: 'empty' })
    expect(resolveArtifactView(options, { pb: 'v' }, main)).toEqual({ kind: 'empty' })
    expect(resolveArtifactView(options, { pa: 'x', pb: null }, main)).toEqual({ kind: 'empty' })
    // With every value present, the record's key replaces the parameter's value.
    expect(resolveArtifactView(options, { pa: 'x', pb: 'v' }, main)).toEqual({ kind: 'show', target: { kind: 'component', tag: 'wc-x', props: { a: 'from-record', b: 'v' } } })
  })
})

describe('the optional input main', () => {
  const fromData = { artifact_type: 'page' }
  const ready = (data: unknown) => ({ status: 'ready' as const, data, error: null })

  it('waits while main loads or computes without data, and shows once the record is there', () => {
    expect(resolveArtifactView(fromData, {}, { status: 'loading', data: null, error: null })).toEqual({ kind: 'wait', status: 'loading' })
    expect(resolveArtifactView(fromData, {}, { status: 'computing', data: null, error: null })).toEqual({ kind: 'wait', status: 'computing' })
    expect(resolveArtifactView(fromData, {}, ready({ artifact_id: 'r1' }))).toEqual({ kind: 'show', target: { kind: 'artifact', id: 'r1', hostType: 'page' } })
    expect(resolveArtifactView(fromData, {}, { status: 'refreshing', data: { artifact_id: 'r1' }, error: null }).kind).toBe('show')
  })

  it('shows empty when main has no record and the record is the source', () => {
    expect(resolveArtifactView(fromData, {}, { status: 'empty', data: null, error: null })).toEqual({ kind: 'empty' })
  })

  it('promotes any failure of main when the record is the source', () => {
    const error = { code: 'source_error', message: 'The data could not be read.' }
    expect(resolveArtifactView(fromData, {}, { status: 'error', data: null, error })).toEqual({ kind: 'error', error })
    expect(resolveArtifactView(fromData, {}, { status: 'denied', data: null, error: { code: 'denied', message: 'No.' } }).kind).toBe('denied')
  })

  it('promotes only invalid_options when main offers props to a tag', () => {
    const options = { tag: 'wc-x', props: { a: 1 } }
    const other = { code: 'source_error', message: 'The data could not be read.' }
    expect(resolveArtifactView(options, {}, { status: 'error', data: null, error: other }).kind).toBe('show')
    const invalidOptions = { code: 'invalid_options', message: 'props are not an object.', field: 'props' }
    expect(resolveArtifactView(options, {}, { status: 'error', data: null, error: invalidOptions })).toEqual({ kind: 'error', error: invalidOptions })
  })

  it('the helper reports a failed optional main as partial until the tile sets its own error state', async () => {
    vi.useFakeTimers()
    try {
      const envelope = { state: 'failed', error: { code: 'invalid_options', message: 'The record has no artifact_id.', input: 'main', field: 'artifact_id' } }
      const http = { get: () => Promise.resolve({ status: 200, data: envelope }), post: () => Promise.reject(new Error('unused')) }
      const emitted: RenderStateDetail[] = []
      const config = parseTileAttributes({
        'tile-id': 'art',
        'request-id': 'r1:art',
        'options': { artifact_type: 'page' },
        'data-sources': { main: { url: '/pts/main', args: {}, required: false } },
      })
      const controller = createTileController(
        config,
        { http, subscribe: () => () => {}, confirm: async () => true, uuid: () => 'u', isVisible: () => true },
        (name, detail) => {
          if (name === 'render-state')
            emitted.push(detail as RenderStateDetail)
        },
        () => {},
        {},
        { optionalInputs: ['main'] },
      )
      controller.start()
      await vi.advanceTimersByTimeAsync(0)
      // On its own the helper treats the failed optional input as partial.
      expect(emitted[emitted.length - 1]).toMatchObject({ status: 'ready', completeness: 'partial', missing_inputs: ['main'] })
      // The tile promotes it.
      const main = controller.snapshot().inputs.main
      const view = resolveArtifactView(config.options, config.params, { status: main.status, data: main.data, error: main.error })
      controller.setLocal(localStateOf(view))
      const last = emitted[emitted.length - 1]
      expect(last.status).toBe('error')
      expect(last.error).toEqual({ code: 'invalid_options', message: 'The record has no artifact_id.', field: 'artifact_id' })
      expect(last.completeness).toBeUndefined()
      expect(last.missing_inputs).toBeUndefined()
      controller.dispose()
    }
    finally {
      vi.useRealTimers()
    }
  })
})

describe('hostTypeOf', () => {
  it('accepts page, component and the Host\'s own artifact', () => {
    expect([hostTypeOf('page'), hostTypeOf('component'), hostTypeOf('artifact'), hostTypeOf(undefined)]).toEqual(['page', 'artifact', 'artifact', 'artifact'])
    expect(hostTypeOf('x')).toBeNull()
  })
})

describe('the components of the dashboards', () => {
  // The same list as the registry of the module, so a new component cannot miss the rule.
  const own = [...readFileSync('../../../src/components/_index.yaml', 'utf8').matchAll(/^ +tag_name: (\S+)$/gm)].map(match => match[1])

  it('are no target of the artifact tile', () => {
    expect(own).toContain('dashboard-page-view')
    expect(own.length).toBeGreaterThanOrEqual(10)
    for (const tag of own) {
      const target = readArtifactOptions({ tag, props: {} })
      expect(target, tag).toMatchObject({ kind: 'invalid', field: 'tag' })
      expect(resolveArtifactView({ tag }, {}, null), tag).toMatchObject({ kind: 'error', error: { code: 'invalid_options', field: 'tag' } })
    }
    expect(readArtifactOptions({ tag: 'dash-of-another-module' }).kind).toBe('component')
  })
})

describe('propAttributes', () => {
  it('leaves out the names that the dashboards keep for themselves, in any case', () => {
    expect(propAttributes({ 'data-sources': {}, 'Actions': {}, 'allowed-tags': [], 'Allowed-Attributes': {}, 'thread-id': '42', 'action': 'kept' }))
      .toEqual([['thread-id', '42'], ['action', 'kept']])
  })

  it('drops every name that the browser runs as a script or a style, in any case', () => {
    expect(propAttributes({ onclick: 'alert(1)', OnClick: 'alert(1)', ONERROR: 'x', style: 'position:fixed', Style: 'x', label: 'kept', icon: 'kept' }))
      .toEqual([['label', 'kept'], ['icon', 'kept']])
  })

  it('writes text as it is, scalars as their text and objects as JSON, and drops null and unsafe names', () => {
    expect(propAttributes({ 'a': 'x', 'b': true, 'c': 3, 'd': { k: 1 }, 'e': [1], 'f': null, 'bad name': 'x', 'on"x': 'y' }))
      .toEqual([['a', 'x'], ['b', 'true'], ['c', '3'], ['d', '{"k":1}'], ['e', '[1]']])
  })
})
