// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Bind an existing wc-schema-form to one keyed row. Preserve host-only keys.
export function bindSchemaRow(widget, session, section, rowId, schema) {
  const row = () => session.draft[section].find((r) => r.id === rowId)
  const fields = Object.keys(schema.properties)
  widget.setAttribute('schema', JSON.stringify(schema))
  widget.setAttribute(
    'config',
    JSON.stringify(
      Object.fromEntries(
        fields.filter((k) => Object.hasOwn(row().values, k)).map((k) => [k, row().values[k]]),
      ),
    ),
  )
  function update({ detail }) {
    if (!row()) return
    for (const field of fields) {
      const path = { section, rowId, field }
      const values = row().values
      if (!Object.hasOwn(detail, field)) {
        if (Object.hasOwn(values, field)) session.patch({ op: 'unset', path })
      } else if (
        !Object.hasOwn(values, field) ||
        JSON.stringify(detail[field]) !== JSON.stringify(values[field])
      ) {
        session.patch({ op: 'set', path, value: detail[field] })
      }
    }
  }
  widget.addEventListener('config-changed', update)
  return () => widget.removeEventListener('config-changed', update)
}
