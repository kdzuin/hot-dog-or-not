import { useParams } from 'react-router'
import { CameraCapture } from '@/components/CameraCapture'
import { createMockSend } from '@/handover'

// Prototype: the send is a mock. The first send fails, so the retry path shows.
const sendPhoto = createMockSend({ delayMs: 1200, failTimes: 1 })

/**
 * The page the phone opens from the Handover QR code.
 * Prototype: the relay is a mock, so the photo does not reach the desktop.
 */
export function Capture() {
  const { sessionId } = useParams()

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-8rem)] w-full max-w-sm flex-col gap-4 pb-[env(safe-area-inset-bottom)]">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Take a photo</h1>
        <p className="text-sm text-muted">
          The photo goes to the desktop that shows the QR code.{' '}
          <span className="font-mono">Session {sessionId}</span>
        </p>
      </header>
      <CameraCapture onSend={sendPhoto} className="flex-1" />
    </div>
  )
}
