import { useAuditEvents } from '@/audit'
import { AuditLogView } from '@/components/AuditLogView'

export function AuditLog() {
  const state = useAuditEvents()
  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Audit Log</h1>
        <p className="text-sm text-muted">
          A chronological record of each action in this application, from Image selection to Verdict
          or Error. The log supports review and accountability of all Inspections.
        </p>
      </header>
      <AuditLogView state={state} />
    </div>
  )
}
