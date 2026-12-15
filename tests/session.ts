import type { Session, SessionEvent } from '@deepseek-ai/dsh-session'

/**
 * A Session stand-in that holds what the plugin reads: the id, the header origin, and the event log.
 * Harness releases construct a Session in different ways, so these tests do not build a real one.
 */
export function testSession(id: string, origin?: 'subagent') {
  const events: SessionEvent[] = []
  const session = {
    id,
    header: origin === undefined ? {} : { origin },
    append<K extends SessionEvent['type']>(type: K, data: SessionEvent<K>['data']): SessionEvent<K> {
      const event = { type, seq: events.length, time: 0, data } as SessionEvent<K>
      events.push(event as SessionEvent)
      return event
    },
    snapshotEvents: (): SessionEvent[] => [...events],
  }
  return session as typeof session & Session
}
