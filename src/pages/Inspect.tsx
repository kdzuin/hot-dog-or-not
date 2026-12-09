import { useEffect, useEffectEvent, useState } from 'react'
import { auditLog } from '@/audit'
import { Button } from '@/components/Button'
import { HandoverPanel } from '@/components/HandoverPanel'
import { ImageUpload } from '@/components/ImageUpload'
import { InspectionOutcome } from '@/components/InspectionOutcome'
import { Modal } from '@/components/Modal'
import { useHandover } from '@/handover'
import { inspectionHistory, MOCK_OPERATOR } from '@/history'
import { useInspection } from '@/inspection'
import { downloadJson } from '@/lib/download'
import { validateImage } from '@/lib/validateImage'

const RECEIVED_PAUSE_MS = 1200

export function Inspect() {
  const inspection = useInspection()
  const handover = useHandover()
  const [handoverOpen, setHandoverOpen] = useState(false)

  const inspect = (image: File) => {
    auditLog.append({ action: 'Image selected' })
    inspection.select(image)
    if (inspection.getState().status === 'selected')
      auditLog.append({ action: 'Inspection started' })
    void inspection.start()
  }

  // Log each Verdict and Error once.
  const { state: inspectionState } = inspection
  useEffect(() => {
    if (inspectionState.status === 'verdict')
      auditLog.append({
        action: 'Verdict issued',
        inspectionId: inspectionState.record.inspectionId,
      })
    if (inspectionState.status === 'error') auditLog.append({ action: 'Error' })
  }, [inspectionState])

  // An Image from the phone starts the Inspection.
  // "Photo received" shows for a moment, then the Handover closes.
  const onHandoverChange = useEffectEvent(() => {
    const state = handover.getState()
    if (state.status !== 'received') return
    auditLog.append({ action: 'Handover received' })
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
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold">Hot Dog or Not Inspection</h1>
        <p className="text-sm text-muted">
          Submit an Image to obtain a Verdict, Hot Dog or Not Hot Dog, with its Confidence. Each
          Inspection produces a traceable Inspection record for independent verification.
        </p>
      </header>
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
            // On a small screen the Operator already holds the phone: no Handover.
            trigger={
              <Button variant="secondary" className="hidden md:inline-flex">
                Use phone camera
              </Button>
            }
          >
            <HandoverPanel
              state={handover.state}
              onOpen={() => {
                auditLog.append({ action: 'Handover started' })
                handover.open()
              }}
              onCancel={handover.cancel}
            />
          </Modal>
        </>
      )}
      <InspectionOutcome
        state={inspection.state}
        onRetry={() => {
          auditLog.append({ action: 'Inspection started' })
          void inspection.retry()
        }}
        onReset={inspection.reset}
        onExport={(json, fileName) => {
          if (inspectionState.status === 'verdict')
            auditLog.append({
              action: 'Record exported',
              inspectionId: inspectionState.record.inspectionId,
            })
          downloadJson(json, fileName)
        }}
      />
    </div>
  )
}
