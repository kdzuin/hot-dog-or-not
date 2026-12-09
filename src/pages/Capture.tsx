import { useState } from 'react'
import { useParams } from 'react-router'
import { CameraCapture } from '@/components/CameraCapture'
import { createMockSend } from '@/handover'

/**
 * The page the phone opens from the Handover QR code.
 * Prototype: the relay is a mock, so the photo does not reach the desktop.
 */
export function Capture() {
  const { sessionId } = useParams()
  // Prototype: the send is a mock. On each visit the first send fails, so the retry path shows.
  const [sendImage] = useState(() => createMockSend({ delayMs: 1200, failTimes: 1 }))

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Take a photo</h1>
        <p className="text-sm text-muted">
          The photo goes to the desktop that shows the QR code.{' '}
          <span className="font-mono">Session {sessionId}</span>
        </p>
      </header>
      <CameraCapture onSend={sendImage} className="flex-1" />
    </div>
  )
}
