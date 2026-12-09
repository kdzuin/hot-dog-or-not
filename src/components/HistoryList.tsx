import { CircleCheck, CircleX, TriangleAlert } from 'lucide-react'
import type { HistoryEntry, HistoryState } from '@/history'
import { formatConfidence, isLowConfidence } from '@/inspection'
import { cn } from '@/lib/cn'
import { Button } from './Button'

export type HistoryListProps = {
  state: HistoryState
  /** Called when the Operator opens an entry. */
  onOpen: (entry: HistoryEntry) => void
  onRetry?: () => void
  className?: string
}

const formatTimestamp = (iso: string) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

function Verdict({ entry }: { entry: HistoryEntry }) {
  const hotDog = entry.verdict === 'Hot Dog'
  const Icon = hotDog ? CircleCheck : CircleX
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium',
        hotDog ? 'text-hotdog' : 'text-nothotdog',
      )}
    >
      <Icon aria-hidden className="size-4" />
      {entry.verdict}
    </span>
  )
}

function Confidence({ entry }: { entry: HistoryEntry }) {
  return (
    <span className="inline-flex items-center gap-2">
      {formatConfidence(entry.confidence)}
      {isLowConfidence(entry.confidence) && (
        <span className="inline-flex items-center gap-1 text-xs font-medium text-low-confidence">
          <TriangleAlert aria-hidden className="size-3.5" />
          Low confidence
        </span>
      )}
    </span>
  )
}

/**
 * The past Inspections: a table from `md` up, cards below `md`.
 * Each entry opens its Inspection record.
 */
export function HistoryList({ state, onOpen, onRetry, className }: HistoryListProps) {
  if (state.status === 'loading') {
    return (
      <p role="status" className={cn('text-muted', className)}>
        Loading History…
      </p>
    )
  }
  if (state.status === 'error') {
    return (
      <div className={cn('flex flex-col items-start gap-3', className)}>
        <p role="alert" className="flex items-center gap-2 font-medium text-error">
          <TriangleAlert aria-hidden className="size-4" />
          Error: {state.message}
        </p>
        {onRetry && (
          <Button variant="secondary" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    )
  }
  if (state.entries.length === 0) {
    return <p className={cn('text-muted', className)}>No Inspections yet.</p>
  }

  return (
    <div className={className}>
      <table className="hidden w-full text-left text-sm md:table">
        <thead className="text-muted">
          <tr className="border-b border-border">
            <th className="py-2 pr-4 font-medium">Inspection ID</th>
            <th className="py-2 pr-4 font-medium">Timestamp</th>
            <th className="py-2 pr-4 font-medium">Verdict</th>
            <th className="py-2 pr-4 font-medium">Confidence</th>
            <th className="py-2 font-medium">Operator</th>
          </tr>
        </thead>
        <tbody>
          {state.entries.map((entry) => (
            <tr key={entry.inspectionId} className="border-b border-border">
              <td className="py-2 pr-4">
                <button
                  type="button"
                  onClick={() => onOpen(entry)}
                  className="cursor-pointer font-mono text-xs underline-offset-2 hover:underline"
                >
                  {entry.inspectionId}
                </button>
              </td>
              <td className="py-2 pr-4">
                <time dateTime={entry.timestamp}>{formatTimestamp(entry.timestamp)}</time>
              </td>
              <td className="py-2 pr-4">
                <Verdict entry={entry} />
              </td>
              <td className="py-2 pr-4">
                <Confidence entry={entry} />
              </td>
              <td className="py-2">{entry.operator}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="flex flex-col gap-3 md:hidden">
        {state.entries.map((entry) => (
          <li key={entry.inspectionId}>
            <button
              type="button"
              onClick={() => onOpen(entry)}
              className="flex w-full cursor-pointer flex-col gap-1 rounded-xl border border-border bg-panel p-4 text-left text-sm shadow-panel"
            >
              <span className="flex items-center justify-between gap-2">
                <Verdict entry={entry} />
                <Confidence entry={entry} />
              </span>
              <span className="text-muted">
                <time dateTime={entry.timestamp}>{formatTimestamp(entry.timestamp)}</time> ·{' '}
                {entry.operator}
              </span>
              <span className="font-mono text-xs text-muted">{entry.inspectionId}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
