import { Camera, ImageOff, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/cn'
import { IMAGE_ACCEPT, validateImage } from '@/lib/validateImage'
import { Button } from './Button'

export type CameraCaptureProps = {
  /** Called with the valid Image when the Operator sends it to the desktop. */
  onSend: (image: File) => void
  className?: string
}

/**
 * The phone side of Handover. "Take photo" opens the rear camera
 * (`capture="environment"`), then the Operator checks the photo and sends it.
 */
export function CameraCapture({ onSend, className }: CameraCaptureProps) {
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [broken, setBroken] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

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

  const open = () => inputRef.current?.click()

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
      {photo ? (
        <>
          <Button
            variant="brand"
            size="lg"
            onClick={() => onSend(photo.file)}
            start={<Send aria-hidden />}
          >
            Send to desktop
          </Button>
          <Button variant="secondary" size="lg" onClick={open}>
            Retake
          </Button>
        </>
      ) : (
        <Button variant="brand" size="lg" onClick={open} start={<Camera aria-hidden />}>
          Take photo
        </Button>
      )}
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
