import { Menu } from '@base-ui/react/menu'
import { Check, LogOut, Monitor, Moon, MoreHorizontal, Sun } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { getStoredTheme, setTheme, themes, type Theme } from '@/lib/theme'
import { Button } from './Button'

const themeOptions = {
  system: { label: 'System', Icon: Monitor },
  light: { label: 'Light', Icon: Sun },
  dark: { label: 'Dark', Icon: Moon },
} as const

const itemClass = cn(
  'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none',
  'data-highlighted:bg-foreground/5',
)

export type UserMenuProps = {
  /** The name of the signed-in Operator. */
  name: string
  /** Called when the Operator chooses "Log out". */
  onLogout?: () => void
  className?: string
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('')
}

/** The signed-in Operator, with a menu for the color theme and "Log out". */
export function UserMenu({ name, onLogout, className }: UserMenuProps) {
  const [theme, setSelected] = useState(getStoredTheme)
  const select = (next: Theme) => {
    setSelected(next)
    setTheme(next)
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span
        aria-hidden
        className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-[0.625rem] font-semibold text-accent-fg"
      >
        {initials(name)}
      </span>
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{name}</span>
      <Menu.Root>
        <Menu.Trigger
          render={<Button variant="ghost" size="sm" className="px-2" />}
          aria-label="Settings"
        >
          <MoreHorizontal aria-hidden className="size-4" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner side="top" align="end" sideOffset={6} className="z-50">
            <Menu.Popup
              className={cn(
                'min-w-44 rounded-lg border border-border bg-panel p-1 shadow-lg outline-none',
                'origin-(--transform-origin) transition-[opacity,scale,translate] duration-200 ease-out',
                'data-ending-style:translate-y-1 data-ending-style:scale-90 data-ending-style:opacity-0',
                'data-starting-style:translate-y-1 data-starting-style:scale-90 data-starting-style:opacity-0',
              )}
            >
              <Menu.Group>
                <Menu.GroupLabel className="px-2 py-1 text-xs text-muted">
                  Color theme
                </Menu.GroupLabel>
                <Menu.RadioGroup value={theme} onValueChange={(next: Theme) => select(next)}>
                  {themes.map((value) => {
                    const { label, Icon } = themeOptions[value]
                    return (
                      <Menu.RadioItem
                        key={value}
                        value={value}
                        closeOnClick
                        className={cn(itemClass, 'data-checked:font-semibold')}
                      >
                        <Icon aria-hidden className="size-4" />
                        {label}
                        <Menu.RadioItemIndicator className="ml-auto">
                          <Check aria-hidden className="size-4" />
                        </Menu.RadioItemIndicator>
                      </Menu.RadioItem>
                    )
                  })}
                </Menu.RadioGroup>
              </Menu.Group>
              <Menu.Separator className="my-1 h-px bg-border" />
              <Menu.Item className={itemClass} onClick={onLogout}>
                <LogOut aria-hidden className="size-4" />
                Log out
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  )
}
