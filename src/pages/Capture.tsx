import { useState } from 'react'
import { useParams } from 'react-router'
import { CameraCapture } from '@/components/CameraCapture'

/**
 * The page the phone opens from the Handover QR code.
 * Prototype: the relay is a mock, so the photo does not reach the desktop.
 */
export function Capture() {
  const { sessionId } = useParams()
  const [sent, setSent] = useState<string | null>(null)

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-4">
      <h1 className="text-2xl font-semibold">Take a photo</h1>
      <p className="text-sm text-muted">Session {sessionId}</p>
      {sent ? (
        <p role="status">Sent {sent}. Look at the desktop for the Inspection.</p>
      ) : (
        <CameraCapture onSend={(image) => setSent(image.name)} />
      )}
    </div>
  )
}
