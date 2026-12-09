import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2',
    '[&_svg]:size-4 [&_svg]:shrink-0',
    'rounded-lg',
    'font-medium',
    'cursor-pointer transition-colors',
    'data-disabled:pointer-events-none data-disabled:opacity-50',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
  ],
  {
    variants: {
      variant: {
        primary: 'bg-accent text-accent-fg hover:bg-accent/90',
        // Expressive actions only, such as the main call to action of a screen
        brand:
          'bg-brand bg-linear-to-b from-white/20 to-transparent text-brand-fg shadow-md shadow-brand/30 hover:bg-brand/90',
        secondary: 'border border-border bg-surface hover:bg-foreground/5',
        ghost: 'hover:bg-foreground/5',
        danger: 'bg-danger text-danger-fg hover:bg-danger/90',
      },
      size: { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4 text-sm', lg: 'h-12 px-6' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)
