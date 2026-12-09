import { describe, expect, it } from 'vitest'
import { createMockHistory, SEED_ENTRIES } from './mock'

describe('createMockHistory', () => {
  it('lists the seeded entries, newest first', async () => {
    const entries = await createMockHistory({ latencyMs: 0 }).list()
    expect(entries.map((e) => e.inspectionId)).toEqual(SEED_ENTRIES.map((e) => e.inspectionId))
  })

  it('lists an appended entry first', async () => {
    const history = createMockHistory({ latencyMs: 0 })
    const entry = { ...SEED_ENTRIES[0], inspectionId: 'new', timestamp: '2026-12-10T00:00:00.000Z' }
    history.append(entry)
    expect((await history.list())[0]).toEqual(entry)
  })

  it('rejects when configured to fail', async () => {
    await expect(createMockHistory({ latencyMs: 0, fail: true }).list()).rejects.toThrow()
  })
})
