import { useState } from 'react'
import { HistoryList } from '@/components/HistoryList'
import { Modal } from '@/components/Modal'
import { VerdictRecord } from '@/components/VerdictRecord'
import { useHistory, type HistoryEntry } from '@/history'
import type { InspectionRecord } from '@/inspection'

/** The Inspection record of an entry, without the Operator. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const toRecord = ({ operator, ...record }: HistoryEntry): InspectionRecord => record

export function History() {
  const { state, reload } = useHistory()
  const [open, setOpen] = useState<HistoryEntry>()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">History</h1>
        <p className="text-sm text-muted">
          All completed Inspections with their Verdicts, most recent first. Open an entry to view
          its full Inspection record, including the Inspection ID for independent verification.
        </p>
      </header>
      <HistoryList state={state} onOpen={setOpen} onRetry={reload} />
      <Modal
        title="Inspection record"
        description={open && `Operator: ${open.operator}`}
        open={open !== undefined}
        onOpenChange={(next) => {
          if (!next) setOpen(undefined)
        }}
      >
        {open && <VerdictRecord record={toRecord(open)} />}
      </Modal>
    </div>
  )
}
