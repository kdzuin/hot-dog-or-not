import type { LucideIcon } from 'lucide-react'
import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
  /** Not available yet: the item is disabled and shows a "Soon" badge. */
  soon?: boolean
}

export type AppNavProps = {
  items: NavItem[]
  /** Called when the Operator follows a link, for example to close a drawer. */
  onNavigate?: () => void
  className?: string
}

const itemClass = 'flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm'

export function AppNav({ items, onNavigate, className }: AppNavProps) {
  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex flex-col gap-1">
        {items.map(({ to, label, icon: Icon, soon }) => (
          <li key={to}>
            {soon ? (
              <button type="button" disabled className={cn(itemClass, 'text-muted opacity-60')}>
                <Icon aria-hidden className="size-4" />
                {label}
                <span className="ml-auto rounded-sm border border-border px-1.5 text-xs">Soon</span>
              </button>
            ) : (
              <NavLink
                to={to}
                end
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    itemClass,
                    isActive
                      ? 'bg-foreground/10 font-semibold text-foreground'
                      : 'text-foreground/70 hover:bg-foreground/5 hover:text-foreground',
                  )
                }
              >
                <Icon aria-hidden className="size-4" />
                {label}
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
