import type { AuditEvent, AuditLog } from './types'

/** The MVP has no sign-in, so every new event has this Operator. */
export const MOCK_OPERATOR = 'Operator 1'

export interface MockAuditLogOptions {
  seed?: AuditEvent[]
  latencyMs?: number
  fail?: boolean
  now?: () => Date
  createId?: () => string
}

const INSPECTION_ID = '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d'

export const seedEvents: AuditEvent[] = [
  {
    id: 'seed-1',
    timestamp: '2026-12-08T09:00:00.000Z',
    operator: MOCK_OPERATOR,
    action: 'Image selected',
  },
  {
    id: 'seed-2',
    timestamp: '2026-12-08T09:00:01.000Z',
    operator: MOCK_OPERATOR,
    action: 'Inspection started',
  },
  {
    id: 'seed-3',
    timestamp: '2026-12-08T09:00:02.000Z',
    operator: MOCK_OPERATOR,
    action: 'Verdict issued',
    inspectionId: INSPECTION_ID,
  },
  {
    id: 'seed-4',
    timestamp: '2026-12-08T09:01:00.000Z',
    operator: MOCK_OPERATOR,
    action: 'Record exported',
    inspectionId: INSPECTION_ID,
  },
  {
    id: 'seed-5',
    timestamp: '2026-12-08T10:30:00.000Z',
    operator: 'Operator 2',
    action: 'Handover started',
  },
  {
    id: 'seed-6',
    timestamp: '2026-12-08T10:30:09.000Z',
    operator: 'Operator 2',
    action: 'Handover received',
  },
  { id: 'seed-7', timestamp: '2026-12-08T10:30:12.000Z', operator: 'Operator 2', action: 'Error' },
]

/** An in-memory Audit Log. */
export function createMockAuditLog({
  seed = seedEvents,
  latencyMs = 300,
  fail = false,
  now = () => new Date(),
  createId = () => crypto.randomUUID(),
}: MockAuditLogOptions = {}): AuditLog {
  const events: AuditEvent[] = [...seed]
  return {
    append(event) {
      const entry: AuditEvent = Object.freeze({
        ...event,
        id: createId(),
        timestamp: now().toISOString(),
        operator: MOCK_OPERATOR,
      })
      events.push(entry)
      return entry
    },
    async list() {
      await new Promise((resolve) => setTimeout(resolve, latencyMs))
      if (fail) throw new Error('The Audit Log is not available.')
      return [...events].sort((a, b) => b.timestamp.localeCompare(a.timestamp))
    },
  }
}

/** The Audit Log of the app. */
export const auditLog: AuditLog = createMockAuditLog()
