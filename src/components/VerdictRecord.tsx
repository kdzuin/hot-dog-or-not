import { CircleCheck, CircleX, Download, TriangleAlert } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import {
  formatConfidence,
  isLowConfidence,
  recordFileName,
  recordToJson,
  type InspectionRecord,
} from '@/inspection'
import { cn } from '@/lib/cn'
import { Button } from './Button'

export type VerdictRecordProps = {
  record: InspectionRecord
  /** Called with the JSON and file name. The default downloads the file. */
  onExport?: (json: string, fileName: string) => void
  className?: string
}

function download(json: string, fileName: string) {
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  // Revoke later: an immediate revoke can cancel the download in some browsers.
  setTimeout(() => URL.revokeObjectURL(url), 0)
}

/**
 * Shows the Verdict of one Inspection and its Inspection record.
 * Color is never the only signal: an icon and text carry each meaning.
 */
export function VerdictRecord({ record, onExport = download, className }: VerdictRecordProps) {
  const headingId = useId()
  const hotDog = record.verdict === 'Hot Dog'
  const low = isLowConfidence(record.confidence)
  const VerdictIcon = hotDog ? CircleCheck : CircleX

  const fields: { term: string; value: ReactNode; mono?: boolean }[] = [
    { term: 'Inspection ID', value: record.inspectionId, mono: true },
    {
      term: 'Timestamp',
      value: (
        <time dateTime={record.timestamp}>
          {new Date(record.timestamp).toLocaleString(undefined, { timeZoneName: 'short' })}
        </time>
      ),
    },
    { term: 'Classifier version', value: record.classifierVersion, mono: true },
    { term: 'Image hash (SHA-256)', value: record.imageHash, mono: true },
  ]

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        'flex flex-col gap-4 rounded-xl border border-border bg-panel p-4 shadow-panel',
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted">Verdict</p>
        <h2
          id={headingId}
          className={cn(
            'flex items-center gap-2 text-3xl font-semibold',
            hotDog ? 'text-hotdog' : 'text-nothotdog',
          )}
        >
          <VerdictIcon aria-hidden className="size-8" />
          {record.verdict}
        </h2>
        <p className="flex items-center gap-2 text-sm">
          <span>
            Confidence: <strong>{formatConfidence(record.confidence)}</strong>
          </span>
          {low && (
            <span className="inline-flex items-center gap-1 font-medium text-low-confidence">
              <TriangleAlert aria-hidden className="size-4" />
              Low confidence
            </span>
          )}
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-x-4 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
        {fields.map(({ term, value, mono }) => (
          <div key={term} className="contents">
            <dt className="text-muted">{term}</dt>
            <dd className={cn('min-w-0 break-all', mono && 'font-mono text-xs leading-5')}>
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <Button
        variant="secondary"
        className="self-start"
        start={<Download aria-hidden />}
        onClick={() => onExport(recordToJson(record), recordFileName(record))}
      >
        Export JSON
      </Button>
    </section>
  )
}
