export const AUDIT_ACTIONS = [
  'Image selected',
  'Inspection started',
  'Verdict issued',
  'Error',
  'Handover started',
  'Handover received',
  'Record exported',
] as const

export type AuditAction = (typeof AUDIT_ACTIONS)[number]

/** One entry of the Audit Log. Entries are append only. */
export interface AuditEvent {
  id: string
  /** ISO 8601. */
  timestamp: string
  operator: string
  action: AuditAction
  inspectionId?: string
}

export type NewAuditEvent = Pick<AuditEvent, 'action' | 'inspectionId'>

/** An append-only log. There is no edit and no delete. */
export interface AuditLog {
  append(event: NewAuditEvent): AuditEvent
  /** Newest first. */
  list(): Promise<AuditEvent[]>
}
