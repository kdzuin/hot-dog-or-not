import type { HistoryEntry, InspectionHistory } from './types'

/** The Operator of new Inspections in the mock. */
export const MOCK_OPERATOR = 'operator.demo'

export const SEED_ENTRIES: HistoryEntry[] = [
  {
    inspectionId: '3f2a9c1e-7b4d-4e8a-9c21-5d6f0a1b2c3d',
    timestamp: '2026-12-09T10:15:00.000Z',
    verdict: 'Hot Dog',
    confidence: 0.93,
    classifierVersion: 'mock-1.0.0',
    imageHash: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    operator: 'a.lee',
  },
  {
    inspectionId: '8c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f',
    timestamp: '2026-12-08T16:42:10.000Z',
    verdict: 'Not Hot Dog',
    confidence: 0.71,
    classifierVersion: 'mock-1.0.0',
    imageHash: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
    operator: 'j.yang',
  },
  {
    inspectionId: 'b7e6d5c4-3b2a-4190-8f7e-6d5c4b3a2918',
    timestamp: '2026-12-07T09:03:45.000Z',
    verdict: 'Not Hot Dog',
    confidence: 0.88,
    classifierVersion: 'mock-1.0.0',
    imageHash: 'fcde2b2edba56bf408601fb721fe9b5c338d10ee429ea04fae5511b68fbf8fb9',
    operator: 'a.lee',
  },
]

export interface MockHistoryConfig {
  seed?: HistoryEntry[]
  latencyMs?: number
  /** Reject every `list()`. */
  fail?: boolean
}

/** An in-memory History. Mock only: no real data. */
export function createMockHistory({
  seed = SEED_ENTRIES,
  latencyMs = 400,
  fail = false,
}: MockHistoryConfig = {}): InspectionHistory {
  const entries = [...seed]
  return {
    list: () =>
      new Promise((resolve, reject) => {
        setTimeout(() => {
          if (fail) reject(new Error('The History could not load.'))
          else resolve([...entries].sort((a, b) => b.timestamp.localeCompare(a.timestamp)))
        }, latencyMs)
      }),
    append: (entry) => {
      // An Inspection ID is in the History once only.
      if (!entries.some((e) => e.inspectionId === entry.inspectionId)) entries.push(entry)
    },
  }
}

/** The History of this browser session. */
export const inspectionHistory = createMockHistory()
