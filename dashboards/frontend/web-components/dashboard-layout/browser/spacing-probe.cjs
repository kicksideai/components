// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Browser-side geometry check. Walk open shadow roots and same-origin frames.
function measureSpacing() {
  const style = e => e.ownerDocument.defaultView.getComputedStyle(e)
  const visible = e => {
    const rect = e.getBoundingClientRect()
    if (e.tagName !== 'SLOT' && (!e.getClientRects().length || rect.width <= 0 || rect.height <= 0)) return false
    for (let n = e; n; n = n.assignedSlot || n.parentElement || n.getRootNode().host || n.ownerDocument.defaultView.frameElement) {
      const s = style(n)
      if (s.display === 'none' || s.visibility === 'hidden' || s.visibility === 'collapse' || Number(s.opacity) === 0
        || s.clipPath === 'inset(50%)' || s.clip === 'rect(0px, 0px, 0px, 0px)') return false
    }
    return true
  }
  const descendants = root => [...root.querySelectorAll('*')].flatMap(e => [e, ...(e.shadowRoot ? descendants(e.shadowRoot) : []), ...(e.tagName === 'IFRAME' && e.contentDocument ? descendants(e.contentDocument) : [])])
  const all = descendants(document)
  const bounds = root => {
    let first = Infinity, last = -Infinity
    const intersect = (a, b) => ({ left: Math.max(a.left, b.left), top: Math.max(a.top, b.top),
      right: Math.min(a.right, b.right), bottom: Math.min(a.bottom, b.bottom) })
    const visit = (scope, offset = { x: 0, y: 0 }, scale = { x: 1, y: 1 }, clip = { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity }) => {
      const project = r => ({ left: offset.x + r.left * scale.x, top: offset.y + r.top * scale.y,
        right: offset.x + r.right * scale.x, bottom: offset.y + r.bottom * scale.y })
      const clipping = (e, inherited, overflow) => {
        if (!e.getClientRects().length) return inherited
        const s = style(e), r = e.getBoundingClientRect()
        const paint = /\b(paint|strict|content)\b/.test(s.contain)
        const x = paint || (overflow && /^(hidden|clip|auto|scroll)$/.test(s.overflowX))
        const y = paint || (overflow && /^(hidden|clip|auto|scroll)$/.test(s.overflowY))
        const sx = e.offsetWidth ? r.width / e.offsetWidth : 1, sy = e.offsetHeight ? r.height / e.offsetHeight : 1
        const padding = project({ left: r.left + e.clientLeft * sx, top: r.top + e.clientTop * sy,
          right: r.left + (e.clientLeft + e.clientWidth) * sx, bottom: r.top + (e.clientTop + e.clientHeight) * sy })
        let result = intersect(inherited, { left: x ? padding.left : -Infinity, right: x ? padding.right : Infinity,
          top: y ? padding.top : -Infinity, bottom: y ? padding.bottom : Infinity })
        // Simple rectangular clip paths. Rounded corners keep the same bounds.
        const inset = /^inset\(([^()]+)\)$/.exec(s.clipPath)
        const values = inset?.[1].split(/\s+round\s+/)[0].trim().split(/\s+/)
        if (values?.length >= 1 && values.length <= 4 && values.every(v => /^-?(?:\d*\.)?\d+(?:px|%)?$/.test(v))) {
          const [t, right = t, b = t, left = right] = values
          const length = (v, size) => parseFloat(v) * (v.endsWith('%') ? size / 100 : 1)
          result = intersect(result, project({ left: r.left + length(left, r.width), top: r.top + length(t, r.height),
            right: r.right - length(right, r.width), bottom: r.bottom - length(b, r.height) }))
        }
        return result
      }
      const accumulate = (r, clip) => {
        const clipped = intersect(project(r), clip)
        if (clipped.right <= clipped.left || clipped.bottom <= clipped.top) return
        first = Math.min(first, clipped.top); last = Math.max(last, clipped.bottom)
      }
      const walk = (node, clip) => {
        if (node.nodeType === 3) {
          const parent = node.assignedSlot || node.parentElement || node.getRootNode().host
          if (!node.textContent.trim() || !parent || !visible(parent)) return
          const range = node.ownerDocument.createRange(); range.selectNodeContents(node)
          for (const r of range.getClientRects()) if (r.width > 0 && r.height > 0) accumulate(r, clip)
          return
        }
        if (node.nodeType !== 1) {
          for (const child of node.childNodes) walk(child, clip)
          return
        }
        const e = node
        const leaf = e.matches('canvas,svg,img,input,select,textarea,button')
        // Overflow clips descendants, not the border box of a measured control.
        clip = clipping(e, clip, !leaf)
        if (e.tagName === 'SLOT') {
          if (style(e).display === 'none') return
          const assigned = e.assignedNodes({ flatten: true })
          for (const child of assigned.length ? assigned : e.childNodes) walk(child, clip)
          return
        }
        if (!visible(e) || e.matches('style,script,template')) return
        // Measure the composed tree's leaves, never a shadow host's box or
        // unassigned light DOM hidden by its shadow content.
        if (e.shadowRoot) { walk(e.shadowRoot, clip); return }
        if (leaf) {
          accumulate(e.getBoundingClientRect(), clip)
          return
        }
        if (e.tagName === 'IFRAME' && e.contentDocument) {
          const r = e.getBoundingClientRect()
          const frameScale = { x: e.offsetWidth ? r.width / e.offsetWidth : 1, y: e.offsetHeight ? r.height / e.offsetHeight : 1 }
          const nextOffset = { x: offset.x + (r.left + e.clientLeft * frameScale.x) * scale.x,
            y: offset.y + (r.top + e.clientTop * frameScale.y) * scale.y }
          const nextScale = { x: scale.x * frameScale.x, y: scale.y * frameScale.y }
          const viewport = { left: nextOffset.x, top: nextOffset.y,
            right: nextOffset.x + e.clientWidth * nextScale.x, bottom: nextOffset.y + e.clientHeight * nextScale.y }
          visit(e.contentDocument, nextOffset, nextScale, intersect(clip, viewport))
          return
        }
        for (const child of e.childNodes) walk(child, clip)
      }
      // Start inside the tile/header; the board's own scroll viewport must not
      // exclude tiles below the fold from the spacing check.
      walk(scope, clip)
    }
    visit(root)
    return { top: first, bottom: last }
  }
  const board = all.find(e => e.matches('.board'))
  const frames = descendants(board).filter(e => e.matches('.frame:not(.frame--inline)'))
  const tiles = frames.map(e => {
    const content = e.querySelector('.frame__tile'), box = content.getBoundingClientRect()
    const extent = bounds(content), last = extent.bottom
    return { id: e.dataset.tileId, height: box.height, top: extent.top, bottom: box.bottom, last, empty: Number.isFinite(last) ? Math.max(0, box.bottom - last) : box.height }
  })
  const header = board.querySelector('.board__header')
  const first = Math.min(...[...board.querySelectorAll('.frame:not(.frame--inline)')].map(e => e.getBoundingClientRect().top))
  const growth = tiles.find(t => t.id === 'growth'), notes = tiles.find(t => t.id === 'supporting')
  const plot = descendants(board).find(e => e.matches('dash-echarts[tile-id="daily"]'))?.shadowRoot
  const context = plot?.querySelector('[data-chart-context]'), viewport = plot?.querySelector('.dash-chart__viewport-group')
  const boxes = frames.map(e => ({ id: e.dataset.tileId, rect: e.getBoundingClientRect(),
    before: parseFloat(style(e).marginBlockStart) || 0, after: parseFloat(style(e).marginBlockEnd) || 0 }))
  // Check each occupied column, including a later tile spanning several columns.
  // Do not project normal horizontal gutters into empty vertical columns.
  const canvas = board.querySelector('[data-board-canvas]') || board
  const end = canvas.getBoundingClientRect().bottom
  const between = boxes.flatMap(tile => {
    const below = boxes.filter(next => next.rect.top > tile.rect.top + 0.5
      && next.rect.right > tile.rect.left + 0.5 && next.rect.left < tile.rect.right - 0.5)
    const edges = [...new Set([tile.rect.left, tile.rect.right, ...below.flatMap(next =>
      [Math.max(tile.rect.left, next.rect.left), Math.min(tile.rect.right, next.rect.right)])])].sort((a, b) => a - b)
    return edges.slice(0, -1).flatMap((left, i) => {
      const right = edges[i + 1]
      if (right - left <= 0.5) return []
      const x = (left + right) / 2
      const next = below.filter(item => item.rect.left <= x && item.rect.right >= x).sort((a, b) => a.rect.top - b.rect.top)[0]
      if (below.some(item => item.rect.top < (next ? next.rect.top : end) - 0.5 && item.rect.bottom > tile.rect.bottom
        && right - left <= item.before + item.after + 0.5
        && (Math.abs(item.rect.left - right) <= item.before + tile.after + 0.5
          || Math.abs(item.rect.right - left) <= item.after + tile.before + 0.5))) return []
      const gap = (next ? next.rect.top : end) - tile.rect.bottom
      const normal = tile.after + (next ? next.before : 0)
      return [{ id: tile.id, next: next?.id || null, left, right, gap, normal, excess: Math.max(0, gap - normal) }]
    })
  })
  return { header: first - bounds(header).bottom, tiles, between,
    growthNoteGap: growth && notes ? notes.top - growth.last : null,
    plotContextGap: context && viewport ? context.getBoundingClientRect().top - viewport.getBoundingClientRect().bottom : null }
}
function assertSpacing(result, limit = 32, { columnEnds = [] } = {}) {
  const failures = result.tiles.filter(t => t.empty > limit)
  // An explicitly independent column may end before an adjacent analysis.
  // Keep its measured gap in the result, but do not require it to fill the row.
  const between = result.between.filter(gap => gap.excess > limit && !columnEnds.includes(gap.id))
  if (result.header > limit || failures.length || between.length) throw new Error(`Empty space exceeds ${limit}px: ${JSON.stringify({ header: result.header, tiles: failures, between })}`)
}
module.exports = { measureSpacing, assertSpacing }
