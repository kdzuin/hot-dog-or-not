import type { AuditEventsState } from '@/audit'
import { cn } from '@/lib/cn'

export type AuditLogViewProps = {
  state: AuditEventsState
  className?: string
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'medium' })
}

/**
 * Shows the events of the Audit Log, read only, newest first.
 * A table on desktop, a list below `md`.
 */
export function AuditLogView({ state, className }: AuditLogViewProps) {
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

  const { events } = state

  return (
    <div className={cn('flex flex-col gap-4', className)}>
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
