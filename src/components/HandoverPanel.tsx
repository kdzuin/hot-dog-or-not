import { Check, LoaderCircle, Smartphone } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import type { HandoverState } from '@/handover'
import { cn } from '@/lib/cn'
import { Button } from './Button'

/** A scannable QR code for `url`. Black on white in both themes, with the quiet zone, so phones read it. */
function HandoverQr({ url }: { url: string }) {
  return (
    <QRCodeSVG
      value={url}
      role="img"
      aria-label={`QR code for ${url}`}
      marginSize={4}
      bgColor="#ffffff"
      fgColor="#000000"
      className="size-48 rounded-md"
    />
  )
}

export type HandoverPanelProps = {
  state: HandoverState
  /** Start a session. Shown when idle. */
  onOpen: () => void
  /** Stop the session. */
  onCancel: () => void
  className?: string
}

/** The desktop side of Handover: the QR code, then the progress of the phone. */
export function HandoverPanel({ state, onOpen, onCancel, className }: HandoverPanelProps) {
  if (state.status === 'idle') {
    return (
      <div className={cn('flex flex-col items-center gap-4 text-center', className)}>
        <Smartphone aria-hidden className="size-10 text-muted" />
        <p>Take the photo with your phone camera.</p>
        <Button variant="brand" onClick={onOpen}>
          Show QR code
        </Button>
      </div>
    )
  }

  if (state.status === 'received') {
    return (
      <div className={cn('flex flex-col items-center gap-4 text-center', className)}>
        <Check aria-hidden className="size-10 text-brand" />
        <p role="status">Photo received: {state.image.name}</p>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col items-center gap-4 text-center', className)}>
      <HandoverQr url={state.url} />
      <p className="font-mono text-sm break-all text-muted">{state.url}</p>
      <p role="status" className="flex items-center gap-2">
        <LoaderCircle aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
        {state.status === 'waiting'
          ? 'Scan the code with your phone. Waiting for the phone…'
          : 'Phone connected. Waiting for the photo…'}
      </p>
      <Button variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
    </div>
  )
}
