import { RotateCcw, SearchX, ShieldCheck, TriangleAlert } from 'lucide-react'
import type { InspectionRecord } from '@/inspection'
import { Button } from './Button'
import { VerdictRecord } from './VerdictRecord'

export type VerificationState =
  | { status: 'checking'; inspectionId: string }
  | { status: 'verified'; record: InspectionRecord }
  | { status: 'not-found'; inspectionId: string }
  | { status: 'error'; inspectionId: string; message: string }

export type VerificationOutcomeProps = {
  state: VerificationState
  onRetry: () => void
  /** Passed to VerdictRecord. The default downloads the file. */
  onExport?: (json: string, fileName: string) => void
}

/**
 * Shows the outcome of a Verification: the genuine Inspection record,
 * "not found", or an Error with retry.
 */
export function VerificationOutcome({ state, onRetry, onExport }: VerificationOutcomeProps) {
  switch (state.status) {
    case 'checking':
      return (
        <p role="status" className="text-muted">
          Verifying <span className="font-mono break-all">{state.inspectionId}</span>…
        </p>
      )
    case 'verified':
      return (
        <div className="flex flex-col gap-3">
          <p role="status" className="flex items-center gap-2 font-medium text-hotdog">
            <ShieldCheck aria-hidden className="size-5" />
            Verified: this Inspection record is genuine.
          </p>
          <p className="text-sm text-muted">
            Compare the Image hash below with the hash of your copy of the Image.
          </p>
          <VerdictRecord record={state.record} onExport={onExport} />
        </div>
      )
    case 'not-found':
      return (
        <div role="status" className="flex flex-col gap-1">
          <p className="flex items-center gap-2 font-medium text-danger">
            <SearchX aria-hidden className="size-5" />
            Not found
          </p>
          <p className="text-sm text-muted">
            No Inspection record has the ID{' '}
            <span className="font-mono break-all">{state.inspectionId}</span>. Do not trust a record
            with this ID.
          </p>
        </div>
      )
    case 'error':
      return (
        <div role="alert" className="flex flex-col items-start gap-2">
          <p className="flex items-center gap-2 font-medium text-danger">
            <TriangleAlert aria-hidden className="size-5" />
            Verification failed
          </p>
          <p className="text-sm text-muted">{state.message}</p>
          <Button variant="secondary" start={<RotateCcw aria-hidden />} onClick={onRetry}>
            Try again
          </Button>
        </div>
      )
  }
}
