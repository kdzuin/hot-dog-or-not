import type { InspectionRecord } from '@/inspection'
import { VerificationError, type RecordVerifier } from './types'

/** Seed records of the mock. They may duplicate the History seed. */
export const SEED_RECORDS: InspectionRecord[] = [
  {
    inspectionId: '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d',
    timestamp: '2026-12-09T10:15:00.000Z',
    verdict: 'Hot Dog',
    confidence: 0.93,
    classifierVersion: 'mock-1.0.0',
    imageHash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
  },
  {
    inspectionId: 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d',
    timestamp: '2026-12-08T16:42:10.000Z',
    verdict: 'Not Hot Dog',
    confidence: 0.71,
    classifierVersion: 'mock-1.0.0',
    imageHash: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
  },
]

export interface MockVerifierConfig {
  latencyMs: number
  /** Reject every Verification with a VerificationError. */
  fail: boolean
  records: InspectionRecord[]
}

/** Read `?fail=1` and `?latency=<ms>` from URL params. */
export function parseMockVerifierConfig(params: URLSearchParams): Partial<MockVerifierConfig> {
  const fail = params.get('fail')
  const rawLatency = params.get('latency')
  const latency = Number(rawLatency)
  return {
    fail: fail === '1' || fail === 'true',
    ...(rawLatency && Number.isFinite(latency) && latency >= 0 ? { latencyMs: latency } : {}),
  }
}

export function createMockVerifier(config: Partial<MockVerifierConfig> = {}): RecordVerifier {
  const { latencyMs = 600, fail = false, records = SEED_RECORDS } = config
  return {
    verify: (inspectionId, options) =>
      new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          if (fail) return reject(new VerificationError('The record service is not available.'))
          const record = records.find((r) => r.inspectionId === inspectionId)
          resolve(record ? { status: 'verified', record } : { status: 'not-found', inspectionId })
        }, latencyMs)
        options?.signal?.addEventListener('abort', () => {
          clearTimeout(timer)
          reject(new VerificationError('The Verification was cancelled.'))
        })
      }),
  }
}
