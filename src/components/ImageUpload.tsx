import { ImageOff, ImageUp } from 'lucide-react'
import { useEffect, useEffectEvent, useId, useRef, useState, type DragEvent } from 'react'
import { cn } from '@/lib/cn'
import { formatBytes, IMAGE_ACCEPT, IMAGE_LIMITS, validateImage } from '@/lib/validateImage'
import { Button } from './Button'

export type ImageUploadProps = {
  /** Called with the valid Image when the Operator submits it. */
  onSubmit: (file: File) => void
  className?: string
}

/**
 * Lets the Operator choose an Image by drop, file picker, or paste, then shows a preview before submit.
 * On narrow screens the drop zone becomes a "Choose photo" button.
 */
export function ImageUpload({ onSubmit, className }: ImageUploadProps) {
  const [selected, setSelected] = useState<{ file: File; url: string } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  // Chrome and Firefox cannot show HEIC, so a failed thumbnail falls back to an icon.
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const errorId = useId()

  // Free the preview memory when the Image changes or the view unmounts.
  const previewUrl = selected?.url
  useEffect(() => {
    if (!previewUrl) return
    return () => URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  function take(candidate: File | undefined) {
    if (!candidate) return
    const message = validateImage(candidate)
    setError(message)
    if (!message) setSelected({ file: candidate, url: URL.createObjectURL(candidate) })
  }

  const onPaste = useEffectEvent((event: ClipboardEvent) => {
    const pasted = event.clipboardData?.files[0]
    if (!pasted) return
    event.preventDefault()
    take(pasted)
  })

  // A drop anywhere on the page takes the Image, so the browser never opens the file itself.
  const onDrop = useEffectEvent((event: globalThis.DragEvent) => {
    event.preventDefault()
    setDragging(false)
    take(event.dataTransfer?.files[0])
  })

  // Paste and drop work anywhere on the page while this view shows.
  useEffect(() => {
    const allowDrop = (event: globalThis.DragEvent) => event.preventDefault()
    window.addEventListener('paste', onPaste)
    window.addEventListener('dragover', allowDrop)
    window.addEventListener('drop', onDrop)
    return () => {
      window.removeEventListener('paste', onPaste)
      window.removeEventListener('dragover', allowDrop)
      window.removeEventListener('drop', onDrop)
    }
  }, [])

  function choose() {
    inputRef.current?.click()
  }

  const input = (
    <input
      ref={inputRef}
      type="file"
      accept={IMAGE_ACCEPT}
      className="sr-only"
      tabIndex={-1}
      aria-label="Image file"
      onChange={(event) => {
        take(event.target.files?.[0])
        // Reset, so the same file can be chosen again after Remove.
        event.target.value = ''
      }}
    />
  )

  const errorMessage = error && (
    <p id={errorId} role="alert" className="text-sm text-error">
      {error}
    </p>
  )

  if (selected) {
    const { file } = selected
    return (
      <div className={cn('flex flex-col gap-3', className)}>
        <figure className="flex items-center gap-3 rounded-lg border border-border bg-panel p-3 shadow-panel">
          {brokenUrl === selected.url ? (
            <ImageOff aria-hidden className="size-16 shrink-0 p-4 text-muted" />
          ) : (
            <img
              src={selected.url}
              alt=""
              onError={() => setBrokenUrl(selected.url)}
              className="size-16 shrink-0 rounded-md object-cover"
            />
          )}
          <figcaption className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-medium">{file.name}</span>
            <span className="text-sm text-muted">{formatBytes(file.size)}</span>
          </figcaption>
        </figure>
        {errorMessage}
        <div className="flex flex-wrap gap-2">
          <Button variant="brand" onClick={() => onSubmit(file)}>
            Submit
          </Button>
          <Button variant="secondary" onClick={choose}>
            Replace
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setSelected(null)
              setError(null)
            }}
          >
            Remove
          </Button>
        </div>
        {input}
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={(event: DragEvent) => {
          // Moving over a child also fires dragleave: keep the highlight then.
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false)
        }}
        role="group"
        aria-label="Image drop zone"
        data-dragging={dragging || undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'hidden flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border bg-panel p-8 text-center sm:flex',
          'data-dragging:border-brand',
        )}
      >
        <ImageUp aria-hidden className="size-8 text-muted" />
        <p className="text-sm">Drop an Image here, paste it, or</p>
        <Button variant="brand" onClick={choose}>
          Choose Image
        </Button>
        <p className="text-xs text-muted">{IMAGE_LIMITS}</p>
      </div>
      <Button
        variant="brand"
        size="lg"
        className="sm:hidden"
        onClick={choose}
        start={<ImageUp aria-hidden />}
      >
        Choose photo
      </Button>
      {errorMessage}
      {input}
    </div>
  )
}
