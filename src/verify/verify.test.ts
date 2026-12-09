import { describe, expect, it } from 'vitest'
import {
  SEED_RECORDS,
  VerificationError,
  createMockVerifier,
  isInspectionId,
  normalizeInspectionId,
  parseMockVerifierConfig,
} from '.'

const id = SEED_RECORDS[0].inspectionId

describe('Inspection ID', () => {
  it('trims spaces and lower-cases', () => {
    expect(normalizeInspectionId(`  ${id.toUpperCase()} \n`)).toBe(id)
  })
  it('accepts a UUID and rejects other values', () => {
    expect(isInspectionId(` ${id} `)).toBe(true)
    expect(isInspectionId('abc')).toBe(false)
    expect(isInspectionId('')).toBe(false)
  })
})

describe('mock verifier', () => {
  it('verifies a seeded record', async () => {
    const result = await createMockVerifier({ latencyMs: 0 }).verify(id)
    expect(result).toEqual({ status: 'verified', record: SEED_RECORDS[0] })
  })
  it('reports an unknown ID as not found', async () => {
    const other = '00000000-0000-4000-8000-000000000000'
    expect(await createMockVerifier({ latencyMs: 0 }).verify(other)).toEqual({
      status: 'not-found',
      inspectionId: other,
    })
  })
  it('rejects with a VerificationError when it fails', async () => {
    await expect(createMockVerifier({ latencyMs: 0, fail: true }).verify(id)).rejects.toThrow(
      VerificationError,
    )
  })
  it('reads ?fail from URL params', () => {
    expect(parseMockVerifierConfig(new URLSearchParams('fail=1')).fail).toBe(true)
  })
})
