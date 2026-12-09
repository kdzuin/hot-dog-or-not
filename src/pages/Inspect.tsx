import { useEffect, useEffectEvent, useState } from 'react'
import { Button } from '@/components/Button'
import { HandoverPanel } from '@/components/HandoverPanel'
import { ImageUpload } from '@/components/ImageUpload'
import { Modal } from '@/components/Modal'
import { useHandover } from '@/handover'
import { useInspection, type InspectionState } from '@/inspection'
import { validateImage } from '@/lib/validateImage'

const RECEIVED_PAUSE_MS = 1200

function inspectionStatusText(state: InspectionState): string | null {
  switch (state.status) {
    case 'idle':
    case 'selected':
      return null
    case 'inspecting':
      return `Inspecting ${state.image.name}…`
    case 'verdict':
      return `${state.record.verdict} (Confidence ${Math.round(state.record.confidence * 100)}%)`
    case 'error':
      return `Error: ${state.error.message}`
  }
}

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

  const status = inspectionStatusText(inspection.state)

  return (
    <div className="flex max-w-xl flex-col gap-6">
      <h1 className="text-2xl font-semibold">Inspect</h1>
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
        <HandoverPanel state={handover.state} onOpen={handover.open} onCancel={handover.cancel} />
      </Modal>
      {status && <p role="status">{status}</p>}
    </div>
  )
}
