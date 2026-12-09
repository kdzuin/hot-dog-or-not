import { Menu } from '@base-ui/react/menu'
import { Toggle } from '@base-ui/react/toggle'
import { ToggleGroup } from '@base-ui/react/toggle-group'
import { Tooltip } from '@base-ui/react/tooltip'
import { Check, Monitor, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/cn'
import { getStoredTheme, setTheme, themes, type Theme } from '@/lib/theme'
import { Button } from './Button'

const options = {
  system: { label: 'System', Icon: Monitor },
  light: { label: 'Light', Icon: Sun },
  dark: { label: 'Dark', Icon: Moon },
} as const

export type ThemeSwitchProps = {
  /**
   * `toggles`: three icon toggles with tooltips, for wide screens.
   * `menu`: one icon button that expands to the three themes, for small screens.
   */
  variant?: 'toggles' | 'menu'
  className?: string
}

function useTheme() {
  const [theme, setSelected] = useState(getStoredTheme)
  const select = (next: Theme) => {
    setSelected(next)
    setTheme(next)
  }
  return [theme, select] as const
}

export function ThemeSwitch({ variant = 'toggles', className }: ThemeSwitchProps) {
  return variant === 'menu' ? (
    <ThemeMenu className={className} />
  ) : (
    <ThemeToggles className={className} />
  )
}

function ThemeToggles({ className }: { className?: string }) {
  const [theme, select] = useTheme()

  return (
    <Tooltip.Provider delay={300}>
      <ToggleGroup<Theme>
        aria-label="Theme"
        value={[theme]}
        onValueChange={([next]) => {
          // A press on the active item gives an empty array: keep the selection
          if (next) select(next)
        }}
        className={cn('flex gap-1', className)}
      >
        {themes.map((value) => {
          const { label, Icon } = options[value]
          return (
            <Tooltip.Root key={value}>
              <Tooltip.Trigger
                render={
                  <Toggle
                    value={value}
                    aria-label={`${label} theme`}
                    render={
                      <Button
                        variant="ghost"
                        size="sm"
                        className="px-2 data-pressed:bg-foreground/10"
                      />
                    }
                  />
                }
              >
                <Icon aria-hidden className="size-4" />
              </Tooltip.Trigger>
              <Tooltip.Portal>
                <Tooltip.Positioner sideOffset={6} className="z-50">
                  <Tooltip.Popup
                    className={cn(
                      'rounded-md bg-accent px-2 py-1 text-xs text-accent-fg shadow-md',
                      'origin-(--transform-origin) transition-[opacity,scale] duration-150',
                      'data-ending-style:scale-95 data-ending-style:opacity-0',
                      'data-starting-style:scale-95 data-starting-style:opacity-0',
                    )}
                  >
                    {label} theme
                  </Tooltip.Popup>
                </Tooltip.Positioner>
              </Tooltip.Portal>
            </Tooltip.Root>
          )
        })}
      </ToggleGroup>
    </Tooltip.Provider>
  )
}

function ThemeMenu({ className }: { className?: string }) {
  const [theme, select] = useTheme()
  const { Icon: Current } = options[theme]

  return (
    <Menu.Root>
      <Menu.Trigger
        render={<Button variant="ghost" size="sm" className={cn('px-2', className)} />}
        aria-label={`Theme: ${options[theme].label}`}
      >
        <Current aria-hidden className="size-4" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6} className="z-50">
          <Menu.Popup
            className={cn(
              'min-w-36 rounded-lg border border-border bg-panel p-1 shadow-lg outline-none',
              'origin-(--transform-origin) transition-[opacity,scale,translate] duration-200 ease-out',
              'data-ending-style:-translate-y-1 data-ending-style:scale-90 data-ending-style:opacity-0',
              'data-starting-style:-translate-y-1 data-starting-style:scale-90 data-starting-style:opacity-0',
            )}
          >
            <Menu.RadioGroup value={theme} onValueChange={(next: Theme) => select(next)}>
              {themes.map((value) => {
                const { label, Icon } = options[value]
                return (
                  <Menu.RadioItem
                    key={value}
                    value={value}
                    closeOnClick
                    className={cn(
                      'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none',
                      'data-checked:font-semibold data-highlighted:bg-foreground/5',
                    )}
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
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
