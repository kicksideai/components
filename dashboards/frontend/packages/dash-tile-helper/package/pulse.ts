// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Finds out that the server was away, without the WebSocket.
 *
 * A tile whose messages arrive asks for nothing: it trusts its subscription until the next renewal, up to 30 s later. A
 * server that stops takes the subscription and the WebSocket with it. The host opens no new WebSocket when the server
 * closed it in good order (code 1000), so no `@reconnect` comes either. One small request for the whole page closes this
 * gap: while tiles trust their subscriptions, the first of them asks every PULSE_MS. When the server did not answer and
 * then answers again, every tile renews its subscription at once.
 */

/** The time between two requests of the page. */
export const PULSE_MS = 2000
/**
 * The longest wait after a request that reached no server. The growing waits protect a server that answers with errors. A
 * server that is away gains nothing from them, and they would keep old data on screen long after it is back.
 */
export const NO_ANSWER_RETRY_MS = 2000
/** A proxy can hold a request while the server restarts. A server that needs longer than this for its small answer counts as away. */
const ANSWER_WAIT_MS = 5000

export interface PulseMember {
  /** Asks the server for a sign of life (`?pulse=1`). Any answer counts. The signal ends the request. */
  ask: (signal: AbortSignal) => Promise<{ status: number, data: unknown }>
  isVisible: () => boolean
  /** The server was away and is back. */
  onBack: () => void
}

/** True for the answers that a proxy gives when the server behind it is away. An answer of the engine names its state or its error. */
export function isServerAway(res: { status: number, data: unknown }): boolean {
  if (res.status !== 502 && res.status !== 503 && res.status !== 504)
    return false
  const body = typeof res.data === 'object' && res.data !== null ? res.data as Record<string, unknown> : {}
  return body.state === undefined && body.error === undefined
}

interface Pulse {
  members: Set<PulseMember>
  timer: ReturnType<typeof setTimeout> | undefined
  away: boolean
  /** Ends the request that is out. The pulse has one request or one timer at a time. */
  asking: AbortController | undefined
}

/** The tile packages of a page carry their own copy of the helper and share one pulse. The number is the version of its form. */
const REGISTRY_KEY = Symbol.for('kickside.dashboards.pulse/1')

function pulseOf(): Pulse {
  const holder = globalThis as unknown as Record<symbol, Pulse | undefined>
  holder[REGISTRY_KEY] ??= { members: new Set(), timer: undefined, away: false, asking: undefined }
  return holder[REGISTRY_KEY]
}

function schedule(pulse: Pulse) {
  if (pulse.timer !== undefined || pulse.asking || pulse.members.size === 0)
    return
  pulse.timer = setTimeout(() => void beat(pulse), PULSE_MS)
}

async function beat(pulse: Pulse) {
  pulse.timer = undefined
  const [first] = pulse.members
  if (first?.isVisible()) {
    const asking = new AbortController()
    pulse.asking = asking
    const deadline = setTimeout(() => asking.abort(), ANSWER_WAIT_MS)
    let away = false
    try {
      away = isServerAway(await first.ask(asking.signal))
    }
    catch {
      away = true
    }
    clearTimeout(deadline)
    // The last tile left while the request was out. A tile that joined since has started its own turn.
    if (pulse.asking !== asking)
      return
    pulse.asking = undefined
    const back = pulse.away && !away
    pulse.away = away
    if (back) {
      for (const member of [...pulse.members])
        member.onBack()
    }
  }
  schedule(pulse)
}

/** Join while messages arrive. Returns the function that leaves. */
export function joinPulse(member: PulseMember): () => void {
  const pulse = pulseOf()
  pulse.members.add(member)
  schedule(pulse)
  return () => {
    pulse.members.delete(member)
    if (pulse.members.size > 0)
      return
    pulse.away = false
    if (pulse.timer !== undefined)
      clearTimeout(pulse.timer)
    pulse.timer = undefined
    pulse.asking?.abort()
    pulse.asking = undefined
  }
}
