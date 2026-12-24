// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * What a person sees while a polish run uses their open page: a modal overlay on the page, and small lines at its end.
 * Both stand beside the element of the board, so no picture and no measurement of the board can hold them. This file only
 * draws; polishRun.ts decides when.
 */

export interface RunView {
  id: string
  state: string
  trigger: string
  overlay: boolean
  active: boolean
  round: number
  max_rounds: number
  minutes: number
}

export interface OverlayActions {
  show: () => void
  turnOff: () => void
  stop: () => void
}

export interface Overlay {
  element: HTMLElement
  update: (run: RunView) => void
  /** The run has ended and the page loads the final version. */
  finish: () => void
  /** The stop did not work, so the person can try again. */
  stopFailed: () => void
  remove: () => void
}

let count = 0

function make<K extends keyof HTMLElementTagNameMap>(owner: Document, tag: K, name: string, text = ''): HTMLElementTagNameMap[K] {
  const element = owner.createElement(tag)
  element.className = `dashboard-page__${name}`
  element.textContent = text
  return element
}

function button(owner: Document, name: string, text: string, press: () => void): HTMLButtonElement {
  const element = make(owner, 'button', name, text)
  element.type = 'button'
  element.addEventListener('click', press)
  return element
}

function minutesText(minutes: number): string {
  if (minutes < 1)
    return 'less than a minute so far'
  return minutes === 1 ? '1 minute so far' : `${minutes} minutes so far`
}

/** The focused element in the tree that holds the page. Undefined when the focus is at another place, for example a chat beside the page. */
function focusOnPage(root: HTMLElement): Element | null | undefined {
  const tree = root.getRootNode() as Document | ShadowRoot
  if (!root.ownerDocument.hasFocus())
    return undefined
  let active = tree.activeElement
  if (active && root.contains(active)) {
    // The control itself, and not the element of the board that holds it.
    while (active.shadowRoot?.activeElement)
      active = active.shadowRoot.activeElement
    return active
  }
  return tree === root.ownerDocument && (!active || active === root.ownerDocument.body) ? null : undefined
}

export function openOverlay(root: HTMLElement, board: HTMLElement, run: RunView, actions: OverlayActions): Overlay {
  const owner = root.ownerDocument
  const id = `dashboard-page-polish-${++count}`
  const element = make(owner, 'div', 'polish')
  element.setAttribute('role', 'dialog')
  element.setAttribute('aria-modal', 'true')
  element.setAttribute('aria-labelledby', `${id}-title`)
  element.setAttribute('aria-describedby', `${id}-text`)
  element.tabIndex = -1

  const card = make(owner, 'div', 'polish-card')
  const spinner = make(owner, 'div', 'polish-spinner')
  spinner.setAttribute('aria-hidden', 'true')
  const title = make(owner, 'h2', 'polish-title', 'An agent is testing the layout of this page')
  title.id = `${id}-title`
  const text = make(owner, 'p', 'polish-text', 'It checks the page in this tab at several sizes and improves it. You see the final result when it is ready. Please keep this tab open.')
  text.id = `${id}-text`
  const progress = make(owner, 'p', 'polish-progress')
  // A screen reader hears each new round, and not each minute.
  const round = owner.createElement('span')
  round.setAttribute('aria-live', 'polite')
  const time = owner.createElement('span')
  progress.append(round, time)

  const show = button(owner, 'polish-show', 'Show the page now', actions.show)
  const asked = run.trigger === 'user_request'
  const second = button(owner, 'polish-second', asked ? 'Stop the test' : 'Turn off automatic polish in my browser', () => {
    if (!asked)
      return actions.turnOff()
    // A disabled button loses the focus, and the focus must stay in the dialog.
    show.focus({ preventScroll: true })
    second.disabled = true
    note.textContent = ''
    actions.stop()
  })
  const note = make(owner, 'p', 'polish-note', asked ? '' : 'You can turn it on again at the end of this page.')
  if (asked)
    note.setAttribute('role', 'alert')
  else
    second.setAttribute('aria-describedby', note.id = `${id}-note`)
  card.append(spinner, title, text, progress, show, second, note)
  element.append(card)

  element.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      actions.show()
    }
    else if (event.key === 'Tab') {
      const stops = [show, second].filter(item => !item.disabled && !item.hidden)
      const tree = element.getRootNode() as Document | ShadowRoot
      const at = stops.indexOf(tree.activeElement as HTMLButtonElement)
      const next = event.shiftKey ? (at <= 0 ? stops.length - 1 : at - 1) : (at + 1) % stops.length
      event.preventDefault()
      stops[next]?.focus()
    }
  })

  const before = focusOnPage(root)
  const wasInert = board.inert
  board.inert = true
  root.classList.add('dashboard-page--polish')
  root.append(element)
  if (before !== undefined)
    show.focus({ preventScroll: true })

  function update(next: RunView): void {
    const label = next.max_rounds > 0 ? `Round ${next.round} of ${next.max_rounds}` : `Round ${next.round}`
    if (round.textContent !== label)
      round.textContent = label
    time.textContent = `, ${minutesText(next.minutes)}`
  }
  update(run)

  return {
    element,
    update,
    finish() {
      title.textContent = 'The layout test is finished'
      text.textContent = 'The page loads its final version.'
      progress.hidden = true
      note.textContent = ''
      if ((element.getRootNode() as Document | ShadowRoot).activeElement === second)
        show.focus({ preventScroll: true })
      second.hidden = true
    },
    stopFailed() {
      second.disabled = false
      note.textContent = 'The test could not be stopped. Try again.'
    },
    remove() {
      const focused = element.contains((element.getRootNode() as Document | ShadowRoot).activeElement)
      element.remove()
      root.classList.remove('dashboard-page--polish')
      board.inert = wasInert
      if (focused && before instanceof HTMLElement && before.isConnected)
        before.focus({ preventScroll: true })
    },
  }
}

/**
 * Says at the lower edge of the visible page that a new version is ready. It takes no space from the board and no focus.
 * Returns the function that removes it.
 */
export function showBar(root: HTMLElement, board: HTMLElement, show: () => void, dismiss: () => void): () => void {
  const owner = root.ownerDocument
  const place = make(owner, 'div', 'bar-place')
  const bar = make(owner, 'div', 'bar')
  const text = owner.createElement('span')
  text.setAttribute('role', 'status')
  const close = button(owner, 'bar-close', '×', dismiss)
  close.setAttribute('aria-label', 'Close this message')
  bar.append(text, button(owner, 'line-action', 'Show it', show), close)
  place.append(bar)
  board.after(place)
  // A screen reader reads a text that changes inside an element that is there already.
  text.textContent = 'The final version of this page is ready.'
  return () => place.remove()
}

export interface Line {
  text: string
  action?: string
  press?: () => void
}

/** The small lines at the end of the page, under the board. An empty list removes them. */
export function showLines(root: HTMLElement, lines: Line[]): void {
  root.querySelector(':scope > .dashboard-page__lines')?.remove()
  root.classList.toggle('dashboard-page--lines', lines.length > 0)
  if (!lines.length)
    return
  const owner = root.ownerDocument
  const box = make(owner, 'div', 'lines')
  box.setAttribute('role', 'status')
  for (const line of lines) {
    const row = make(owner, 'p', 'line')
    row.append(line.text)
    if (line.action && line.press)
      row.append(' ', button(owner, 'line-action', line.action, line.press))
    box.append(row)
  }
  root.append(box)
}
