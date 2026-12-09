import { Button as BaseButton } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { buttonVariants } from './Button.variants'

export type ButtonProps = Omit<BaseButton.Props, 'className'> &
  VariantProps<typeof buttonVariants> & {
    className?: string
    /** Content before the label, such as an icon. */
    start?: ReactNode
    /** Content after the label, such as an icon or a count. */
    end?: ReactNode
  }

// Polymorphic via `render`. For a non-<button> element also pass `nativeButton={false}`.
// Links stay links: put `buttonVariants()` on <a> or <Link> instead.
export function Button({ className, variant, size, start, end, children, ...props }: ButtonProps) {
  return (
    <BaseButton className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {start}
      {children}
      {end}
    </BaseButton>
  )
}
