import { useId, useState } from 'react'
import { AUDIT_ACTIONS, type AuditAction, type AuditEventsState } from '@/audit'
import { cn } from '@/lib/cn'

export type AuditLogViewProps = {
  state: AuditEventsState
  className?: string
}

const ALL = 'all'

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
}

/**
 * Shows the events of the Audit Log, read only, newest first.
 * A table on desktop, a list below `md`. The Operator can filter by action.
 */
export function AuditLogView({ state, className }: AuditLogViewProps) {
  const filterId = useId()
  const [action, setAction] = useState<AuditAction | typeof ALL>(ALL)

  if (state.status === 'loading') {
    return (
      <p role="status" className={cn('text-muted', className)}>
        Loading the Audit Log…
      </p>
    )
  }
  if (state.status === 'error') {
    return (
      <p role="alert" className={cn('text-danger', className)}>
        Cannot load the Audit Log. {state.message}
      </p>
    )
  }

  const events =
    action === ALL ? state.events : state.events.filter((event) => event.action === action)

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <div className="flex flex-col gap-1">
        <label htmlFor={filterId} className="text-sm font-medium">
          Action
        </label>
        <select
          id={filterId}
          value={action}
          onChange={(e) => setAction(e.target.value as AuditAction | typeof ALL)}
          className="h-10 rounded-lg border border-border bg-transparent px-3 text-sm focus-visible:outline-2 focus-visible:outline-accent md:w-64"
        >
          <option value={ALL}>All actions</option>
          {AUDIT_ACTIONS.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      {events.length === 0 ? (
        <p className="text-muted">No audit events.</p>
      ) : (
        <>
          <table className="hidden w-full text-left text-sm md:table">
            <thead className="border-b border-border text-muted">
              <tr>
                <th className="py-2 pr-4 font-medium">Time</th>
                <th className="py-2 pr-4 font-medium">Operator</th>
                <th className="py-2 pr-4 font-medium">Action</th>
                <th className="py-2 font-medium">Inspection ID</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event.id} className="border-b border-border">
                  <td className="py-2 pr-4 whitespace-nowrap">
                    <time dateTime={event.timestamp}>{formatTime(event.timestamp)}</time>
                  </td>
                  <td className="py-2 pr-4">{event.operator}</td>
                  <td className="py-2 pr-4">{event.action}</td>
                  <td className="py-2 font-mono text-xs break-all">{event.inspectionId ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="flex flex-col gap-2 md:hidden" aria-label="Audit events">
            {events.map((event) => (
              <li
                key={event.id}
                className="flex flex-col gap-1 rounded-lg border border-border p-3"
              >
                <span className="font-medium">{event.action}</span>
                <span className="text-sm text-muted">
                  <time dateTime={event.timestamp}>{formatTime(event.timestamp)}</time> ·{' '}
                  {event.operator}
                </span>
                {event.inspectionId && (
                  <span className="font-mono text-xs break-all">{event.inspectionId}</span>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
