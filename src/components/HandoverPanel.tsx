import { Check, LoaderCircle, Smartphone } from 'lucide-react'
import type { HandoverState } from '@/handover'
import { cn } from '@/lib/cn'
import { Button } from './Button'

const SIZE = 25

/** A deterministic QR-like pattern from `text`. Prototype only: a phone cannot scan it. */
function fakeQrCells(text: string): boolean[] {
  let seed = 0
  for (const char of text) seed = (seed * 31 + char.charCodeAt(0)) >>> 0
  return Array.from({ length: SIZE * SIZE }, () => {
    seed = (seed * 1103515245 + 12345) >>> 0
    return (seed >>> 16) % 2 === 0
  })
}

const FINDERS = [
  [0, 0],
  [SIZE - 7, 0],
  [0, SIZE - 7],
]

/** The cell of a corner finder square, or `undefined` outside the finders. */
function finderCell(x: number, y: number): boolean | undefined {
  const finder = FINDERS.find(([ox, oy]) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7)
  if (!finder) return undefined
  // Rings from the center: 0–1 filled, 2 empty, 3 filled.
  return Math.max(Math.abs(x - finder[0] - 3), Math.abs(y - finder[1] - 3)) !== 2
}

function FakeQr({ url }: { url: string }) {
  const cells = fakeQrCells(url)
  return (
    <svg
      role="img"
      aria-label={`QR code for ${url}`}
      viewBox={`-2 -2 ${SIZE + 4} ${SIZE + 4}`}
      className="size-48 rounded-md bg-white text-black"
    >
      {cells.map((on, i) => {
        const x = i % SIZE
        const y = Math.floor(i / SIZE)
        const filled = finderCell(x, y) ?? on
        return filled ? <rect key={i} x={x} y={y} width={1} height={1} fill="currentColor" /> : null
      })}
    </svg>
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
      <FakeQr url={state.url} />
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
