import { describe, expect, it } from 'vitest'
import type { InspectionRecord } from './machine'
import { formatConfidence, isLowConfidence, recordFileName, recordToJson } from './record'

const record: InspectionRecord = {
  inspectionId: '3f2a9c1e-0000-4000-8000-000000000001',
  timestamp: '2026-12-09T10:15:00.000Z',
  verdict: 'Hot Dog',
  confidence: 0.934,
  classifierVersion: 'mock-1.0.0',
  imageHash: 'ab'.repeat(32),
}

describe('recordToJson', () => {
  it('round-trips every field of the Inspection record', () => {
    expect(JSON.parse(recordToJson(record))).toEqual(record)
  })
})

describe('recordFileName', () => {
  it('names the file after the Inspection ID', () => {
    expect(recordFileName(record)).toBe(`inspection-${record.inspectionId}.json`)
  })
})

describe('formatConfidence', () => {
  it.each([
    [0.934, '93%'],
    [1, '100%'],
    [0.7, '70%'],
  ])('formats %f as %s', (value, text) => {
    expect(formatConfidence(value)).toBe(text)
  })
})

describe('isLowConfidence', () => {
  it('flags Confidence below 80%', () => {
    expect(isLowConfidence(0.79)).toBe(true)
    expect(isLowConfidence(0.8)).toBe(false)
  })
})
