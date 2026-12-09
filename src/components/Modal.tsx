import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import type { ReactElement, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type ModalProps = Dialog.Root.Props & {
  title: ReactNode
  description?: ReactNode
  trigger?: ReactElement
  children?: ReactNode
}

export function Modal({ title, description, trigger, children, ...props }: ModalProps) {
  return (
    <Dialog.Root {...props}>
      {trigger && <Dialog.Trigger render={trigger} />}
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            'fixed inset-0',
            'bg-backdrop',
            'transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0',
          )}
        />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
            'max-h-[85dvh] w-[min(28rem,calc(100vw-2rem))] overflow-y-auto p-6',
            'rounded-xl bg-surface shadow-xl',
            'transition-all data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
          )}
        >
          <Dialog.Title className="pr-8 text-lg font-semibold">{title}</Dialog.Title>
          {description && (
            <Dialog.Description className="mt-1 text-sm text-muted">
              {description}
            </Dialog.Description>
          )}
          <div className="mt-4">{children}</div>
          <Dialog.Close
            aria-label="Close"
            className={cn(
              'absolute top-4 right-4',
              'p-1',
              'rounded-md',
              'text-muted',
              'cursor-pointer hover:bg-foreground/5',
            )}
          >
            <X className="size-4" />
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
