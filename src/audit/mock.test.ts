import { describe, expect, it } from 'vitest'
import { createMockAuditLog, MOCK_OPERATOR } from './mock'

describe('createMockAuditLog', () => {
  it('appends events and lists them newest first', async () => {
    let t = 0
    const log = createMockAuditLog({
      seed: [],
      latencyMs: 0,
      now: () => new Date(Date.UTC(2026, 0, 1, 0, 0, t++)),
    })
    log.append({ action: 'Inspection started' })
    log.append({ action: 'Verdict issued', inspectionId: 'abc' })
    const events = await log.list()
    expect(events.map((e) => e.action)).toEqual(['Verdict issued', 'Inspection started'])
    expect(events[0]).toMatchObject({ operator: MOCK_OPERATOR, inspectionId: 'abc' })
  })

  it('keeps entries read only', () => {
    const log = createMockAuditLog({ seed: [], latencyMs: 0 })
    expect(Object.isFrozen(log.append({ action: 'Error' }))).toBe(true)
  })

  it('rejects when it fails', async () => {
    await expect(createMockAuditLog({ latencyMs: 0, fail: true }).list()).rejects.toThrow()
  })
})
