import { RotateCcw, TriangleAlert } from 'lucide-react'
import type { InspectionState } from '@/inspection'
import { cn } from '@/lib/cn'
import { Button } from './Button'
import { VerdictRecord, type VerdictRecordProps } from './VerdictRecord'

export type InspectionOutcomeProps = {
  /** An Inspection that runs or is done. `idle` and `selected` show nothing. */
  state: InspectionState
  /** Inspect the same Image again after a Classifier failure. */
  onRetry: () => void
  /** Start a new Inspection. */
  onReset: () => void
  onExport?: VerdictRecordProps['onExport']
  className?: string
}

/** Shows the progress of an Inspection, then its Verdict and Inspection record, or its Error. */
export function InspectionOutcome({
  state,
  onRetry,
  onReset,
  onExport,
  className,
}: InspectionOutcomeProps) {
  if (state.status === 'idle' || state.status === 'selected') return null

  if (state.status === 'inspecting') {
    return (
      <p role="status" className={cn('text-muted', className)}>
        Inspecting {state.image.name}…
      </p>
    )
  }

  const inspectAnother = (
    <Button variant="brand" onClick={onReset}>
      Inspect another
    </Button>
  )

  if (state.status === 'verdict') {
    return (
      <div className={cn('flex flex-col gap-4', className)}>
        <VerdictRecord record={state.record} onExport={onExport} />
        <div>{inspectAnother}</div>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      <p role="alert" className="flex items-center gap-2 font-medium text-error">
        <TriangleAlert aria-hidden className="size-5 shrink-0" />
        Error: {state.error.message}
      </p>
      <div className="flex flex-wrap gap-2">
        {state.error.code === 'failure' && (
          <Button variant="secondary" start={<RotateCcw aria-hidden />} onClick={onRetry}>
            Retry
          </Button>
        )}
        {inspectAnother}
      </div>
    </div>
  )
}
