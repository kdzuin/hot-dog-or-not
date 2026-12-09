import { Camera, CircleCheck, ImageOff, LoaderCircle, RotateCw, Send } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createImageSender, type SendImage } from '@/handover'
import { cn } from '@/lib/cn'
import { IMAGE_ACCEPT, validateImage } from '@/lib/validateImage'
import { Button } from './Button'

export type CameraCaptureProps = {
  /** Sends the valid Image to the desktop. Reject to show an error with a retry.
   * Read once on mount: to change it, remount with a new `key`. */
  onSend: SendImage
  className?: string
}

/**
 * The phone side of Handover. "Take photo" opens the rear camera
 * (`capture="environment"`), then the Operator checks the photo and sends it.
 * A failed send shows an error with "Try again".
 */
export function CameraCapture({ onSend, className }: CameraCaptureProps) {
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [broken, setBroken] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const [sender] = useState(() => createImageSender(onSend))
  const sendState = useSyncExternalStore(sender.subscribe, sender.getState)

  const previewUrl = photo?.url
  useEffect(() => {
    if (!previewUrl) return
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  function take(file: File | undefined) {
    if (!file) return
    const message = validateImage(file)
    setError(message)
    setBroken(false)
    if (!message) setPhoto({ file, url: URL.createObjectURL(file) })
  }

  const open = () => {
    sender.reset()
    inputRef.current?.click()
  }

  if (sendState.status === 'sent') {
    return (
      <div className={cn('flex flex-col items-center gap-3 py-8 text-center', className)}>
        <CircleCheck aria-hidden className="size-16 text-brand" />
        <p role="status" className="text-lg font-semibold">
          Photo sent
        </p>
        <p className="text-sm text-muted">
          Look at the desktop for the Inspection. You can close this page.
        </p>
      </div>
    )
  }

  const sending = sendState.status === 'sending'
  const failed = sendState.status === 'failed'

  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {photo &&
        (broken ? (
          <ImageOff aria-hidden className="mx-auto size-24 p-6 text-muted" />
        ) : (
          <img
            src={photo.url}
            alt={`Photo: ${photo.file.name}`}
            onError={() => setBroken(true)}
            className="aspect-square w-full rounded-lg border border-border object-cover"
          />
        ))}
      {error && (
        <p role="alert" className="text-sm text-error">
          {error}
        </p>
      )}
      {failed && (
        <p role="alert" className="text-sm text-error">
          The photo was not sent: {sendState.message}
        </p>
      )}
      {/* On a phone the actions stay at the bottom edge, in reach of the thumb. */}
      <div className="sticky bottom-0 mt-auto flex flex-col gap-3 bg-surface py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {photo ? (
          <>
            {failed ? (
              <Button
                variant="brand"
                size="lg"
                onClick={() => void sender.retry()}
                start={<RotateCw aria-hidden />}
              >
                Try again
              </Button>
            ) : (
              <Button
                variant="brand"
                size="lg"
                disabled={sending}
                onClick={() => void sender.send(photo.file)}
                start={
                  sending ? (
                    <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" />
                  ) : (
                    <Send aria-hidden />
                  )
                }
              >
                {sending ? 'Sending…' : 'Send to desktop'}
              </Button>
            )}
            <Button variant="secondary" size="lg" disabled={sending} onClick={open}>
              Retake
            </Button>
          </>
        ) : (
          <Button variant="brand" size="lg" onClick={open} start={<Camera aria-hidden />}>
            Take photo
          </Button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={IMAGE_ACCEPT}
        capture="environment"
        aria-label="Camera"
        className="sr-only"
        tabIndex={-1}
        onChange={(event) => {
          take(event.target.files?.[0])
          event.target.value = ''
        }}
      />
    </div>
  )
}
