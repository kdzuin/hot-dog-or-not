import { useEffect, useState } from 'react'
import { auditLog as defaultLog } from './mock'
import type { AuditEvent, AuditLog } from './types'

export type AuditEventsState =
  | { status: 'loading' }
  | { status: 'loaded'; events: AuditEvent[] }
  | { status: 'error'; message: string }

/** Loads the events of an Audit Log once. */
export function useAuditEvents(log: AuditLog = defaultLog): AuditEventsState {
  const [state, setState] = useState<AuditEventsState>({ status: 'loading' })
  useEffect(() => {
    let live = true
    log.list().then(
      (events) => {
        if (live) setState({ status: 'loaded', events })
      },
      (error: unknown) => {
        if (live)
          setState({
            status: 'error',
            message: error instanceof Error ? error.message : String(error),
          })
      },
    )
    return () => {
      live = false
    }
  }, [log])
  return state
}
