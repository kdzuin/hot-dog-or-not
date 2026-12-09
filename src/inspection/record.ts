import type { InspectionRecord } from './machine'

/** Below this Confidence, the view flags the Verdict. The Verdict stays the same. */
export const LOW_CONFIDENCE_THRESHOLD = 0.8

export const recordToJson = (record: InspectionRecord): string => JSON.stringify(record, null, 2)

export const recordFileName = (record: InspectionRecord): string =>
  `inspection-${record.inspectionId}.json`

export const formatConfidence = (confidence: number): string => `${Math.round(confidence * 100)}%`

export const isLowConfidence = (confidence: number): boolean =>
  confidence < LOW_CONFIDENCE_THRESHOLD
