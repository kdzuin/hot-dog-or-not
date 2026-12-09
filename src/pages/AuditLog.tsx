import { useAuditEvents } from '@/audit'
import { AuditLogView } from '@/components/AuditLogView'

export function AuditLog() {
  const state = useAuditEvents()
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Audit Log</h1>
      <AuditLogView state={state} />
    </div>
  )
}
