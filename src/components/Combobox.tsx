import { Combobox as Base } from '@base-ui/react/combobox'
import { Check, ChevronDown } from 'lucide-react'
import { useId } from 'react'
import { cn } from '@/lib/cn'

export type ComboboxOption = { value: string; label: string }

export type ComboboxProps = Omit<Base.Root.Props<ComboboxOption>, 'items' | 'children'> & {
  label: string
  items: ComboboxOption[]
  placeholder?: string
  emptyMessage?: string
}

export function Combobox({
  label,
  items,
  placeholder,
  emptyMessage = 'No results',
  ...props
}: ComboboxProps) {
  const id = useId()

  return (
    // `{ value, label }` items get filtering and input text for free
    <Base.Root items={items} {...props}>
      <div className="flex w-64 flex-col gap-1">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <Base.InputGroup className="relative">
          <Base.Input
            id={id}
            placeholder={placeholder}
            className={cn(
              'h-10 w-full pr-9 pl-3',
              'rounded-lg border border-border',
              'text-sm',
              'focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50',
            )}
          />
          <Base.Trigger
            aria-label="Show options"
            className={cn(
              'absolute inset-y-0 right-0',
              'flex w-9 items-center justify-center',
              'text-muted',
              'cursor-pointer disabled:cursor-default disabled:opacity-50',
            )}
          >
            <ChevronDown className="size-4" />
          </Base.Trigger>
        </Base.InputGroup>
      </div>

      <Base.Portal>
        <Base.Positioner sideOffset={4} className="outline-none">
          <Base.Popup
            className={cn(
              'max-h-[min(15rem,var(--available-height))] w-(--anchor-width) overflow-y-auto',
              'rounded-lg border border-border bg-surface shadow-lg',
              'transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0',
            )}
          >
            <Base.Empty>
              <div className="px-3 py-2 text-sm text-muted">{emptyMessage}</div>
            </Base.Empty>
            <Base.List className="p-1 data-empty:p-0">
              {(item: ComboboxOption) => (
                <Base.Item
                  key={item.value}
                  value={item}
                  className={cn(
                    'flex items-center justify-between px-2 py-1.5',
                    'rounded-md',
                    'text-sm',
                    'cursor-pointer data-highlighted:bg-accent data-highlighted:text-accent-fg',
                  )}
                >
                  {item.label}
                  <Base.ItemIndicator>
                    <Check className="size-4" />
                  </Base.ItemIndicator>
                </Base.Item>
              )}
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}
