import { Dialog } from '@base-ui/react/dialog'
import { X } from 'lucide-react'
import type { ReactElement, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type DrawerProps = Dialog.Root.Props & {
  /** Accessible name of the drawer. */
  title: ReactNode
  /** Element that opens the drawer, such as a menu Button. */
  trigger?: ReactElement
  children?: ReactNode
}

/** A side sheet that slides in from the left edge. */
export function Drawer({ title, trigger, children, ...props }: DrawerProps) {
  return (
    <Dialog.Root {...props}>
      {trigger && <Dialog.Trigger render={trigger} />}
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            'fixed inset-0 z-50',
            'bg-backdrop',
            'transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0',
          )}
        />
        <Dialog.Popup
          className={cn(
            'fixed inset-y-0 left-0 z-50 flex flex-col',
            'w-[min(18rem,calc(100vw-3rem))] overflow-y-auto px-2 py-4',
            'border-r border-border bg-panel shadow-xl',
            'transition-transform data-ending-style:-translate-x-full data-starting-style:-translate-x-full',
          )}
        >
          <div className="mb-4 flex items-center justify-between px-2">
            <Dialog.Title className="text-base font-semibold">{title}</Dialog.Title>
            <Dialog.Close
              aria-label="Close"
              className="cursor-pointer rounded-md p-1 text-muted hover:bg-foreground/5"
            >
              <X className="size-4" />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
