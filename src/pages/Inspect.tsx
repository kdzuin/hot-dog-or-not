import { useEffect, useEffectEvent, useState } from 'react'
import { Button } from '@/components/Button'
import { HandoverPanel } from '@/components/HandoverPanel'
import { ImageUpload } from '@/components/ImageUpload'
import { InspectionOutcome } from '@/components/InspectionOutcome'
import { Modal } from '@/components/Modal'
import { useHandover } from '@/handover'
import { inspectionHistory, MOCK_OPERATOR } from '@/history'
import { useInspection } from '@/inspection'
import { validateImage } from '@/lib/validateImage'

const RECEIVED_PAUSE_MS = 1200

export function Inspect() {
  const inspection = useInspection()
  const handover = useHandover()
  const [handoverOpen, setHandoverOpen] = useState(false)

  const inspect = (image: File) => {
    inspection.select(image)
    void inspection.start()
  }

  // An Image from the phone starts the Inspection.
  // "Photo received" shows for a moment, then the Handover closes.
  const onHandoverChange = useEffectEvent(() => {
    const state = handover.getState()
    if (state.status !== 'received') return
    // The phone checks the Image too. This guards against a relay that skips it.
    if (!validateImage(state.image)) inspect(state.image)
    setTimeout(() => {
      setHandoverOpen(false)
      handover.cancel()
    }, RECEIVED_PAUSE_MS)
  })
  const { subscribe } = handover
  useEffect(() => subscribe(onHandoverChange), [subscribe])

  // Each new Verdict goes into the History.
  const record = inspection.state.status === 'verdict' ? inspection.state.record : undefined
  useEffect(() => {
    if (record) inspectionHistory.append({ ...record, operator: MOCK_OPERATOR })
  }, [record])

  const { status } = inspection.state
  const choosing = status === 'idle' || status === 'selected'

  return (
    <div className="flex max-w-xl flex-col gap-6">
      <h1 className="text-2xl font-semibold">Inspect</h1>
      {/* The input stays mounted while the Handover modal is open, so the modal can close itself. */}
      {(choosing || handoverOpen) && (
        <>
          <ImageUpload onSubmit={inspect} />
          <Modal
            title="Use phone camera"
            description="Move this Inspection to your phone."
            open={handoverOpen}
            onOpenChange={(open) => {
              setHandoverOpen(open)
              if (!open) handover.cancel()
            }}
            trigger={<Button variant="secondary">Use phone camera</Button>}
          >
            <HandoverPanel
              state={handover.state}
              onOpen={handover.open}
              onCancel={handover.cancel}
            />
          </Modal>
        </>
      )}
      <InspectionOutcome
        state={inspection.state}
        onRetry={() => void inspection.retry()}
        onReset={inspection.reset}
      />
    </div>
  )
}
