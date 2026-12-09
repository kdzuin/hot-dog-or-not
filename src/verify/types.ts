import type { InspectionRecord } from '@/inspection'

/** The outcome of one Verification. */
export type VerificationResult =
  { status: 'verified'; record: InspectionRecord } | { status: 'not-found'; inspectionId: string }

export class VerificationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'VerificationError'
  }
}

/**
 * Looks up an Inspection record by Inspection ID.
 * Replace the mock with a real implementation of this interface.
 */
export interface RecordVerifier {
  /** Resolves with a VerificationResult. Rejects with a VerificationError. */
  verify(inspectionId: string, options?: { signal?: AbortSignal }): Promise<VerificationResult>
}
