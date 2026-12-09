import { Field } from '@base-ui/react/field'
import { cn } from '@/lib/cn'

export type InputProps = Omit<Field.Control.Props, 'className'> & {
  className?: string
  label: string
  error?: string
}

export function Input({ label, error, className, name, disabled, ...props }: InputProps) {
  return (
    <Field.Root
      name={name}
      disabled={disabled}
      // `undefined` leaves validity to a surrounding Base UI `Form`
      invalid={error ? true : undefined}
      className="flex flex-col gap-1"
    >
      <Field.Label className="text-sm font-medium">{label}</Field.Label>
      <Field.Control
        className={cn(
          'h-10 px-3',
          'rounded-lg border border-border',
          'text-sm',
          'focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50 data-invalid:border-danger',
          className,
        )}
        {...props}
      />
      {error && (
        <Field.Error match className="text-sm text-danger">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  )
}
